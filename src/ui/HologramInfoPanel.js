import * as THREE from 'three';

/**
 * HologramInfoPanel — Floating 3D Spatial NASA Planet Information Card.
 * Pops in with a smooth fade-in/fade-out whenever a user pokes a planet in Quest 3 MR
 * or clicks a planet on Desktop. Displays real bundled NASA mission photography,
 * verified telemetry stats, NASA facts, and pokeable 3D buttons (Next Photo / Close).
 */
export class HologramInfoPanel {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.callbacks = callbacks;

    this.group = new THREE.Group();
    this.group.name = 'HologramInfoPanel';
    this.group.visible = false;
    this.scene.add(this.group);

    this.width = 0.56;
    this.height = 0.36;

    // High-res offscreen canvas for razor-sharp text & NASA photo rendering in Quest 3
    this.canvas = document.createElement('canvas');
    this.canvas.width = 1120;
    this.canvas.height = 720;
    this.ctx = this.canvas.getContext('2d');

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;

    this.panelMat = new THREE.MeshBasicMaterial({
      map: this.texture,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    this.panelMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(this.width, this.height),
      this.panelMat
    );
    this.group.add(this.panelMesh);

    // Subtle hairline holographic outer frame
    const framePts = [
      new THREE.Vector3(-this.width / 2, -this.height / 2, 0.002),
      new THREE.Vector3(this.width / 2, -this.height / 2, 0.002),
      new THREE.Vector3(this.width / 2, this.height / 2, 0.002),
      new THREE.Vector3(-this.width / 2, this.height / 2, 0.002),
    ];
    this.frameMat = new THREE.LineBasicMaterial({
      color: 0x8cc9ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.frameLine = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(framePts),
      this.frameMat
    );
    this.group.add(this.frameLine);

    // Luminous connector tether from hologram bottom edge to the poked planet
    const tetherGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    this.tetherMat = new THREE.LineBasicMaterial({
      color: 0x8cc9ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.tetherLine = new THREE.Line(tetherGeo, this.tetherMat);
    this.tetherLine.frustumCulled = false;
    this.scene.add(this.tetherLine);

    // 3D Pokeable Button Hit Zones positioned along the bottom-right of the card
    this.buttons = [];
    this._buildButtons();

    // State
    this.activeRecord = null;
    this.photoIndex = 0;
    this.loadedImages = new Map();
    this.isOpen = false;
    this.fade = 0;
    this.targetPos = new THREE.Vector3(0, 1.45, -0.78);
    this.initializedPos = false;

    this._tmpCamPos = new THREE.Vector3();
    this._tmpPlanetPos = new THREE.Vector3();
    this._tmpDir = new THREE.Vector3();
    this._tmpRight = new THREE.Vector3();
    this._tmpUp = new THREE.Vector3(0, 1, 0);
  }

  _buildButtons() {
    const defs = [
      { id: 'next_photo', label: 'NEXT NASA PHOTO', x: 0.08, y: -0.145, w: 0.19, h: 0.044 },
      { id: 'close', label: 'CLOSE', x: 0.22, y: -0.145, w: 0.082, h: 0.044 },
    ];

    for (const d of defs) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x8cc9ff,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(d.w, d.h), mat);
      mesh.position.set(d.x, d.y, 0.006);
      mesh.userData = { kind: 'panelButton', buttonId: d.id };
      this.group.add(mesh);

      this.buttons.push({
        ...d,
        mesh,
        mat,
        hover: 0,
        press: 0,
      });
    }
  }

  getInteractiveMeshes() {
    if (!this.isOpen) return [];
    return this.buttons.map((b) => b.mesh);
  }

  /**
   * Opens or switches the hologram panel to display a poked celestial body.
   * Poking the already-open body smoothly closes (fades out) the card.
   */
  showForBody(record, toggleIfSame = false) {
    if (!record) return false;
    if (toggleIfSame && this.isOpen && this.activeRecord === record) {
      this.hide();
      return false;
    }

    this.activeRecord = record;
    this.photoIndex = 0;
    this.isOpen = true;
    this.group.visible = true;
    this.frameMat.color.set(record.data.accentHex || '#8cc9ff');
    this.tetherMat.color.set(record.data.accentHex || '#8cc9ff');

    this._loadCurrentPhotoAndRedraw();
    return true;
  }

  cyclePhoto() {
    if (!this.activeRecord) return;
    const photos = this.activeRecord.data.photos || [];
    if (photos.length <= 1) return;
    this.photoIndex = (this.photoIndex + 1) % photos.length;
    this._loadCurrentPhotoAndRedraw();
  }

  hide() {
    this.isOpen = false;
  }

  triggerButton(buttonId) {
    const btn = this.buttons.find((b) => b.id === buttonId);
    if (btn) btn.press = 1.0;

    if (buttonId === 'next_photo') {
      this.cyclePhoto();
      this.callbacks.onPhotoCycle?.();
    } else if (buttonId === 'close') {
      this.hide();
      this.callbacks.onClose?.();
    }
  }

  /**
   * Direct fingertip poke check for Quest 3 hands against the panel's 3D buttons.
   */
  checkFingertipPoke(tipWorldPos) {
    if (!this.isOpen || this.fade < 0.4) return null;
    const localTip = tipWorldPos.clone();
    this.group.worldToLocal(localTip);

    // Check Z proximity to the card plane (within 3.5cm)
    if (Math.abs(localTip.z) > 0.038) return null;

    for (const btn of this.buttons) {
      const dx = Math.abs(localTip.x - btn.x);
      const dy = Math.abs(localTip.y - btn.y);
      if (dx <= btn.w * 0.56 && dy <= btn.h * 0.65) {
        return btn.id;
      }
    }
    return null;
  }

  setButtonHover(buttonId) {
    for (const btn of this.buttons) {
      if (btn.id === buttonId) btn.hover = 1.0;
    }
  }

  _loadCurrentPhotoAndRedraw() {
    const data = this.activeRecord?.data;
    if (!data) return;

    const photo = (data.photos && data.photos[this.photoIndex]) || null;
    this._redrawCanvas(null, photo);

    if (!photo || !photo.file) return;

    if (this.loadedImages.has(photo.file)) {
      this._redrawCanvas(this.loadedImages.get(photo.file), photo);
      return;
    }

    const img = new Image();
    if (/^https?:\/\//i.test(photo.file)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      this.loadedImages.set(photo.file, img);
      if (this.activeRecord?.data === data) {
        const curPhoto = data.photos?.[this.photoIndex];
        if (curPhoto?.file === photo.file) {
          this._redrawCanvas(img, photo);
        }
      }
    };
    img.onerror = () => {
      // Seamless fallback to planet's NASA 2K surface map if archive photo ever fails
      if (data.texture && !photo._triedFallback) {
        const fb = new Image();
        fb.onload = () => {
          this.loadedImages.set(photo.file, fb);
          if (this.activeRecord?.data === data) {
            this._redrawCanvas(fb, photo);
          }
        };
        fb.src = data.texture;
      }
    };
    img.src = photo.file;
  }

  _redrawCanvas(img, photo) {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const data = this.activeRecord.data;
    const accent = data.accentHex || '#7cc8ff';

    ctx.clearRect(0, 0, W, H);

    // Rich obsidian translucent spatial glass background (crisp over stars & passthrough)
    this._roundRect(ctx, 10, 10, W - 20, H - 20, 28);
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, 'rgba(7, 11, 20, 0.95)');
    bgGrad.addColorStop(1, 'rgba(5, 9, 16, 0.92)');
    ctx.fillStyle = bgGrad;
    ctx.fill();

    // Subtle specular glass border
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(215, 232, 255, 0.24)';
    ctx.stroke();

    // Top thin accent highlight bar
    ctx.fillStyle = accent;
    this._roundRect(ctx, 38, 32, 86, 5, 3);
    ctx.fill();

    // Header: NASA telemetry tag + Planet Name + Subtitle
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillStyle = accent;
    ctx.fillText(`NASA TELEMETRY  ·  ${(data.nasaMission || 'NASA ARCHIVE').toUpperCase()}`, 140, 41);

    ctx.font = '700 54px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#f5f8ff';
    ctx.fillText(data.name, 38, 104);

    ctx.font = '400 22px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = 'rgba(210, 224, 245, 0.78)';
    ctx.fillText(data.subtitle, 38, 136);

    // Subtle divider line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(38, 158);
    ctx.lineTo(W - 38, 158);
    ctx.stroke();

    // LEFT COLUMN: Authentic NASA Space Photograph Frame
    const imgX = 38;
    const imgY = 182;
    const imgW = 420;
    const imgH = 385;

    ctx.save();
    this._roundRect(ctx, imgX, imgY, imgW, imgH, 18);
    ctx.clip();

    ctx.fillStyle = '#070b14';
    ctx.fillRect(imgX, imgY, imgW, imgH);

    if (img) {
      // Object-fit: cover crop
      const imgAspect = img.width / img.height;
      const boxAspect = imgW / imgH;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (imgAspect > boxAspect) {
        sw = img.height * boxAspect;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / boxAspect;
        sy = (img.height - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, imgX, imgY, imgW, imgH);
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.font = '500 20px "JetBrains Mono", monospace';
      ctx.fillText('LOADING NASA IMAGERY…', imgX + 75, imgY + imgH / 2);
    }

    // Bottom gradient caption scrim on NASA image
    const scrim = ctx.createLinearGradient(0, imgY + imgH - 115, 0, imgY + imgH);
    scrim.addColorStop(0, 'rgba(6, 10, 18, 0.0)');
    scrim.addColorStop(1, 'rgba(6, 10, 18, 0.92)');
    ctx.fillStyle = scrim;
    ctx.fillRect(imgX, imgY + imgH - 115, imgW, 115);

    if (photo) {
      ctx.font = '600 15px "JetBrains Mono", monospace';
      ctx.fillStyle = accent;
      const photoNum = `${this.photoIndex + 1}/${data.photos?.length || 1}`;
      ctx.fillText(`NASA ID: ${photo.nasaId}  ·  ${photoNum}`, imgX + 16, imgY + imgH - 52);

      ctx.font = '500 17px "Space Grotesk", system-ui, sans-serif';
      ctx.fillStyle = '#eef4ff';
      const clippedTitle = photo.title.length > 44 ? photo.title.slice(0, 42) + '…' : photo.title;
      ctx.fillText(clippedTitle, imgX + 16, imgY + imgH - 22);
    }
    ctx.restore();

    // Subtle crisp frame around photo
    this._roundRect(ctx, imgX, imgY, imgW, imgH, 18);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Credit strip below photo
    ctx.font = '500 15px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(180, 198, 224, 0.68)';
    ctx.fillText(
      `CREDIT: ${(photo?.credit || data.nasaMission || 'NASA / JPL').slice(0, 46)}`,
      imgX,
      imgY + imgH + 34
    );
    ctx.fillText('GRAB PLANET AXIS POLES TO INSPECT & ROTATE', imgX, imgY + imgH + 62);

    // RIGHT COLUMN: Structured Telemetry Grid (2x3)
    const rightX = 488;
    const rightW = W - rightX - 38;
    const stats = [
      ['DIAMETER', data.stats.diameter],
      ['SUN DISTANCE', data.stats.distance],
      ['DAY LENGTH', data.stats.dayLength],
      ['ORBITAL YEAR', data.stats.yearLength],
      ['TEMPERATURE', data.stats.temperature],
      ['AXIAL TILT', data.stats.axialTilt],
    ];

    const colW = (rightW - 18) / 2;
    const rowH = 82;
    stats.forEach(([label, val], idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = rightX + col * (colW + 18);
      const by = 182 + row * (rowH + 14);

      this._roundRect(ctx, bx, by, colW, rowH, 14);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(176, 198, 228, 0.72)';
      ctx.fillText(label, bx + 16, by + 28);

      ctx.font = '600 22px "Space Grotesk", system-ui, sans-serif';
      ctx.fillStyle = '#f5f8ff';
      ctx.fillText(val, bx + 16, by + 61);
    });

    // NASA Discovery / Science Note
    const factY = 478;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillStyle = accent;
    ctx.fillText('MISSION SCIENCE BRIEF', rightX, factY);

    ctx.font = '400 21px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = 'rgba(232, 240, 255, 0.90)';
    this._wrapText(ctx, data.fact, rightX, factY + 32, rightW, 29);

    // Spatial Button Visuals matching our 3D button hit planes
    // Map panel coordinates (x in [-width/2, width/2], y in [-height/2, height/2]) to canvas px
    for (const btn of this.buttons) {
      const cx = ((btn.x + this.width / 2) / this.width) * W;
      const cy = ((this.height / 2 - btn.y) / this.height) * H;
      const bw = (btn.w / this.width) * W;
      const bh = (btn.h / this.height) * H;

      const bx = cx - bw / 2;
      const by = cy - bh / 2;

      this._roundRect(ctx, bx, by, bw, bh, 14);
      ctx.fillStyle = btn.id === 'close' ? 'rgba(255, 118, 96, 0.16)' : 'rgba(140, 201, 255, 0.16)';
      ctx.fill();
      ctx.strokeStyle = btn.id === 'close' ? 'rgba(255, 140, 120, 0.52)' : 'rgba(150, 210, 255, 0.52)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = '600 18px "JetBrains Mono", monospace';
      ctx.fillStyle = '#f5f8ff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(btn.label, cx, cy + 1);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }

    this.texture.needsUpdate = true;
  }

  _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  _wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let curY = y;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + ' ';
      if (ctx.measureText(test).width > maxWidth && i > 0) {
        ctx.fillText(line.trim(), x, curY);
        line = words[i] + ' ';
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line.trim()) ctx.fillText(line.trim(), x, curY);
  }

  update(dt, camera, masterFade = 1.0) {
    const targetFade = this.isOpen ? masterFade : 0;
    const speed = this.isOpen ? 5.2 : 6.4;
    this.fade = THREE.MathUtils.lerp(this.fade, targetFade, Math.min(1, dt * speed));

    const visible = this.fade > 0.01 && this.activeRecord;
    this.group.visible = visible;
    this.tetherLine.visible = visible;
    if (!visible) {
      this.initializedPos = false;
      return;
    }

    // Smoothly position panel comfortably above & slightly offset from the poked planet, facing the user
    camera.getWorldPosition(this._tmpCamPos);
    this.activeRecord.mesh.getWorldPosition(this._tmpPlanetPos);

    this._tmpDir.subVectors(this._tmpCamPos, this._tmpPlanetPos);
    const distToCam = this._tmpDir.length();
    if (distToCam > 0.001) this._tmpDir.divideScalar(distToCam);

    this._tmpRight.crossVectors(this._tmpUp, this._tmpDir).normalize();

    // Place hologram clearly in front and slightly above the poked planet so orbit rings
    // never cut across the NASA telemetry card and buttons stay within effortless poke reach
    const liftY = Math.max(0.22, this.activeRecord.data.radius * 1.45 + 0.18);
    const pullTowardUser = Math.min(0.46, distToCam * 0.32);
    this.targetPos
      .copy(this._tmpPlanetPos)
      .addScaledVector(this._tmpDir, pullTowardUser)
      .addScaledVector(this._tmpUp, liftY);

    // Keep panel inside comfortable ergonomic vertical range clear of top bar
    this.targetPos.y = THREE.MathUtils.clamp(this.targetPos.y, 1.02, 1.72);

    if (!this.initializedPos) {
      this.group.position.copy(this.targetPos);
      this.initializedPos = true;
    } else {
      this.group.position.lerp(this.targetPos, Math.min(1, dt * 5.0));
    }

    // Gentle billboard facing user camera
    this.group.lookAt(this._tmpCamPos);

    // Smooth scale-pop on fade-in/out + distance readability scaling
    const distScale = THREE.MathUtils.clamp(distToCam * 0.56, 0.86, 1.55);
    const easeScale = (0.86 + 0.14 * this.fade) * distScale;
    this.group.scale.setScalar(easeScale);

    // Ensure card renders crisply over translucent orbit lines
    this.panelMesh.renderOrder = 25;
    this.frameLine.renderOrder = 26;

    // Apply opacities
    this.panelMat.opacity = this.fade;
    this.frameMat.opacity = this.fade * 0.62;
    this.tetherMat.opacity = this.fade * 0.52;

    // Update tether connecting bottom center of card to the planet
    const cardBottomWorld = new THREE.Vector3(0, -this.height / 2, 0);
    this.group.localToWorld(cardBottomWorld);
    const posAttr = this.tetherLine.geometry.attributes.position;
    posAttr.setXYZ(0, cardBottomWorld.x, cardBottomWorld.y, cardBottomWorld.z);
    posAttr.setXYZ(1, this._tmpPlanetPos.x, this._tmpPlanetPos.y, this._tmpPlanetPos.z);
    posAttr.needsUpdate = true;

    // Animate 3D buttons hover & press feedback
    for (const btn of this.buttons) {
      btn.hover = THREE.MathUtils.lerp(btn.hover, 0, Math.min(1, dt * 8));
      btn.press = THREE.MathUtils.lerp(btn.press, 0, Math.min(1, dt * 10));
      btn.mat.opacity = (btn.hover * 0.34 + btn.press * 0.5) * this.fade;
      btn.mesh.position.z = 0.006 - btn.press * 0.006;
    }
  }
}
