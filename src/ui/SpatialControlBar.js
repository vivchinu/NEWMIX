import * as THREE from 'three';

/**
 * SpatialControlBar — Portrait Card-Format 3D Palm Menu for Meta Quest 3 Mixed Reality.
 *
 * Replaces the old bottom horizontal dock completely:
 *  - Appears automatically when you look at your open palm (left or right hand),
 *    or when toggled/turned with Quest controllers (and previewable on Desktop via "Menu").
 *  - Clean portrait card format (0.30m × 0.45m, ultra-crisp 780×1170 canvas) with ONLY:
 *      1. LOCK / UNLOCK AREA
 *      2. PAUSE / PLAY ORBITS
 *      3. FADE / REVEAL COSMOS
 *      4. TUTORIAL
 *      5. RESET SYSTEM
 *    (No SIZE − / SIZE + buttons on the palm menu.)
 *  - Supports BOTH direct close-range fingertip poke (with your opposite hand)
 *    AND far-distance hand/controller laser raycast clicking.
 */
export class SpatialControlBar {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.callbacks = callbacks;

    this.group = new THREE.Group();
    this.group.name = 'SpatialPalmCardMenu';
    this.group.visible = false;
    this.scene.add(this.group);

    // Portrait spatial card dimensions (2:3 vertical portrait aspect, exact 2600 px/m sharpness!)
    this.width = 0.30;
    this.height = 0.45;
    this.curveRadius = 1.6;

    this.canvas = document.createElement('canvas');
    this.canvas.width = 780;
    this.canvas.height = 1170;
    this.ctx = this.canvas.getContext('2d');

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    this.texture.minFilter = THREE.LinearMipmapLinearFilter;
    this.texture.magFilter = THREE.LinearFilter;

    this.statusText = 'PALM GESTURE ACTIVE';
    this.isOpen = false;
    this.fade = 0;
    this.hasPositioned = false;
    this.desktopPreviewOpen = false;

    // Live anchor from palm / controller recognition
    this.palmActive = false;
    this.palmWorldPos = new THREE.Vector3(0, 1.32, -0.65);
    this.cardTargetPos = new THREE.Vector3(0, 1.38, -0.68);
    this.palmHandedness = 'left';

    this._tmpCamPos = new THREE.Vector3();
    this._tmpCamDir = new THREE.Vector3();
    this._tmpRight = new THREE.Vector3();
    this._tmpUp = new THREE.Vector3(0, 1, 0);

    // Strictly the 5 clean portrait menu rows (NO SIZE − / SIZE +!)
    this.buttons = [
      {
        id: 'lock',
        title: 'Area Lock',
        badge: 'UNLOCKED',
        icon: 'lock',
        active: false,
        accent: 'gold',
        px: 44,
        py: 204,
        pw: 692,
        ph: 158,
      },
      {
        id: 'pause',
        title: 'Orbits',
        badge: 'PLAYING',
        icon: 'pause',
        active: false,
        accent: 'ice',
        px: 44,
        py: 386,
        pw: 692,
        ph: 158,
      },
      {
        id: 'fade',
        title: 'Cosmos Fade',
        badge: 'VISIBLE',
        icon: 'fade',
        active: false,
        accent: 'ice',
        px: 44,
        py: 568,
        pw: 692,
        ph: 158,
      },
      {
        id: 'tutorial',
        title: 'Tutorial',
        badge: 'OPEN',
        icon: 'tutorial',
        active: false,
        accent: 'gold',
        px: 44,
        py: 750,
        pw: 692,
        ph: 158,
      },
      {
        id: 'reset',
        title: 'Reset System',
        badge: 'RESET',
        icon: 'reset',
        active: false,
        accent: 'coral',
        px: 44,
        py: 932,
        pw: 692,
        ph: 158,
      },
    ];

