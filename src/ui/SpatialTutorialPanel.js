import * as THREE from 'three';
import { TUTORIAL_STEPS } from '../data/tutorialData.js';

/**
 * SpatialTutorialPanel — Clean, Big, Ultra-Readable 3D Mixed Reality Tutorial Window for Meta Quest 3.
 *
 * Simple layout:
 *  - Step header + Skip button
 *  - HUGE 16:9 visual illustration image
 *  - Crisp large readable instruction below the image (Hands + Controllers)
 *  - Large raycast & poke buttons: ← BACK, SKIP / SKIP (ALREADY DONE), NEXT → / START
 */
export class SpatialTutorialPanel {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.callbacks = callbacks;

    this.group = new THREE.Group();
    this.group.name = 'SpatialTutorialPanel';
    this.group.visible = false;
    this.scene.add(this.group);

    // Large, comfortable Quest 3 viewing dimensions (0.94m × 0.64m, exact 1680×1144 crisp canvas)
    this.width = 0.94;
    this.height = 0.64;
    this.curveRadius = 2.1;

    this.canvas = document.createElement('canvas');
    this.canvas.width = 1680;
    this.canvas.height = 1144;
    this.ctx = this.canvas.getContext('2d');

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    this.texture.minFilter = THREE.LinearMipmapLinearFilter;
    this.texture.magFilter = THREE.LinearFilter;

    this.isOpen = false;
    this.stepIndex = 0;
    this.completedSteps = new Set();
    this.alreadyCompletedBefore = false;
    this.fade = 0;

    this.loadedImages = new Map();
    this.anchorPos = new THREE.Vector3(0, 1.44, -1.16);
    this.hasAnchored = false;

    this._tmpCamPos = new THREE.Vector3();
    this._tmpCamDir = new THREE.Vector3();
    this._tmpTargetPos = new THREE.Vector3();

