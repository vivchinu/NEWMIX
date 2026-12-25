import * as THREE from 'three';

/**
 * SpatialControlBar — Portrait Card-Format 3D Quick Menu + Tactile 3D Wrist Button.
 *
 * Replaces the old bottom bar and automatic palm gesture:
 *  - Hands: A sleek circular glowing 3D MENU button sits directly on your wrist;
 *    pressing (poking) it with your other hand's finger (or raycast-clicking it) opens/closes the Portrait Card!
 *  - Controllers: Press A / B / X / Y on Quest Touch Plus controllers to open/close the Portrait Card!
 *  - Desktop: Click "Menu Card" (or press M) to preview and click the 3D Portrait Card with the mouse.
 *  - Clean Portrait Card format (0.30m × 0.45m, 780×1170 canvas) with ONLY:
 *      1. Area Lock (LOCKED / UNLOCKED)
 *      2. Orbits (PLAYING / PAUSED)
 *      3. Cosmos Fade (VISIBLE / FADED)
 *      4. Tutorial (OPEN / CLOSE)
 *      5. Reset System (RESET)
 *    plus a clean top-right ✕ close button (no SIZE − / SIZE + buttons).
 */
export class SpatialControlBar {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.callbacks = callbacks;

    this.group = new THREE.Group();
    this.group.name = 'SpatialPortraitMenuCard';
    this.group.visible = false;
    this.scene.add(this.group);

    // Portrait spatial card dimensions (2:3 vertical portrait aspect, 2600 px/m sharpness)
    this.width = 0.30;
    this.height = 0.45;
    this.curveRadius = 1.65;

    this.canvas = document.createElement('canvas');
    this.canvas.width = 780;
    this.canvas.height = 1170;
    this.ctx = this.canvas.getContext('2d');

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    this.texture.minFilter = THREE.LinearMipmapLinearFilter;
    this.texture.magFilter = THREE.LinearFilter;

    this.statusText = 'PRESS LEFT WRIST BUTTON OR CONTROLLER A/B/X/Y FOR MENU';
    this.isOpen = false;
    this.xrMenuOpen = false;
    this.xrMenuAnchorMode = 'hand'; // 'hand' (strictly attached to left hand) | 'controller'
    this.desktopPreviewOpen = false;
    this.fade = 0;
    this.hasAnchored = false;

    // Floating menu anchor positions (controller mode = in front; hand mode = right on left hand!)
    this.cardAnchorPos = new THREE.Vector3(0, 1.38, -0.82);
    this.handMenuWorldPos = new THREE.Vector3();
    this.handMenuLostTime = 0;

    // Tactile 3D Wrist Button state (attached strictly to visible left hand in XR)
    this.wristButtonVisible = false;
    this.hasWristAnchored = false;
    this.wristButtonWorldPos = new THREE.Vector3();
    this.wristButtonHover = 0;
    this.wristButtonPress = 0;

    this._tmpCamPos = new THREE.Vector3();
    this._tmpCamDir = new THREE.Vector3();
    this._tmpRight = new THREE.Vector3();
    this._tmpUp = new THREE.Vector3(0, 1, 0);

    // Strictly the 5 clean portrait menu rows (NO SIZE − / SIZE +!) + top-right ✕ close button
    this.closeButtonDef = {
      id: 'close_menu',
      px: 658,
      py: 34,
      pw: 84,
      ph: 80,
    };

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
    this._buildWristButton();
    this._redrawCard();
    this._redrawWristButton();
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
    // Crisp curved Portrait Card canvas (rounded edges drawn cleanly inside transparent canvas)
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

    // Build 3D interactive hit planes for the 5 portrait rows + top-right ✕ close button
    this.allHitButtons = [];

    const addHitButton = (def, colorHex) => {
      const x = ((def.px + def.pw / 2) / this.canvas.width - 0.5) * this.width;
      const y = (0.5 - (def.py + def.ph / 2) / this.canvas.height) * this.height;
      const w = (def.pw / this.canvas.width) * this.width;
      const h = (def.ph / this.canvas.height) * this.height;
      const baseZ = this._curveZ(x) + 0.010;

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
      mesh.userData = { kind: 'dockButton', buttonId: def.id };
      this.group.add(mesh);

      def.x = x;
      def.y = y;
      def.w = w;
      def.h = h;
      def.baseZ = baseZ;
      def.mesh = mesh;
      def.mat = mat;
      def.hover = 0;
      def.press = 0;
      this.allHitButtons.push(def);
    };

