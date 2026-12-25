import * as THREE from 'three';

/**
 * SpatialControlBar — Floating 3D Mixed Reality Dock (clickable by direct poke OR far-distance hand raycast!):
 *  - LOCK / UNLOCK  (locks & unlocks the Solar System's physical room area)
 *  - PAUSE / PLAY   (pauses orbits to enable independent per-planet resizing)
 *  - SIZE − / SIZE + (shrink / grow the currently selected planet while paused)
 *  - FADE OUT / IN  (smooth cosmic fade-out & fade-in)
 *  - RESET          (returns stuck planets, resets sizes, unlocks & recenters)
 */
export class SpatialControlBar {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.callbacks = callbacks;

    this.group = new THREE.Group();
    this.group.name = 'SpatialControlBar';
    this.group.position.set(0, 0.84, -0.78);
    this.group.rotation.x = -0.32;
    this.scene.add(this.group);

    this.visibleInXR = true;
    this.statusText = 'HANDS OR CONTROLLERS · SIDE GRIP / PINCH TO GRAB & THROW · TRIGGER / PINCH TO CLICK UI';

    this.buttons = [
      { id: 'lock', label: 'UNLOCKED', active: false, accent: 'gold' },
      { id: 'pause', label: 'PAUSE', active: false },
      { id: 'size_down', label: 'SIZE −', active: false, accent: 'gold' },
      { id: 'size_up', label: 'SIZE +', active: false, accent: 'gold' },
      { id: 'fade', label: 'FADE OUT', active: false },
      { id: 'tutorial', label: 'TUTORIAL', active: false, accent: 'gold' },
      { id: 'reset', label: 'RESET', active: false },
    ];

