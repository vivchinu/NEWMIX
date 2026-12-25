import * as THREE from 'three';
import { TUTORIAL_STEPS } from '../data/tutorialData.js';

/**
 * SpatialTutorialPanel — Curved 3D Mixed Reality Interactive Tutorial Window for Meta Quest 3.
 *
 * Floats cleanly in the user's room inside WebXR passthrough, illustrating:
 *  - Animated hand-gesture diagrams (drawn live on high-res CanvasTexture)
 *  - Exact gesture to make + how it proceeds in Mixed Reality
 *  - Live "COMPLETED ✓" feedback as the user practices each gesture
 *  - Raycast (up to 8m) & direct fingertip-poke buttons: BACK, NEXT / START EXPLORING, and SKIP TUTORIAL
 *    (explicitly highlighting "SKIP (ALREADY DONE)" for returning users).
 */
export class SpatialTutorialPanel {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.callbacks = callbacks;

    this.group = new THREE.Group();
    this.group.name = 'SpatialTutorialPanel';
    this.group.visible = false;
    this.scene.add(this.group);

    // Exact 2000 px/m isotropic mapping between 1440×920 canvas and 0.72m×0.46m curved glass
    this.width = 0.72;
    this.height = 0.46;
    this.curveRadius = 1.75;

    this.canvas = document.createElement('canvas');
    this.canvas.width = 1440;
    this.canvas.height = 920;
    this.ctx = this.canvas.getContext('2d');

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;

    this.isOpen = false;
    this.stepIndex = 0;
    this.completedSteps = new Set();
    this.alreadyCompletedBefore = false;
    this.fade = 0;
    this.animTime = 0;
    this.redrawAccum = 0;

    this.anchorPos = new THREE.Vector3(0, 1.46, -1.02);
    this.hasAnchored = false;

    this._tmpCamPos = new THREE.Vector3();
    this._tmpCamDir = new THREE.Vector3();
    this._tmpTargetPos = new THREE.Vector3();