    this._buildCurvedGlass();
    this._buildButtons();
    this._preloadImages();
    this._redrawCanvas();
  }

  _preloadImages() {
    for (const step of TUTORIAL_STEPS) {
      if (!step.image || this.loadedImages.has(step.image)) continue;
      const img = new Image();
      img.onload = () => {
        this.loadedImages.set(step.image, img);
        if (TUTORIAL_STEPS[this.stepIndex]?.image === step.image) {
          this._redrawCanvas();
        }
      };
      img.src = step.image;
    }
  }

  _curveZ(x) {
    const r = this.curveRadius;
    return r - Math.sqrt(Math.max(0.01, r * r - x * x));
  }

  _createCurvedPlane(w, h, segX = 28) {
    const geo = new THREE.PlaneGeometry(w, h, segX, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setZ(i, this._curveZ(pos.getX(i)));
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  _buildCurvedGlass() {
    const panelGeo = this._createCurvedPlane(this.width, this.height, 28);
    this.panelMat = new THREE.MeshBasicMaterial({
      map: this.texture,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.panelMesh = new THREE.Mesh(panelGeo, this.panelMat);
    this.panelMesh.renderOrder = 31;
    this.panelMesh.userData = { kind: 'tutorialBody' };
    this.group.add(this.panelMesh);

    // Subtle specular rim lines
    const buildRim = (y, zOff) => {
      const pts = [];
      for (let i = 0; i <= 28; i++) {
        const x = -this.width / 2 + (i / 28) * this.width;
        pts.push(new THREE.Vector3(x, y, this._curveZ(x) + zOff));
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    };
    this.frameMat = new THREE.LineBasicMaterial({
      color: 0xf4b860,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.topRim = new THREE.Line(buildRim(this.height / 2, 0.004), this.frameMat);
    this.botRim = new THREE.Line(buildRim(-this.height / 2, 0.004), this.frameMat);
    this.topRim.renderOrder = 32;
    this.botRim.renderOrder = 32;
    this.group.add(this.topRim, this.botRim);
  }

  _buildButtons() {
    // Pixel rects on 1680×1144 canvas mapped directly onto 0.94m×0.64m curved glass
    const pixelDefs = [
      { id: 'skip_top', px: 1320, py: 28, pw: 316, ph: 74, color: 0xf28b74 },
      { id: 'prev', px: 44, py: 1018, pw: 280, ph: 90, color: 0x8cc9ff },
      { id: 'skip', px: 590, py: 1018, pw: 500, ph: 90, color: 0xf28b74 },
      { id: 'next', px: 1296, py: 1018, pw: 340, ph: 90, color: 0xffd28a },
    ];

    this.buttons = [];
    for (const d of pixelDefs) {
      const x = ((d.px + d.pw / 2) / this.canvas.width - 0.5) * this.width;
      const y = (0.5 - (d.py + d.ph / 2) / this.canvas.height) * this.height;
      const w = (d.pw / this.canvas.width) * this.width;
      const h = (d.ph / this.canvas.height) * this.height;
      const baseZ = this._curveZ(x) + 0.014;

      const mat = new THREE.MeshBasicMaterial({
        color: d.color,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.016, h + 0.018), mat);
      mesh.position.set(x, y, baseZ);
      mesh.rotation.y = -Math.asin(THREE.MathUtils.clamp(x / this.curveRadius, -0.5, 0.5));
      mesh.renderOrder = 34;
      mesh.userData = { kind: 'tutorialButton', buttonId: d.id };
      this.group.add(mesh);

      this.buttons.push({
        ...d,
        x,
        y,
        w,
        h,
        baseZ,
        mesh,
        mat,
        hover: 0,
        press: 0,
      });
    }
  }

  syncState({ isOpen, stepIndex, completedSteps, alreadyCompletedBefore }) {
    const wasOpen = this.isOpen;
    this.isOpen = !!isOpen;
    this.stepIndex = THREE.MathUtils.clamp(stepIndex || 0, 0, TUTORIAL_STEPS.length - 1);
    this.completedSteps = completedSteps ? new Set(completedSteps) : new Set();
    this.alreadyCompletedBefore = !!alreadyCompletedBefore;

    if (this.isOpen && !wasOpen) {
      this.hasAnchored = false;
    }
    const step = TUTORIAL_STEPS[this.stepIndex];
    this.frameMat.color.set(step.accentHex || '#f4b860');
    this._redrawCanvas();
  }

  getRaycastTargets() {
    if (!this.isOpen || !this.group.visible) return [];
    return [...this.buttons.map((b) => b.mesh), this.panelMesh];
  }

  setButtonHover(buttonId) {
    for (const btn of this.buttons) {
      if (btn.id === buttonId) btn.hover = 1.0;
    }
  }

  triggerButton(buttonId) {
    const btn = this.buttons.find((b) => b.id === buttonId);
    if (btn) btn.press = 1.0;

    if (buttonId === 'prev') {
      this.callbacks.onPrev?.();
    } else if (buttonId === 'next') {
      this.callbacks.onNext?.();
    } else if (buttonId === 'skip' || buttonId === 'skip_top') {
      this.callbacks.onSkip?.();
    }
  }

  checkFingertipPoke(tipWorldPos) {
    if (!this.isOpen || !this.group.visible || this.fade < 0.4) return null;
    const localTip = tipWorldPos.clone();
    this.group.worldToLocal(localTip);

    for (const btn of this.buttons) {
      const dx = Math.abs(localTip.x - btn.x);
      const dy = Math.abs(localTip.y - btn.y);
      const dz = Math.abs(localTip.z - btn.baseZ);
      if (dx <= btn.w * 0.58 && dy <= btn.h * 0.7 && dz <= 0.05) {
        return btn.id;
      }
    }
    return null;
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

  _wrapCenteredText(ctx, text, centerX, startY, maxWidth, lineHeight) {
    const words = text.split(' ');
    const lines = [];
    let line = '';
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + ' ';
      if (ctx.measureText(test).width > maxWidth && i > 0) {
        lines.push(line.trim());
        line = words[i] + ' ';
      } else {
        line = test;
      }
    }
    if (line.trim()) lines.push(line.trim());

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, centerX, startY + idx * lineHeight);
    });
  }

  _redrawCanvas() {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const step = TUTORIAL_STEPS[this.stepIndex];
    const accent = step.accentHex || '#f4b860';
    const isLast = this.stepIndex === TUTORIAL_STEPS.length - 1;

    ctx.clearRect(0, 0, W, H);

    // Solid high-contrast deep obsidian slate so room passthrough light never washes out text
    this._roundRect(ctx, 10, 10, W - 20, H - 20, 34);
    ctx.fillStyle = 'rgba(5, 8, 16, 0.985)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(210, 230, 255, 0.28)';
    ctx.stroke();

    // 1. Clean Header: Step Count + Bold Title + Top-Right Skip
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillStyle = accent;
    ctx.fillText(`${step.number} / ${TUTORIAL_STEPS.length}`, 48, 65);

    ctx.font = '700 42px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(step.title, 168, 66);

    // Top-right Skip button
    this._drawCanvasButton(ctx, this.buttons[0], {
      label: this.alreadyCompletedBefore ? 'SKIP (DONE) ✕' : 'SKIP ✕',
      fill: 'rgba(239, 125, 100, 0.26)',
      stroke: 'rgba(255, 168, 146, 0.9)',
      textColor: '#ffffff',
      fontSize: 25,
    });

    // 2. BIG 16:9 VISUAL IMAGE (dominant focal hero!)
    const imgX = 44;
    const imgY = 122;
    const imgW = W - 88; // 1592
    const imgH = 696;    // generous crisp large frame

    ctx.save();
    this._roundRect(ctx, imgX, imgY, imgW, imgH, 24);
    ctx.clip();
    ctx.fillStyle = '#060b16';
    ctx.fillRect(imgX, imgY, imgW, imgH);

    const img = this.loadedImages.get(step.image);
    if (img) {
      const imgAspect = img.width / img.height;
      const boxAspect = imgW / imgH;
      let dw = imgW;
      let dh = imgH;
      let dx = imgX;
      let dy = imgY;
      if (imgAspect > boxAspect) {
        dh = imgW / imgAspect;
        dy = imgY + (imgH - dh) / 2;
      } else {
        dw = imgH * imgAspect;
        dx = imgX + (imgW - dw) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);
    }
    ctx.restore();

    this._roundRect(ctx, imgX, imgY, imgW, imgH, 24);
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = 'rgba(208, 228, 255, 0.22)';
    ctx.stroke();

    // 3. BIG, CRYSTAL-CLEAR INSTRUCTION BELOW IMAGE
    ctx.font = '600 34px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    this._wrapCenteredText(ctx, step.instruction, W / 2, 878, W - 130, 48);

    // 4. Bottom Navigation Buttons: ← BACK | SKIP | NEXT →
    this._drawCanvasButton(ctx, this.buttons[1], {
      label: '← BACK',
      fill: this.stepIndex === 0 ? 'rgba(255, 255, 255, 0.04)' : 'rgba(255, 255, 255, 0.12)',
      stroke: this.stepIndex === 0 ? 'rgba(255, 255, 255, 0.14)' : 'rgba(220, 236, 255, 0.5)',
      textColor: this.stepIndex === 0 ? 'rgba(200, 215, 238, 0.38)' : '#ffffff',
      fontSize: 28,
    });

    this._drawCanvasButton(ctx, this.buttons[2], {
      label: this.alreadyCompletedBefore ? 'SKIP (ALREADY DONE)' : 'SKIP TUTORIAL',
      fill: 'rgba(239, 125, 100, 0.20)',
      stroke: 'rgba(255, 168, 146, 0.78)',
      textColor: '#fff0eb',
      fontSize: 26,
    });

    this._drawCanvasButton(ctx, this.buttons[3], {
      label: isLast ? 'START ✓' : 'NEXT →',
      fill: 'rgba(244, 184, 96, 0.34)',
      stroke: 'rgba(255, 224, 158, 0.96)',
      textColor: '#ffffff',
      fontSize: 30,
    });

    this.texture.needsUpdate = true;
  }

  _drawCanvasButton(ctx, btn, { label, fill, stroke, textColor, fontSize = 26 }) {
    this._roundRect(ctx, btn.px, btn.py, btn.pw, btn.ph, 20);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = stroke;
    ctx.stroke();

    ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, btn.px + btn.pw / 2, btn.py + btn.ph / 2 + 1);
  }

  update(dt, elapsed, camera, isInXR, infoPanelOpen = false) {
    const shouldShow = isInXR && this.isOpen;
    const targetFade = shouldShow ? 1.0 : 0.0;
    this.fade = THREE.MathUtils.lerp(this.fade, targetFade, Math.min(1, dt * 6.0));

    const visible = this.fade > 0.01;
    this.group.visible = visible;
    if (!visible) return;

    camera.getWorldPosition(this._tmpCamPos);
    camera.getWorldDirection(this._tmpCamDir);

    if (!this.hasAnchored) {
      const horizDir = this._tmpCamDir.clone();
      horizDir.y = 0;
      if (horizDir.lengthSq() < 0.001) horizDir.set(0, 0, -1);
      else horizDir.normalize();

      this.anchorPos.copy(this._tmpCamPos).addScaledVector(horizDir, 1.24);
      this.anchorPos.y = THREE.MathUtils.clamp(this._tmpCamPos.y - 0.04, 1.26, 1.62);
      this.group.position.copy(this.anchorPos);
      this.hasAnchored = true;
    }

    // Shift smoothly upward if user tests throwing a planet & opens the NASA panel
    this._tmpTargetPos.copy(this.anchorPos);
    if (infoPanelOpen) {
      this._tmpTargetPos.y += 0.42;
    }
    this.group.position.lerp(this._tmpTargetPos, Math.min(1, dt * 5.0));
    this.group.lookAt(this._tmpCamPos);

    const s = 0.90 + 0.10 * this.fade;
    this.group.scale.setScalar(s);

    this.panelMat.opacity = this.fade;
    this.frameMat.opacity = this.fade * 0.72;

    for (const btn of this.buttons) {
      btn.hover = THREE.MathUtils.lerp(btn.hover, 0, Math.min(1, dt * 8));
      btn.press = THREE.MathUtils.lerp(btn.press, 0, Math.min(1, dt * 10));
      btn.mat.opacity = (btn.hover * 0.45 + btn.press * 0.55) * this.fade;
      btn.mesh.position.z = btn.baseZ - btn.press * 0.008;
    }
  }
}