    this._buildPortraitCard();
    this._buildPalmHaloAndTether();
    this._redrawCard();
  }

  _curveZ(x) {
    const r = this.curveRadius;
    return r - Math.sqrt(Math.max(0.01, r * r - x * x));
  }

  _createCurvedPlane(w, h, segX = 18) {
    const geo = new THREE.PlaneGeometry(w, h, segX, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setZ(i, this._curveZ(pos.getX(i)));
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  _buildPortraitCard() {
    // 1. Subtle stereo ambient glow backplate
    const backGeo = this._createCurvedPlane(this.width + 0.024, this.height + 0.024, 16);
    this.backGlowMat = new THREE.MeshBasicMaterial({
      color: 0xf4b860,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.backGlowMesh = new THREE.Mesh(backGeo, this.backGlowMat);
    this.backGlowMesh.position.z = -0.008;
    this.backGlowMesh.renderOrder = 30;
    this.group.add(this.backGlowMesh);

    // 2. Main crisp curved Portrait Card canvas
    const cardGeo = this._createCurvedPlane(this.width, this.height, 18);
    this.cardMat = new THREE.MeshBasicMaterial({
      map: this.texture,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.cardMesh = new THREE.Mesh(cardGeo, this.cardMat);
    this.cardMesh.renderOrder = 31;
    this.cardMesh.userData = { kind: 'dockBody' };
    this.group.add(this.cardMesh);

    // 3. Specular curved top & bottom edge accent lines
    const buildRim = (y, zOff) => {
      const pts = [];
      for (let i = 0; i <= 18; i++) {
        const x = -this.width / 2 + (i / 18) * this.width;
        pts.push(new THREE.Vector3(x, y, this._curveZ(x) + zOff));
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    };
    this.rimMat = new THREE.LineBasicMaterial({
      color: 0xffd793,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.topRim = new THREE.Line(buildRim(this.height / 2, 0.004), this.rimMat);
    this.botRim = new THREE.Line(buildRim(-this.height / 2, 0.004), this.rimMat);
    this.topRim.renderOrder = 32;
    this.botRim.renderOrder = 32;
    this.group.add(this.topRim, this.botRim);

    // 4. Exact 1:1 3D hit-plane buttons aligned with the 5 portrait rows
    for (const btn of this.buttons) {
      const x = ((btn.px + btn.pw / 2) / this.canvas.width - 0.5) * this.width;
      const y = (0.5 - (btn.py + btn.ph / 2) / this.canvas.height) * this.height;
      const w = (btn.pw / this.canvas.width) * this.width;
      const h = (btn.ph / this.canvas.height) * this.height;
      const baseZ = this._curveZ(x) + 0.010;

      const colorHex =
        btn.accent === 'gold' ? 0xffd28a : btn.accent === 'coral' ? 0xf28b74 : 0x8cc9ff;
      const mat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.008, h + 0.008), mat);
      mesh.position.set(x, y, baseZ);
      mesh.renderOrder = 33;
      mesh.userData = { kind: 'dockButton', buttonId: btn.id };
      this.group.add(mesh);

      btn.x = x;
      btn.y = y;
      btn.w = w;
      btn.h = h;
      btn.baseZ = baseZ;
      btn.mesh = mesh;
      btn.mat = mat;
      btn.hover = 0;
      btn.press = 0;
    }
  }

  _buildPalmHaloAndTether() {
    // Glowing circular palm-recognition halo floating softly right on the user's open palm
    this.palmHaloGroup = new THREE.Group();
    this.palmHaloGroup.visible = false;
    this.scene.add(this.palmHaloGroup);

    this.palmOuterMat = new THREE.MeshBasicMaterial({
      color: 0xf4b860,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.palmOuterRing = new THREE.Mesh(new THREE.RingGeometry(0.022, 0.028, 36), this.palmOuterMat);
    this.palmOuterRing.renderOrder = 32;

    this.palmInnerMat = new THREE.MeshBasicMaterial({
      color: 0x8cd2ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.palmInnerRing = new THREE.Mesh(new THREE.RingGeometry(0.008, 0.013, 28), this.palmInnerMat);
    this.palmInnerRing.renderOrder = 32;

    this.palmHaloGroup.add(this.palmOuterRing, this.palmInnerRing);

    // Subtle luminous beam connecting the recognized palm to the bottom of the Portrait Card
    const tetherGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    this.tetherMat = new THREE.LineBasicMaterial({
      color: 0xf4b860,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.tetherLine = new THREE.Line(tetherGeo, this.tetherMat);
    this.tetherLine.frustumCulled = false;
    this.tetherLine.visible = false;
    this.tetherLine.renderOrder = 31;
    this.scene.add(this.tetherLine);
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

  _drawRowIcon(ctx, iconType, cx, cy, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (iconType === 'lock') {
      // Minimal padlock
      this._roundRect(ctx, cx - 18, cy - 4, 36, 28, 7);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 6, 11, Math.PI, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + 9, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (iconType === 'pause') {
      // Crisp pause / play bars
      this._roundRect(ctx, cx - 14, cy - 17, 10, 34, 4);
      ctx.fill();
      this._roundRect(ctx, cx + 4, cy - 17, 10, 34, 4);
      ctx.fill();
    } else if (iconType === 'fade') {
      // Eclipse / cosmos ring
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 5, cy, 13, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.fill();
    } else if (iconType === 'tutorial') {
      // Spark / orbital guide emblem
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 22, 10, -0.45, 0, Math.PI * 2);
      ctx.stroke();
    } else if (iconType === 'reset') {
      // Circular reset arrow
      ctx.beginPath();
      ctx.arc(cx, cy, 16, 0.45, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 12, cy - 16);
      ctx.lineTo(cx + 18, cy - 4);
      ctx.lineTo(cx + 5, cy - 5);
      ctx.stroke();
    }
    ctx.restore();
  }

  _redrawCard() {
    const ctx = this.ctx;
    const W = this.canvas.width;   // 780
    const H = this.canvas.height;  // 1170

    ctx.clearRect(0, 0, W, H);

    // 1. Solid high-contrast deep obsidian portrait card backing
    this._roundRect(ctx, 12, 12, W - 24, H - 24, 44);
    ctx.fillStyle = 'rgba(5, 8, 16, 0.985)';
    ctx.fill();

    // Subtle warm top glow
    const glow = ctx.createRadialGradient(W / 2, 70, 20, W / 2, 70, 420);
    glow.addColorStop(0, 'rgba(244, 184, 96, 0.16)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.save();
    this._roundRect(ctx, 12, 12, W - 24, H - 24, 44);
    ctx.clip();
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, 320);
    ctx.restore();

    // Crisp outer card border
    this._roundRect(ctx, 12, 12, W - 24, H - 24, 44);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(220, 238, 255, 0.34)';
    ctx.stroke();

    // 2. Portrait Card Header
    // Delicate glowing solar accent bar centered at top
    this._roundRect(ctx, W / 2 - 44, 34, 88, 7, 4);
    ctx.fillStyle = '#f4b860';
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffd98e';
    ctx.fillText('PALM MENU  ·  SOLAR SYSTEM', W / 2, 86);

    ctx.font = '700 46px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('Quick Controls', W / 2, 146);

    // Hairline divider
    ctx.strokeStyle = 'rgba(220, 238, 255, 0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(46, 174);
    ctx.lineTo(W - 46, 174);
    ctx.stroke();

    // 3. Five Full-Width High-Contrast Portrait Action Rows
    for (const btn of this.buttons) {
      const hovered = btn.hover > 0.25;
      const isGold = btn.accent === 'gold';
      const isCoral = btn.accent === 'coral';

      this._roundRect(ctx, btn.px, btn.py, btn.pw, btn.ph, 26);

      if (btn.active) {
        if (isGold) {
          ctx.fillStyle = hovered ? 'rgba(244, 184, 96, 0.38)' : 'rgba(244, 184, 96, 0.24)';
          ctx.strokeStyle = '#ffe0a3';
        } else {
          ctx.fillStyle = hovered ? 'rgba(124, 198, 255, 0.36)' : 'rgba(124, 198, 255, 0.22)';
          ctx.strokeStyle = '#9ed6ff';
        }
      } else if (isCoral) {
        ctx.fillStyle = hovered ? 'rgba(239, 125, 100, 0.26)' : 'rgba(239, 125, 100, 0.12)';
        ctx.strokeStyle = hovered ? '#ffb4a1' : 'rgba(239, 125, 100, 0.45)';
      } else {
        ctx.fillStyle = hovered ? 'rgba(255, 255, 255, 0.16)' : 'rgba(255, 255, 255, 0.065)';
        ctx.strokeStyle = hovered ? '#ffe0a3' : 'rgba(210, 230, 255, 0.22)';
      }
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.stroke();

      // Left icon disc
      const iconCx = btn.px + 64;
      const iconCy = btn.py + btn.ph / 2;
      ctx.beginPath();
      ctx.arc(iconCx, iconCy, 36, 0, Math.PI * 2);
      ctx.fillStyle = btn.active
        ? isGold
          ? 'rgba(244, 184, 96, 0.28)'
          : 'rgba(124, 198, 255, 0.26)'
        : 'rgba(255, 255, 255, 0.08)';
      ctx.fill();

      const iconColor = btn.active
        ? isGold
          ? '#ffe5b0'
          : '#a9dcff'
        : isCoral
        ? '#ffbaa8'
        : '#d8eaff';
      this._drawRowIcon(ctx, btn.icon, iconCx, iconCy, iconColor);

      // Action Title (big pure white!)
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = '700 34px "Space Grotesk", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(btn.title, btn.px + 122, iconCy + 1);

      // Right State Badge Pill
      const badgeW = 196;
      const badgeH = 56;
      const badgeX = btn.px + btn.pw - badgeW - 24;
      const badgeY = iconCy - badgeH / 2;

      this._roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 16);
      if (btn.active) {
        ctx.fillStyle = isGold ? 'rgba(244, 184, 96, 0.34)' : 'rgba(124, 198, 255, 0.30)';
        ctx.strokeStyle = isGold ? '#ffe3ab' : '#a9dcff';
      } else if (isCoral) {
        ctx.fillStyle = 'rgba(239, 125, 100, 0.22)';
        ctx.strokeStyle = 'rgba(255, 174, 152, 0.72)';
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.strokeStyle = 'rgba(215, 232, 255, 0.28)';
      }
      ctx.lineWidth = 2.2;
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(btn.badge, badgeX + badgeW / 2, iconCy + 1);
    }

    // Subtle footer hint
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 19px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(196, 218, 246, 0.75)';
    ctx.fillText('POKE OR POINT & CLICK ANY OPTION', W / 2, H - 40);

    this.texture.needsUpdate = true;
  }

  /**
   * Called every XR frame by HandTrackingManager with live Palm-Up recognition pose
   * (or Quest controller palm/toggle menu pose).
   */
  setPalmPose({ active, palmWorldPos, handedness = 'left' }) {
    this.palmActive = !!active;
    if (active && palmWorldPos) {
      this.palmWorldPos.copy(palmWorldPos);
      this.palmHandedness = handedness;
    }
  }

  /**
   * Allows toggling/previewing the 3D Portrait Palm Card cleanly on Desktop too.
   */
  setDesktopPreviewOpen(open) {
    this.desktopPreviewOpen = !!open;
    if (open) {
      this.hasPositioned = false;
    }
  }

  toggleDesktopPreview() {
    this.setDesktopPreviewOpen(!this.desktopPreviewOpen);
    return this.desktopPreviewOpen;
  }

  setStatusText(text) {
    if (text === this.statusText) return;
    this.statusText = text;
  }

  setButtonState(id, label, active) {
    const btn = this.buttons.find((b) => b.id === id);
    if (!btn) return;
    if (label !== undefined) btn.badge = label;
    if (active !== undefined) btn.active = active;
    this._redrawCard();
  }

  getInteractiveMeshes() {
    if (!this.group.visible || this.fade < 0.35) return [];
    return this.buttons.map((b) => b.mesh);
  }

  getRaycastTargets() {
    if (!this.group.visible || this.fade < 0.35) return [];
    return [...this.buttons.map((b) => b.mesh), this.cardMesh];
  }

  triggerButton(buttonId) {
    const btn = this.buttons.find((b) => b.id === buttonId);
    if (!btn) return;
    btn.press = 1.0;
    this.callbacks.onAction?.(buttonId);
  }

  checkFingertipPoke(tipWorldPos) {
    if (!this.group.visible || this.fade < 0.4) return null;
    const localTip = tipWorldPos.clone();
    this.group.worldToLocal(localTip);

    for (const btn of this.buttons) {
      const dx = Math.abs(localTip.x - btn.x);
      const dy = Math.abs(localTip.y - btn.y);
      const dz = Math.abs(localTip.z - btn.baseZ);
      if (dx <= btn.w * 0.56 && dy <= btn.h * 0.62 && dz <= 0.044) {
        return btn.id;
      }
    }
    return null;
  }

  setButtonHover(buttonId) {
    const btn = this.buttons.find((b) => b.id === buttonId);
    if (btn) btn.hover = 1.0;
  }

  update(dt, camera, isInXR, elapsed = 0) {
    const shouldShow = isInXR ? this.palmActive : this.desktopPreviewOpen;
    this.isOpen = shouldShow;

    const targetFade = shouldShow ? 1.0 : 0.0;
    const speed = shouldShow ? 8.5 : 7.0;
    this.fade = THREE.MathUtils.lerp(this.fade, targetFade, Math.min(1, dt * speed));

    const visible = this.fade > 0.015;
    this.group.visible = visible;
    this.palmHaloGroup.visible = visible && isInXR && this.palmActive;
    this.tetherLine.visible = visible && isInXR && this.palmActive;

    if (!visible) {
      this.hasPositioned = false;
      return;
    }

    camera.getWorldPosition(this._tmpCamPos);
    camera.getWorldDirection(this._tmpCamDir);

    if (isInXR) {
      // Float Portrait Card cleanly ABOVE and slightly inward from the open palm so
      // the palm never blocks the buttons and your opposite hand can poke/point effortlessly!
      this._tmpRight.crossVectors(this._tmpCamDir, this._tmpUp);
      if (this._tmpRight.lengthSq() < 0.0001) this._tmpRight.set(1, 0, 0);
      else this._tmpRight.normalize();

      const inwardSign = this.palmHandedness === 'left' ? 1 : -1;
      this.cardTargetPos
        .copy(this.palmWorldPos)
        .addScaledVector(this._tmpUp, 0.25)
        .addScaledVector(this._tmpRight, inwardSign * 0.06);

      // Keep comfortably within natural viewing height
      this.cardTargetPos.y = THREE.MathUtils.clamp(this.cardTargetPos.y, 0.85, 1.92);

      if (!this.hasPositioned) {
        this.group.position.copy(this.cardTargetPos);
        this.hasPositioned = true;
      } else {
        this.group.position.lerp(this.cardTargetPos, Math.min(1, dt * 9.5));
      }

      // Position glowing palm sensor halo right at the palm facing camera
      this.palmHaloGroup.position.copy(this.palmWorldPos);
      this.palmHaloGroup.lookAt(this._tmpCamPos);
      const pulse = 1.0 + Math.sin(elapsed * 4.5) * 0.08;
      this.palmOuterRing.scale.setScalar(pulse);
      this.palmOuterMat.opacity = this.fade * 0.85;
      this.palmInnerMat.opacity = this.fade * 0.72;

      // Subtle luminous vertical tether linking the palm halo to the Portrait Card's bottom rim
      const cardBottomWorld = new THREE.Vector3(0, -this.height / 2, 0);
      this.group.localToWorld(cardBottomWorld);
      const posAttr = this.tetherLine.geometry.attributes.position;
      posAttr.setXYZ(0, this.palmWorldPos.x, this.palmWorldPos.y, this.palmWorldPos.z);
      posAttr.setXYZ(1, cardBottomWorld.x, cardBottomWorld.y, cardBottomWorld.z);
      posAttr.needsUpdate = true;
      this.tetherMat.opacity = this.fade * 0.58;
    } else {
      // Desktop preview: float Portrait Card cleanly to the right side of the Solar System
      this._tmpRight.crossVectors(this._tmpCamDir, this._tmpUp).normalize();
      this.cardTargetPos
        .copy(this._tmpCamPos)
        .addScaledVector(this._tmpCamDir, 1.05)
        .addScaledVector(this._tmpRight, 0.42);
      if (!this.hasPositioned) {
        this.group.position.copy(this.cardTargetPos);
        this.hasPositioned = true;
      } else {
        this.group.position.lerp(this.cardTargetPos, Math.min(1, dt * 8.0));
      }
    }

    this.group.lookAt(this._tmpCamPos);

    // Subtle pop-in scale animation when opening from the palm
    const popScale = 0.84 + 0.16 * this.fade;
    this.group.scale.setScalar(popScale);

    this.cardMat.opacity = this.fade;
    this.backGlowMesh.visible = false;
    this.topRim.visible = false;
    this.botRim.visible = false;

    let needsRedraw = false;
    for (const btn of this.buttons) {
      const prevHov = btn.hover > 0.25;
      btn.hover = THREE.MathUtils.lerp(btn.hover, 0, Math.min(1, dt * 8));
      btn.press = THREE.MathUtils.lerp(btn.press, 0, Math.min(1, dt * 10));
      btn.mat.opacity = (btn.hover * 0.42 + btn.press * 0.55) * this.fade;
      btn.mesh.position.z = btn.baseZ - btn.press * 0.008;
      if ((btn.hover > 0.25) !== prevHov) {
        needsRedraw = true;
      }
    }
    if (needsRedraw) {
      this._redrawCard();
    }
  }
}