    this._buildCurvedGlass();
    this._buildButtons();
    this._redrawCanvas();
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
    // 1. Subtle stereo outer glow backplate
    const backGeo = this._createCurvedPlane(this.width + 0.032, this.height + 0.032, 24);
    this.backGlowMat = new THREE.MeshBasicMaterial({
      color: 0xf4b860,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.backGlowMesh = new THREE.Mesh(backGeo, this.backGlowMat);
    this.backGlowMesh.position.z = -0.011;
    this.backGlowMesh.renderOrder = 30;
    this.group.add(this.backGlowMesh);

    // 2. Main curved high-res tutorial canvas glass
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

    // 3. Top & bottom curved specular rim lines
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

    // 4. Sculpted 3D corner mount brackets for stereo depth
    this.bracketMat = new THREE.LineBasicMaterial({
      color: 0xffe2a8,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const arm = 0.034;
    const hw = this.width / 2 + 0.007;
    const hh = this.height / 2 + 0.007;
    for (const [sx, sy] of [
      [-1, 1],
      [1, 1],
      [1, -1],
      [-1, -1],
    ]) {
      const cx = sx * hw;
      const cy = sy * hh;
      const cz = this._curveZ(cx) + 0.011;
      const ax = cx - sx * arm;
      const az = this._curveZ(ax) + 0.011;
      const pts = [
        new THREE.Vector3(ax, cy, az),
        new THREE.Vector3(cx, cy, cz),
        new THREE.Vector3(cx, cy - sy * arm, cz),
      ];
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), this.bracketMat);
      line.renderOrder = 33;
      this.group.add(line);
    }
  }

  _buildButtons() {
    // Pixel coordinates on 1440×920 canvas -> exact 3D curved coordinates (2000 px/m)
    const pixelDefs = [
      { id: 'skip_top', px: 1094, py: 36, pw: 300, ph: 72, color: 0xf28b74 },
      { id: 'prev', px: 46, py: 784, pw: 248, ph: 86, color: 0x8cc9ff },
      { id: 'skip', px: 500, py: 784, pw: 440, ph: 86, color: 0xf28b74 },
      { id: 'next', px: 1064, py: 784, pw: 330, ph: 86, color: 0xffd28a },
    ];

    this.buttons = [];
    for (const d of pixelDefs) {
      const x = ((d.px + d.pw / 2) / this.canvas.width - 0.5) * this.width;
      const y = (0.5 - (d.py + d.ph / 2) / this.canvas.height) * this.height;
      const w = d.pw / 2000;
      const h = d.ph / 2000;
      const baseZ = this._curveZ(x) + 0.012;

      const mat = new THREE.MeshBasicMaterial({
        color: d.color,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.012, h + 0.014), mat);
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
    const accent = new THREE.Color(step.accentHex || '#f4b860');
    this.frameMat.color.copy(accent);
    this.backGlowMat.color.copy(accent);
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
      if (dx <= btn.w * 0.56 && dy <= btn.h * 0.68 && dz <= 0.044) {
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

  _hexAlpha(hex, alpha) {
    const c = new THREE.Color(hex);
    return `rgba(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)}, ${alpha})`;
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
    return curY;
  }

  _redrawCanvas() {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const step = TUTORIAL_STEPS[this.stepIndex];
    const accent = step.accentHex || '#f4b860';
    const isStepDone = this.completedSteps.has(step.id);
    const isLast = this.stepIndex === TUTORIAL_STEPS.length - 1;

    ctx.clearRect(0, 0, W, H);

    // 1. Deep obsidian spatial glass backdrop
    this._roundRect(ctx, 10, 10, W - 20, H - 20, 32);
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, 'rgba(8, 13, 24, 0.94)');
    bgGrad.addColorStop(0.55, 'rgba(10, 17, 32, 0.92)');
    bgGrad.addColorStop(1, 'rgba(7, 11, 20, 0.95)');
    ctx.fillStyle = bgGrad;
    ctx.fill();

    ctx.lineWidth = 2.6;
    ctx.strokeStyle = this._hexAlpha(accent, 0.56);
    ctx.stroke();

    // Soft top radial glow
    const glow = ctx.createRadialGradient(360, 40, 20, 360, 40, 520);
    glow.addColorStop(0, this._hexAlpha(accent, 0.16));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    this._roundRect(ctx, 10, 10, W - 20, H - 20, 32);
    ctx.clip();
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, 300);
    ctx.restore();

    // 2. Top Header
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillStyle = accent;
    ctx.fillText(`MIXED REALITY TUTORIAL  ·  STEP 0${step.number} OF 0${TUTORIAL_STEPS.length}`, 48, 56);

    ctx.font = '700 38px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#f5f9ff';
    ctx.fillText(step.title, 48, 106);

    // Step indicator pills (center-right before Skip button)
    const pillStartX = 768;
    for (let i = 0; i < TUTORIAL_STEPS.length; i++) {
      const s = TUTORIAL_STEPS[i];
      const px = pillStartX + i * 74;
      const py = 50;
      const active = i === this.stepIndex;
      const done = this.completedSteps.has(s.id);

      this._roundRect(ctx, px, py, 60, 36, 18);
      if (done) {
        ctx.fillStyle = 'rgba(120, 226, 182, 0.24)';
        ctx.strokeStyle = '#8ce3c4';
      } else if (active) {
        ctx.fillStyle = this._hexAlpha(accent, 0.28);
        ctx.strokeStyle = accent;
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      }
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillStyle = done ? '#b8f7df' : active ? '#ffffff' : 'rgba(190, 210, 238, 0.65)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(done ? '✓' : `0${i + 1}`, px + 30, py + 19);
    }

    // Top-right Skip button
    this._drawCanvasButton(ctx, this.buttons[0], {
      label: this.alreadyCompletedBefore ? 'SKIP (DONE) ✕' : 'SKIP TUTORIAL ✕',
      fill: 'rgba(239, 125, 100, 0.22)',
      stroke: 'rgba(255, 165, 142, 0.85)',
      textColor: '#ffece7',
      fontSize: 20,
    });

    // Subtle header hairline divider
    ctx.beginPath();
    ctx.moveTo(46, 130);
    ctx.lineTo(W - 46, 130);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 3. LEFT COLUMN: Animated Gesture Stage (x=46..684, y=150..748)
    const stageX = 46;
    const stageY = 150;
    const stageW = 638;
    const stageH = 596;

    this._roundRect(ctx, stageX, stageY, stageW, stageH, 24);
    ctx.fillStyle = 'rgba(14, 22, 38, 0.86)';
    ctx.fill();
    ctx.strokeStyle = this._hexAlpha(accent, 0.36);
    ctx.lineWidth = 2;
    ctx.stroke();

    // Stage top label & gesture badge
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(190, 214, 244, 0.72)';
    ctx.fillText('LIVE HAND GESTURE PREVIEW', stageX + 28, stageY + 38);

    // Gesture name pill
    this._roundRect(ctx, stageX + 26, stageY + 52, stageW - 52, 44, 12);
    ctx.fillStyle = this._hexAlpha(accent, 0.15);
    ctx.fill();
    ctx.strokeStyle = this._hexAlpha(accent, 0.45);
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.font = '700 19px "JetBrains Mono", monospace';
    ctx.fillStyle = '#fff5e0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(step.gestureName.toUpperCase(), stageX + stageW / 2, stageY + 75);

    // Draw animated live gesture canvas diagram
    this._drawAnimatedGesture(ctx, step.gestureType, stageX + 24, stageY + 112, stageW - 48, 392, this.animTime);

    // Status pill at bottom of stage
    this._roundRect(ctx, stageX + 26, stageY + 522, stageW - 52, 50, 14);
    if (isStepDone) {
      ctx.fillStyle = 'rgba(120, 226, 182, 0.22)';
      ctx.strokeStyle = '#8ce3c4';
    } else {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    }
    ctx.lineWidth = 1.8;
    ctx.fill();
    ctx.stroke();

    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillStyle = isStepDone ? '#b8f7df' : '#d5e6fc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      isStepDone
        ? '✓ GESTURE DETECTED — PINCH NEXT TO CONTINUE'
        : 'TRY THIS GESTURE IN YOUR ROOM · OR PINCH NEXT',
      stageX + stageW / 2,
      stageY + 548
    );

    // 4. RIGHT COLUMN: Two clear instruction cards (x=714..1394)
    const rightX = 714;
    const rightW = 680;

    // Card 1: What Gesture to Make
    this._roundRect(ctx, rightX, 150, rightW, 276, 22);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.13)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = accent;
    this._roundRect(ctx, rightX + 24, 178, 6, 30, 3);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillStyle = accent;
    ctx.fillText('01  ·  WHAT GESTURE TO MAKE', rightX + 44, 199);

    ctx.font = '500 26px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#f2f7ff';
    this._wrapText(ctx, step.whatToMake, rightX + 28, 248, rightW - 56, 38);

    // Card 2: How It Proceeds in Mixed Reality
    this._roundRect(ctx, rightX, 448, rightW, 298, 22);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(124, 198, 255, 0.28)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = '#7cc6ff';
    this._roundRect(ctx, rightX + 24, 476, 6, 30, 3);
    ctx.fill();

    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillStyle = '#7cc6ff';
    ctx.fillText('02  ·  HOW IT PROCEEDS IN MIXED REALITY', rightX + 44, 497);

    ctx.font = '500 25px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = 'rgba(232, 242, 255, 0.94)';
    this._wrapText(ctx, step.howItProceeds, rightX + 28, 546, rightW - 56, 36);

    // 5. Bottom Spatial Action Buttons
    this._drawCanvasButton(ctx, this.buttons[1], {
      label: '← BACK',
      fill: this.stepIndex === 0 ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.09)',
      stroke: this.stepIndex === 0 ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.34)',
      textColor: this.stepIndex === 0 ? 'rgba(180, 198, 224, 0.42)' : '#f2f7ff',
      fontSize: 24,
    });

    this._drawCanvasButton(ctx, this.buttons[2], {
      label: this.alreadyCompletedBefore ? 'SKIP · ALREADY DONE' : 'SKIP TUTORIAL',
      fill: 'rgba(239, 125, 100, 0.16)',
      stroke: 'rgba(255, 165, 142, 0.72)',
      textColor: '#ffe7e0',
      fontSize: 23,
    });

    this._drawCanvasButton(ctx, this.buttons[3], {
      label: isLast ? 'START EXPLORING ✓' : 'NEXT STEP →',
      fill: 'rgba(244, 184, 96, 0.28)',
      stroke: 'rgba(255, 220, 152, 0.92)',
      textColor: '#fff8e8',
      fontSize: 24,
    });

    this.texture.needsUpdate = true;
  }

  _drawCanvasButton(ctx, btn, { label, fill, stroke, textColor, fontSize = 22 }) {
    this._roundRect(ctx, btn.px, btn.py, btn.pw, btn.ph, 18);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = stroke;
    ctx.stroke();

    ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, btn.px + btn.pw / 2, btn.py + btn.ph / 2 + 1);
  }

  /**
   * Draws live, animated vector diagrams showing BOTH the Quest 3 hand posture
   * AND how the interaction unfolds in Mixed Reality space.
   */
  _drawAnimatedGesture(ctx, type, x, y, w, h, t) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    const cx = x + w / 2;
    const cy = y + h / 2;
    const wave = 0.5 + 0.5 * Math.sin(t * 2.1);

    if (type === 'two_hand_middle_pinch') {
      // Spread factor animates hands apart and together
      const spread = 115 + wave * 62;
      const leftPinchX = cx - spread;
      const rightPinchX = cx + spread;
      const beamY = cy + 6;
      const zoomVal = (0.9 + wave * 1.15).toFixed(2);

      // Expanding solar-system scale rings in center
      const ringR = 26 + wave * 34;
      ctx.beginPath();
      ctx.arc(cx, beamY, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(124, 198, 255, 0.42)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(cx, beamY, 12 + wave * 7, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(244, 184, 96, 0.32)';
      ctx.fill();
      ctx.strokeStyle = '#f4b860';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Golden zoom beam connecting both middle-finger pinches
      ctx.beginPath();
      ctx.moveTo(leftPinchX, beamY);
      ctx.lineTo(rightPinchX, beamY);
      ctx.strokeStyle = '#f4b860';
      ctx.lineWidth = 3.5;
      ctx.setLineDash([10, 8]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Live Zoom badge above beam
      this._roundRect(ctx, cx - 86, y + 36, 172, 42, 12);
      ctx.fillStyle = 'rgba(10, 18, 32, 0.92)';
      ctx.fill();
      ctx.strokeStyle = '#ffd28a';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffe6b8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`ZOOM ${zoomVal}×`, cx, y + 58);

      // Outward arrows
      const arrowOff = 54 + wave * 24;
      ctx.strokeStyle = '#ffe5b4';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // Left arrow
      ctx.beginPath();
      ctx.moveTo(cx - arrowOff, y + 114);
      ctx.lineTo(cx - arrowOff - 32, y + 114);
      ctx.moveTo(cx - arrowOff - 20, y + 104);
      ctx.lineTo(cx - arrowOff - 32, y + 114);
      ctx.lineTo(cx - arrowOff - 20, y + 124);
      // Right arrow
      ctx.moveTo(cx + arrowOff, y + 114);
      ctx.lineTo(cx + arrowOff + 32, y + 114);
      ctx.moveTo(cx + arrowOff + 20, y + 104);
      ctx.lineTo(cx + arrowOff + 32, y + 114);
      ctx.lineTo(cx + arrowOff + 20, y + 124);
      ctx.stroke();

      // Left & Right stylized hands pinching thumb + middle
      this._drawPinchHand(ctx, leftPinchX, beamY, 1, '#f4b860');
      this._drawPinchHand(ctx, rightPinchX, beamY, -1, '#f4b860');

      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(205, 224, 248, 0.85)';
      ctx.textAlign = 'center';
      ctx.fillText('LEFT THUMB + MIDDLE', x + 132, y + h - 24);
      ctx.fillText('RIGHT THUMB + MIDDLE', x + w - 132, y + h - 24);
    } else if (type === 'grab_and_throw') {
      // Phase cycles smoothly from Grab -> Throw Arc -> Sticks Left + Panel Unfurls Right
      const cycle = (t * 0.45) % 1;
      const throwP = THREE.MathUtils.smoothstep(cycle, 0.12, 0.52);
      const panelP = THREE.MathUtils.smoothstep(cycle, 0.45, 0.72);

      // Starting grab position -> landing Left-hand position
      const p0x = x + 76;
      const p0y = y + 260;
      const p1x = x + 230;
      const p1y = y + 186;

      // Dashed trajectory curve
      ctx.beginPath();
      ctx.moveTo(p0x, p0y);
      ctx.quadraticCurveTo(x + 145, y + 112, p1x, p1y);
      ctx.strokeStyle = 'rgba(244, 184, 96, 0.78)';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 7]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Grabbing hand ghost at origin
      ctx.beginPath();
      ctx.arc(p0x, p0y, 24, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(244, 184, 96, 0.16)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 184, 96, 0.65)';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Interpolated planet along arc (sticks on LEFT after throwP == 1)
      const qx = (1 - throwP) * (1 - throwP) * p0x + 2 * (1 - throwP) * throwP * (x + 145) + throwP * throwP * p1x;
      const qy = (1 - throwP) * (1 - throwP) * p0y + 2 * (1 - throwP) * throwP * (y + 112) + throwP * throwP * p1y;

      // Planet axis + Saturn-style rings + glowing planet sphere
      ctx.save();
      ctx.translate(qx, qy);
      ctx.beginPath();
      ctx.moveTo(0, -56);
      ctx.lineTo(0, 56);
      ctx.strokeStyle = 'rgba(140, 208, 255, 0.85)';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, 54, 16, -0.22, 0, Math.PI * 2);
      ctx.strokeStyle = '#ebd4a2';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(222, 184, 122, 0.55)';
      ctx.fill();
      ctx.strokeStyle = '#f8dfa8';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Horizontal connector tether & Curved NASA Panel unfolding cleanly on RIGHT (zero overlap!)
      if (panelP > 0.02) {
        ctx.save();
        ctx.globalAlpha = panelP;
        const panelX = x + 324;
        const panelY = y + 92;
        const panelW = 242;
        const panelH = 192;

        ctx.beginPath();
        ctx.moveTo(p1x + 56, p1y);
        ctx.lineTo(panelX - 6, p1y);
        ctx.strokeStyle = '#7cc6ff';
        ctx.lineWidth = 2.6;
        ctx.setLineDash([6, 5]);
        ctx.stroke();
        ctx.setLineDash([]);

        this._roundRect(ctx, panelX, panelY, panelW, panelH, 18);
        ctx.fillStyle = 'rgba(10, 18, 34, 0.94)';
        ctx.fill();
        ctx.strokeStyle = '#7cc6ff';
        ctx.lineWidth = 2.8;
        ctx.stroke();

        // NASA thumbnail + telemetry bars + red Close chip
        this._roundRect(ctx, panelX + 18, panelY + 46, 86, 86, 12);
        ctx.fillStyle = 'rgba(244, 184, 96, 0.24)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(244, 184, 96, 0.65)';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(panelX + 61, panelY + 89, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#f4b860';
        ctx.fill();

        this._roundRect(ctx, panelX + 178, panelY + 14, 48, 22, 7);
        ctx.fillStyle = 'rgba(242, 108, 86, 0.45)';
        ctx.fill();
        ctx.strokeStyle = '#ffaa96';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        this._roundRect(ctx, panelX + 118, panelY + 52, 104, 12, 5);
        ctx.fill();
        ctx.fillStyle = 'rgba(180, 212, 248, 0.42)';
        this._roundRect(ctx, panelX + 118, panelY + 76, 88, 9, 4);
        ctx.fill();
        this._roundRect(ctx, panelX + 118, panelY + 96, 98, 9, 4);
        ctx.fill();
        this._roundRect(ctx, panelX + 118, panelY + 116, 76, 9, 4);
        ctx.fill();
        ctx.restore();
      }

      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(205, 224, 248, 0.8)';
      ctx.fillText('1. GRAB & THROW', x + 94, y + h - 24);
      ctx.fillStyle = '#ffe5b4';
      ctx.fillText('2. STICKS LEFT', x + 236, y + h - 24);
      ctx.fillStyle = '#7cc6ff';
      ctx.fillText('3. NASA UI RIGHT', x + 444, y + h - 24);
    } else if (type === 'raycast_point_pinch') {
      // Hand aiming laser across room onto ✕ CLOSE button
      const handX = x + 88;
      const handY = y + 238;
      const panelX = x + 306;
      const panelY = y + 74;
      const panelW = 256;
      const panelH = 208;
      const closeCx = panelX + panelW - 58;
      const closeCy = panelY + 34;

      // Sweeping aim onto CLOSE button & pulsing pinch click
      const targetY = closeCy + (1 - wave) * 62;
      const onClose = wave > 0.72;

      // Distant curved NASA panel
      this._roundRect(ctx, panelX, panelY, panelW, panelH, 20);
      ctx.fillStyle = 'rgba(10, 18, 34, 0.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(124, 198, 255, 0.75)';
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Panel contents
      this._roundRect(ctx, panelX + 20, panelY + 62, 86, 86, 12);
      ctx.fillStyle = 'rgba(124, 198, 255, 0.14)';
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
      this._roundRect(ctx, panelX + 122, panelY + 76, 110, 12, 5);
      ctx.fill();
      this._roundRect(ctx, panelX + 122, panelY + 100, 92, 9, 4);
      ctx.fill();

      // Highlighted ✕ CLOSE button
      this._roundRect(ctx, panelX + panelW - 108, panelY + 14, 94, 40, 10);
      ctx.fillStyle = onClose ? 'rgba(244, 184, 96, 0.42)' : 'rgba(242, 108, 86, 0.36)';
      ctx.fill();
      ctx.strokeStyle = onClose ? '#ffe5a8' : '#ffaa96';
      ctx.lineWidth = onClose ? 3 : 2;
      ctx.stroke();
      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✕ CLOSE', closeCx, closeCy + 1);

      // Luminous laser ray from hand to panel surface
      ctx.beginPath();
      ctx.moveTo(handX + 36, handY - 20);
      ctx.lineTo(closeCx, targetY);
      ctx.strokeStyle = onClose ? '#ffda8e' : '#7cc6ff';
      ctx.lineWidth = onClose ? 4 : 3;
      ctx.stroke();

      // Glowing reticle cursor on glass
      ctx.beginPath();
      ctx.arc(closeCx, targetY, onClose ? 16 : 11, 0, Math.PI * 2);
      ctx.strokeStyle = onClose ? '#ffe5a8' : '#8cd2ff';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(closeCx, targetY, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Pointing hand silhouette
      this._drawPinchHand(ctx, handX + 34, handY - 18, 1, onClose ? '#ffda8e' : '#8ce3c4');

      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(205, 224, 248, 0.85)';
      ctx.fillText('POINT + PINCH', x + 124, y + h - 24);
      ctx.fillStyle = '#8ce3c4';
      ctx.fillText('WORKS FROM UP TO 8M AWAY', x + 412, y + h - 24);
    } else {
      // lock_and_resize
      const leftCx = x + w * 0.26;
      const rightCx = x + w * 0.74;
      const midY = cy + 8;

      // Left half: Locked solar system perimeter
      ctx.beginPath();
      ctx.ellipse(leftCx, midY + 12, 110, 48, 0, 0, Math.PI * 2);
      ctx.strokeStyle = '#f4b860';
      ctx.lineWidth = 3.2;
      ctx.setLineDash([10, 8]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orbiting dots + Sun
      ctx.beginPath();
      ctx.arc(leftCx, midY + 12, 18, 0, Math.PI * 2);
      ctx.fillStyle = '#ff9f43';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(leftCx + Math.cos(t * 1.4) * 68, midY + 12 + Math.sin(t * 1.4) * 28, 9, 0, Math.PI * 2);
      ctx.fillStyle = '#7cc6ff';
      ctx.fill();

      this._roundRect(ctx, leftCx - 78, y + 36, 156, 38, 11);
      ctx.fillStyle = 'rgba(244, 184, 96, 0.24)';
      ctx.fill();
      ctx.strokeStyle = '#f4b860';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffe6b8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('AREA LOCKED', leftCx, y + 56);

      // Center divider
      ctx.beginPath();
      ctx.moveTo(cx, y + 34);
      ctx.lineTo(cx, y + h - 58);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Right half: Pause -> Select -> Scale Up Individual Planet
      this._roundRect(ctx, rightCx - 104, y + 36, 208, 38, 11);
      ctx.fillStyle = 'rgba(124, 198, 255, 0.2)';
      ctx.fill();
      ctx.strokeStyle = '#7cc6ff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#e6f5ff';
      ctx.fillText('PAUSE → SIZE +', rightCx, y + 56);

      const scaleVal = 1.0 + wave * 1.25;
      const planetR = 28 + wave * 32;
      ctx.beginPath();
      ctx.arc(rightCx, midY + 14, 28, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(124, 198, 255, 0.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(rightCx, midY + 14, planetR, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(90, 180, 255, 0.28)';
      ctx.fill();
      ctx.strokeStyle = '#7cc6ff';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${scaleVal.toFixed(1)}×`, rightCx, midY + 16);

      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(205, 224, 248, 0.85)';
      ctx.fillText('LOCK / UNLOCK AREA', leftCx, y + h - 24);
      ctx.fillStyle = '#f4b860';
      ctx.fillText('RESIZE EACH PLANET', rightCx, y + h - 24);
    }

    ctx.restore();
  }

  _drawPinchHand(ctx, pinchX, pinchY, dir = 1, glowColor = '#f4b860') {
    ctx.save();
    ctx.translate(pinchX, pinchY);
    ctx.scale(dir, 1);

    // Stylized translucent hand outline behind pinch point
    ctx.beginPath();
    ctx.moveTo(-66, 68);
    ctx.quadraticCurveTo(-72, 22, -52, -2);
    ctx.lineTo(-34, -44);
    ctx.quadraticCurveTo(-24, -52, -20, -40);
    ctx.lineTo(-26, -4);
    ctx.lineTo(-4, -12);
    ctx.quadraticCurveTo(6, -12, 2, -2);
    ctx.lineTo(-18, 12);
    ctx.lineTo(0, 10);
    ctx.quadraticCurveTo(8, 14, -2, 22);
    ctx.lineTo(-30, 32);
    ctx.lineTo(-36, 68);
    ctx.closePath();
    ctx.fillStyle = 'rgba(124, 198, 255, 0.16)';
    ctx.fill();
    ctx.strokeStyle = '#8ecaff';
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Glowing pinch contact ring
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fillStyle = this._hexAlpha(glowColor, 0.28);
    ctx.fill();
    ctx.strokeStyle = glowColor;
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff8e6';
    ctx.fill();

    ctx.restore();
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

      this.anchorPos
        .copy(this._tmpCamPos)
        .addScaledVector(horizDir, 1.08);
      this.anchorPos.y = THREE.MathUtils.clamp(this._tmpCamPos.y - 0.06, 1.24, 1.56);
      this.group.position.copy(this.anchorPos);
      this.hasAnchored = true;
    }

    // Lift gracefully out of the way whenever the user tests throwing a planet & opens the NASA panel!
    this._tmpTargetPos.copy(this.anchorPos);
    if (infoPanelOpen) {
      this._tmpTargetPos.y += 0.32;
    }
    this.group.position.lerp(this._tmpTargetPos, Math.min(1, dt * 5.0));
    this.group.position.y += Math.sin(elapsed * 1.2) * 0.00035;
    this.group.lookAt(this._tmpCamPos);

    const s = 0.88 + 0.12 * this.fade;
    this.group.scale.setScalar(s);

    this.panelMat.opacity = this.fade;
    this.backGlowMat.opacity = this.fade * 0.14;
    this.frameMat.opacity = this.fade * 0.72;
    this.bracketMat.opacity = this.fade * 0.88;

    for (const btn of this.buttons) {
      btn.hover = THREE.MathUtils.lerp(btn.hover, 0, Math.min(1, dt * 8));
      btn.press = THREE.MathUtils.lerp(btn.press, 0, Math.min(1, dt * 10));
      btn.mat.opacity = (btn.hover * 0.45 + btn.press * 0.55) * this.fade;
      btn.mesh.position.z = btn.baseZ - btn.press * 0.008;
    }

    // Smooth ~15fps live gesture animation redraw while visible in Quest 3
    this.animTime += dt;
    this.redrawAccum += dt;
    if (this.redrawAccum >= 0.066) {
      this.redrawAccum = 0;
      this._redrawCanvas();
    }
  }
}