    addHitButton(this.closeButtonDef, 0xf28b74);
    for (const btn of this.buttons) {
      const colorHex =
        btn.accent === 'gold' ? 0xffd28a : btn.accent === 'coral' ? 0xf28b74 : 0x8cc9ff;
      addHitButton(btn, colorHex);
    }
  }

  /**
   * Builds the sleek, tactile 3D Wrist Menu Button (smartwatch-style glowing holographic disc)
   * worn cleanly on the user's wrist during Meta Quest 3 hand tracking.
   */
  _buildWristButton() {
    this.wristGroup = new THREE.Group();
    this.wristGroup.name = 'WristMenuButton';
    this.wristGroup.visible = false;
    this.scene.add(this.wristGroup);

    this.wristRadius = 0.028; // 5.6cm comfortable wearable disc — effortless to see & press!

    this.wristCanvas = document.createElement('canvas');
    this.wristCanvas.width = 256;
    this.wristCanvas.height = 256;
    this.wristCtx = this.wristCanvas.getContext('2d');
    this.wristTex = new THREE.CanvasTexture(this.wristCanvas);
    this.wristTex.colorSpace = THREE.SRGBColorSpace;
    this.wristTex.anisotropy = 4;

    this.wristDiscMat = new THREE.MeshBasicMaterial({
      map: this.wristTex,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.wristButtonMesh = new THREE.Mesh(
      new THREE.CircleGeometry(this.wristRadius, 36),
      this.wristDiscMat
    );
    this.wristButtonMesh.renderOrder = 35;
    this.wristButtonMesh.userData = { kind: 'wristButton' };
    this.wristGroup.add(this.wristButtonMesh);

    // Subtle glowing outer pulse ring around the wrist button
    this.wristRingMat = new THREE.MeshBasicMaterial({
      color: 0xf4b860,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.wristOuterRing = new THREE.Mesh(
      new THREE.RingGeometry(this.wristRadius * 1.04, this.wristRadius * 1.18, 36),
      this.wristRingMat
    );
    this.wristOuterRing.position.z = 0.001;
    this.wristOuterRing.renderOrder = 34;
    this.wristGroup.add(this.wristOuterRing);
  }

  _redrawWristButton() {
    const ctx = this.wristCtx;
    const S = 256;
    const c = S / 2;
    const isOpen = this.xrMenuOpen;
    const hovered = this.wristButtonHover > 0.25;

    ctx.clearRect(0, 0, S, S);

    // High-contrast circular obsidian watch button face
    ctx.beginPath();
    ctx.arc(c, c, 118, 0, Math.PI * 2);
    ctx.fillStyle = isOpen
      ? 'rgba(38, 26, 12, 0.96)'
      : hovered
      ? 'rgba(18, 30, 52, 0.96)'
      : 'rgba(6, 10, 20, 0.95)';
    ctx.fill();

    ctx.lineWidth = 10;
    ctx.strokeStyle = isOpen ? '#ffd793' : hovered ? '#ffe5b4' : '#7cc6ff';
    ctx.stroke();

    if (isOpen) {
      // Crisp ✕ close icon + CLOSE label
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(c - 30, c - 44);
      ctx.lineTo(c + 30, c + 16);
      ctx.moveTo(c + 30, c - 44);
      ctx.lineTo(c - 30, c + 16);
      ctx.stroke();

      ctx.font = '700 32px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffe5b4';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CLOSE', c, c + 64);
    } else {
      // Clean 3-bar menu icon + MENU label
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      for (const dy of [-42, -16, 10]) {
        ctx.beginPath();
        ctx.moveTo(c - 42, c + dy);
        ctx.lineTo(c + 42, c + dy);
        ctx.stroke();
      }

      ctx.font = '700 34px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffd98e';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('MENU', c, c + 62);
    }

    this.wristTex.needsUpdate = true;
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
      this._roundRect(ctx, cx - 18, cy - 4, 36, 28, 7);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 6, 11, Math.PI, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + 9, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (iconType === 'pause') {
      this._roundRect(ctx, cx - 14, cy - 17, 10, 34, 4);
      ctx.fill();
      this._roundRect(ctx, cx + 4, cy - 17, 10, 34, 4);
      ctx.fill();
    } else if (iconType === 'fade') {
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 5, cy, 13, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.fill();
    } else if (iconType === 'tutorial') {
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 22, 10, -0.45, 0, Math.PI * 2);
      ctx.stroke();
    } else if (iconType === 'reset') {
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

    // 1. High-contrast rounded deep obsidian portrait card (true transparent corners outside border)
    this._roundRect(ctx, 12, 12, W - 24, H - 24, 44);
    ctx.fillStyle = 'rgba(5, 8, 16, 0.985)';
    ctx.fill();

    // Soft top solar warmth
    const glow = ctx.createRadialGradient(W / 2, 70, 20, W / 2, 70, 420);
    glow.addColorStop(0, 'rgba(244, 184, 96, 0.16)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.save();
    this._roundRect(ctx, 12, 12, W - 24, H - 24, 44);
    ctx.clip();
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, 320);
    ctx.restore();

    // Crisp outer border
    this._roundRect(ctx, 12, 12, W - 24, H - 24, 44);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(220, 238, 255, 0.34)';
    ctx.stroke();

    // 2. Portrait Card Header
    this._roundRect(ctx, 48, 42, 68, 7, 4);
    ctx.fillStyle = '#f4b860';
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffd98e';
    ctx.fillText('SOLAR SYSTEM MENU', 48, 86);

    ctx.font = '700 46px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('Quick Controls', 48, 146);

    // Clean top-right ✕ Close button
    const cb = this.closeButtonDef;
    const cbHov = cb.hover > 0.25;
    this._roundRect(ctx, cb.px, cb.py, cb.pw, cb.ph, 22);
    ctx.fillStyle = cbHov ? 'rgba(242, 108, 86, 0.44)' : 'rgba(242, 108, 86, 0.24)';
    ctx.fill();
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = cbHov ? '#ffffff' : 'rgba(255, 165, 146, 0.88)';
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 34px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('✕', cb.px + cb.pw / 2, cb.py + cb.ph / 2 + 1);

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

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = '700 34px "Space Grotesk", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(btn.title, btn.px + 122, iconCy + 1);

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

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 19px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(196, 218, 246, 0.78)';
    ctx.fillText('POKE OR POINT & CLICK ANY OPTION', W / 2, H - 40);

    this.texture.needsUpdate = true;
  }

  /**
   * Updates the 3D Wrist Button and Hand-Anchored Menu world positions on the visible LEFT wrist.
   * When visible === false (left hand hidden behind back or lost), BOTH immediately hide!
   */
  setWristButtonPose({ visible, worldPos, handMenuPos }) {
    const isVis = !!visible;
    this.wristButtonVisible = isVis;
    if (isVis) {
      if (worldPos) this.wristButtonWorldPos.copy(worldPos);
      if (handMenuPos) this.handMenuWorldPos.copy(handMenuPos);
      this.handMenuLostTime = 0;
    } else {
      this.wristGroup.visible = false;
      this.hasWristAnchored = false;
      if (this.xrMenuOpen && this.xrMenuAnchorMode === 'hand') {
        this.group.visible = false;
        this.fade = 0;
        this.hasAnchored = false;
      }
    }
  }

  /**
   * Opens or closes the Portrait Card Menu in XR:
   *  - anchorMode === 'hand' (Wrist Button): strictly requires visible left hand & attaches directly above it!
   *  - anchorMode === 'controller' (A/B/X/Y): opens comfortably at arm's length in front of the viewer.
   */
  setXRMenuOpen(open, camera = null, anchorMode = 'hand') {
    const next = !!open;
    if (next && anchorMode === 'hand' && !this.wristButtonVisible) {
      // Never allow a hand-mode menu to open while the left hand is hidden!
      return false;
    }
    if (this.xrMenuOpen === next && (!next || this.xrMenuAnchorMode === anchorMode)) {
      return this.xrMenuOpen;
    }

    this.xrMenuOpen = next;
    this.handMenuLostTime = 0;

    if (next) {
      this.xrMenuAnchorMode = anchorMode;
      if (anchorMode === 'hand') {
        this.cardAnchorPos.copy(this.handMenuWorldPos);
        this.hasAnchored = false;
      } else if (camera) {
        camera.getWorldPosition(this._tmpCamPos);
        camera.getWorldDirection(this._tmpCamDir);
        const horiz = this._tmpCamDir.clone();
        horiz.y = 0;
        if (horiz.lengthSq() < 0.001) horiz.set(0, 0, -1);
        else horiz.normalize();

        this.cardAnchorPos.copy(this._tmpCamPos).addScaledVector(horiz, 0.78);
        this.cardAnchorPos.y = THREE.MathUtils.clamp(this._tmpCamPos.y - 0.10, 1.02, 1.56);
        this.hasAnchored = false;
      }
    }
    this._redrawWristButton();
    return this.xrMenuOpen;
  }

  toggleXRMenu(camera = null, anchorMode = 'hand') {
    this.wristButtonPress = 1.0;
    // If switching from hand mode to controller mode (or vice versa) while already open, close cleanly first
    return this.setXRMenuOpen(!this.xrMenuOpen, camera, anchorMode);
  }

  setDesktopPreviewOpen(open) {
    this.desktopPreviewOpen = !!open;
    if (open) {
      this.hasAnchored = false;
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
    const list = [];
    if (this.group.visible && this.fade >= 0.35) {
      list.push(...this.allHitButtons.map((b) => b.mesh));
    }
    if (this.wristGroup.visible) {
      list.push(this.wristButtonMesh);
    }
    return list;
  }

  getRaycastTargets() {
    const list = [];
    if (this.group.visible && this.fade >= 0.35) {
      list.push(...this.allHitButtons.map((b) => b.mesh), this.cardMesh);
    }
    if (this.wristGroup.visible) {
      list.push(this.wristButtonMesh);
    }
    return list;
  }

  triggerButton(buttonId) {
    if (buttonId === 'close_menu') {
      this.closeButtonDef.press = 1.0;
      this.xrMenuOpen = false;
      this.desktopPreviewOpen = false;
      this._redrawWristButton();
      this.callbacks.onMenuClosed?.();
      return;
    }
    const btn = this.buttons.find((b) => b.id === buttonId);
    if (!btn) return;
    btn.press = 1.0;
    this.callbacks.onAction?.(buttonId);
  }

  /**
   * Checks if the opposite hand's fingertip is pressing the 3D Wrist Button!
   */
  checkWristButtonPoke(tipWorldPos) {
    if (!this.wristGroup.visible || !this.wristButtonVisible) return false;
    return tipWorldPos.distanceTo(this.wristButtonWorldPos) <= this.wristRadius * 1.68;
  }

  setWristButtonHover() {
    this.wristButtonHover = 1.0;
  }

  checkFingertipPoke(tipWorldPos) {
    if (!this.group.visible || this.fade < 0.4) return null;
    const localTip = tipWorldPos.clone();
    this.group.worldToLocal(localTip);

    for (const btn of this.allHitButtons) {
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
    const btn = this.allHitButtons.find((b) => b.id === buttonId);
    if (btn) btn.hover = 1.0;
  }

  update(dt, camera, isInXR, elapsed = 0) {
    camera.getWorldPosition(this._tmpCamPos);
    camera.getWorldDirection(this._tmpCamDir);

    // 1. Update wearable 3D Wrist Button (STRICTLY visible ONLY when left hand is visibly tracked in XR!)
    const showWrist = isInXR && this.wristButtonVisible;
    this.wristGroup.visible = showWrist;
    if (!showWrist) {
      this.hasWristAnchored = false;
      if (isInXR && this.xrMenuOpen && this.xrMenuAnchorMode === 'hand') {
        // Left hand hidden -> immediately hide hand-anchored menu and auto-close after 0.25s hidden!
        this.group.visible = false;
        this.isOpen = false;
        this.fade = 0;
        this.hasAnchored = false;
        this.handMenuLostTime += dt;
        if (this.handMenuLostTime > 0.25) {
          this.xrMenuOpen = false;
          this.handMenuLostTime = 0;
          this._redrawWristButton();
        }
        return;
      }
    } else {
      this.handMenuLostTime = 0;
      if (!this.hasWristAnchored) {
        this.wristGroup.position.copy(this.wristButtonWorldPos);
        this.hasWristAnchored = true;
      } else {
        this.wristGroup.position.lerp(this.wristButtonWorldPos, Math.min(1, dt * 18.0));
      }
      this.wristGroup.lookAt(this._tmpCamPos);

      const prevWristHov = this.wristButtonHover > 0.25;
      this.wristButtonHover = THREE.MathUtils.lerp(this.wristButtonHover, 0, Math.min(1, dt * 8));
      this.wristButtonPress = THREE.MathUtils.lerp(this.wristButtonPress, 0, Math.min(1, dt * 10));
      if ((this.wristButtonHover > 0.25) !== prevWristHov) {
        this._redrawWristButton();
      }

      const pressScale = 1.0 - this.wristButtonPress * 0.14 + this.wristButtonHover * 0.08;
      this.wristGroup.scale.setScalar(pressScale);
      const pulse = 1.0 + Math.sin(elapsed * 3.2) * 0.06;
      this.wristOuterRing.scale.setScalar(pulse);
      this.wristRingMat.color.setHex(this.xrMenuOpen ? 0xffd793 : 0x7cc6ff);
      this.wristRingMat.opacity = this.xrMenuOpen ? 0.88 : 0.65;
    }

    // 2. Update floating Portrait Card Menu
    const shouldShow = isInXR
      ? this.xrMenuOpen && (this.xrMenuAnchorMode === 'controller' || this.wristButtonVisible)
      : this.desktopPreviewOpen;
    this.isOpen = shouldShow;

    const targetFade = shouldShow ? 1.0 : 0.0;
    this.fade = THREE.MathUtils.lerp(this.fade, targetFade, Math.min(1, dt * 10.0));

    const visible = this.fade > 0.015;
    this.group.visible = visible;
    if (!visible) {
      this.hasAnchored = false;
      return;
    }

    let baseScale = 1.0;
    if (isInXR) {
      if (this.xrMenuAnchorMode === 'hand') {
        // Strictly follow the user's visible left hand like a sleek wrist-mounted hologram card!
        baseScale = 0.78;
        if (!this.hasAnchored) {
          this.group.position.copy(this.handMenuWorldPos);
          this.hasAnchored = true;
        } else {
          this.group.position.lerp(this.handMenuWorldPos, Math.min(1, dt * 15.0));
        }
      } else {
        // Controller mode (A/B/X/Y): anchored comfortably in front of viewer
        if (!this.hasAnchored) {
          this.group.position.copy(this.cardAnchorPos);
          this.hasAnchored = true;
        } else {
          this.group.position.lerp(this.cardAnchorPos, Math.min(1, dt * 8.0));
        }
        this.group.position.y += Math.sin(elapsed * 1.4) * 0.0003;
      }
    } else {
      // Desktop preview: float cleanly to the right side of the Solar System
      this._tmpRight.crossVectors(this._tmpCamDir, this._tmpUp).normalize();
      const target = this._tmpCamPos
        .clone()
        .addScaledVector(this._tmpCamDir, 1.05)
        .addScaledVector(this._tmpRight, 0.42);
      if (!this.hasAnchored) {
        this.group.position.copy(target);
        this.hasAnchored = true;
      } else {
        this.group.position.lerp(target, Math.min(1, dt * 8.0));
      }
    }

    this.group.lookAt(this._tmpCamPos);

    const popScale = baseScale * (0.86 + 0.14 * this.fade);
    this.group.scale.setScalar(popScale);
    this.cardMat.opacity = this.fade;

    let needsRedraw = false;
    for (const btn of this.allHitButtons) {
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