    this._buildDock();
  }

  _buildDock() {
    const btnW = 0.118;
    const btnH = 0.056;
    const gap = 0.010;
    const totalW = this.buttons.length * btnW + (this.buttons.length - 1) * gap;
    const startX = -totalW / 2 + btnW / 2;

    const backGeo = new THREE.PlaneGeometry(totalW + 0.052, 0.144);
    this.backMat = new THREE.MeshBasicMaterial({
      color: 0x050810,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.backMesh = new THREE.Mesh(backGeo, this.backMat);
    this.backMesh.position.set(0, 0.016, -0.004);
    this.backMesh.userData = { kind: 'dockBody' };
    this.group.add(this.backMesh);

    const bw = (totalW + 0.052) / 2;
    const bh = 0.144 / 2;
    const borderPts = [
      new THREE.Vector3(-bw, 0.016 - bh, -0.002),
      new THREE.Vector3(bw, 0.016 - bh, -0.002),
      new THREE.Vector3(bw, 0.016 + bh, -0.002),
      new THREE.Vector3(-bw, 0.016 + bh, -0.002),
    ];
    this.borderMat = new THREE.LineBasicMaterial({
      color: 0x9ed4ff,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.group.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(borderPts), this.borderMat));

    this.statusCanvas = document.createElement('canvas');
    this.statusCanvas.width = 1440;
    this.statusCanvas.height = 72;
    this.statusCtx = this.statusCanvas.getContext('2d');
    this.statusTex = new THREE.CanvasTexture(this.statusCanvas);
    this.statusTex.colorSpace = THREE.SRGBColorSpace;
    this.statusTex.anisotropy = 4;
    this.statusMat = new THREE.MeshBasicMaterial({
      map: this.statusTex,
      transparent: true,
      opacity: 0.98,
      depthWrite: false,
    });
    const statusMesh = new THREE.Mesh(new THREE.PlaneGeometry(totalW + 0.03, 0.042), this.statusMat);
    statusMesh.position.set(0, 0.058, 0.002);
    this.group.add(statusMesh);
    this._redrawStatus();

    this.buttons.forEach((btn, i) => {
      const canvas = document.createElement('canvas');
      canvas.width = 320;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;

      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.98,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(btnW, btnH), mat);
      mesh.position.set(startX + i * (btnW + gap), -0.010, 0.006);
      mesh.userData = { kind: 'dockButton', buttonId: btn.id };
      this.group.add(mesh);

      btn.canvas = canvas;
      btn.ctx = ctx;
      btn.tex = tex;
      btn.mat = mat;
      btn.mesh = mesh;
      btn.x = mesh.position.x;
      btn.y = mesh.position.y;
      btn.w = btnW;
      btn.h = btnH;
      btn.hover = 0;
      btn.press = 0;

      this._redrawButton(btn);
    });
  }

  _redrawStatus() {
    const ctx = this.statusCtx;
    const W = this.statusCanvas.width;
    const H = this.statusCanvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.statusText, W / 2, H / 2);
    this.statusTex.needsUpdate = true;
  }

  _redrawButton(btn) {
    const ctx = btn.ctx;
    const W = btn.canvas.width;
    const H = btn.canvas.height;
    ctx.clearRect(0, 0, W, H);

    const r = 22;
    ctx.beginPath();
    ctx.moveTo(r, 5);
    ctx.arcTo(W - 5, 5, W - 5, H - 5, r);
    ctx.arcTo(W - 5, H - 5, 5, H - 5, r);
    ctx.arcTo(5, H - 5, 5, 5, r);
    ctx.arcTo(5, 5, W - 5, 5, r);
    ctx.closePath();

    const hovered = btn.hover > 0.25;
    if (btn.active) {
      if (btn.accent === 'gold') {
        ctx.fillStyle = hovered ? 'rgba(244, 184, 96, 0.44)' : 'rgba(244, 184, 96, 0.30)';
        ctx.strokeStyle = 'rgba(255, 224, 158, 0.96)';
      } else {
        ctx.fillStyle = hovered ? 'rgba(130, 200, 255, 0.42)' : 'rgba(110, 184, 255, 0.28)';
        ctx.strokeStyle = 'rgba(175, 224, 255, 0.92)';
      }
    } else {
      ctx.fillStyle = hovered ? 'rgba(255, 255, 255, 0.24)' : 'rgba(255, 255, 255, 0.10)';
      ctx.strokeStyle = hovered ? 'rgba(255, 224, 168, 0.90)' : 'rgba(210, 230, 255, 0.42)';
    }
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.font = '700 32px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(btn.label, W / 2, H / 2 + 1);
    btn.tex.needsUpdate = true;
  }

  setStatusText(text) {
    if (text === this.statusText) return;
    this.statusText = text;
    this._redrawStatus();
  }

  setButtonState(id, label, active) {
    const btn = this.buttons.find((b) => b.id === id);
    if (!btn) return;
    if (label !== undefined) btn.label = label;
    if (active !== undefined) btn.active = active;
    this._redrawButton(btn);
  }

  setXRVisible(visible) {
    this.group.visible = !!visible;
  }

  getInteractiveMeshes() {
    if (!this.group.visible) return [];
    return this.buttons.map((b) => b.mesh);
  }

  getRaycastTargets() {
    if (!this.group.visible) return [];
    return [...this.buttons.map((b) => b.mesh), this.backMesh];
  }

  triggerButton(buttonId) {
    const btn = this.buttons.find((b) => b.id === buttonId);
    if (!btn) return;
    btn.press = 1.0;
    this.callbacks.onAction?.(buttonId);
  }

  checkFingertipPoke(tipWorldPos) {
    if (!this.group.visible) return null;
    const localTip = tipWorldPos.clone();
    this.group.worldToLocal(localTip);
    if (Math.abs(localTip.z) > 0.038) return null;

    for (const btn of this.buttons) {
      if (
        Math.abs(localTip.x - btn.x) <= btn.w * 0.56 &&
        Math.abs(localTip.y - btn.y) <= btn.h * 0.68
      ) {
        return btn.id;
      }
    }
    return null;
  }

  setButtonHover(buttonId) {
    const btn = this.buttons.find((b) => b.id === buttonId);
    if (btn) btn.hover = 1.0;
  }

  update(dt, camera, isInXR) {
    this.group.visible = isInXR && this.visibleInXR;
    if (!this.group.visible) return;

    for (const btn of this.buttons) {
      const prevHov = btn.hover > 0.25;
      btn.hover = THREE.MathUtils.lerp(btn.hover, 0, Math.min(1, dt * 8));
      btn.press = THREE.MathUtils.lerp(btn.press, 0, Math.min(1, dt * 10));
      btn.mesh.position.z = 0.006 - btn.press * 0.008;
      if ((btn.hover > 0.25) !== prevHov) {
        this._redrawButton(btn);
      }
    }
  }
}
