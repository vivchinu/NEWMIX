import * as THREE from 'three';

const SCIENCE_PROFILES = {
  sun: {
    earthDiameters: 109.2,
    gravity: '274 m/s² (27.9 g)',
    escapeVel: '617.7 km/s',
    composition: [
      { label: 'Hydrogen', pct: 73, color: '#ffae42' },
      { label: 'Helium', pct: 25, color: '#ffd98a' },
      { label: 'Heavy Elements', pct: 2, color: '#8cc9ff' },
    ],
    milestone: 'NASA Parker Solar Probe became the first spacecraft to fly through the Sun’s corona in 2021, sampling solar wind directly.',
  },
  mercury: {
    earthDiameters: 0.38,
    gravity: '3.7 m/s² (0.38 g)',
    escapeVel: '4.25 km/s',
    composition: [
      { label: 'Metallic Core', pct: 85, color: '#c8bfb5' },
      { label: 'Silicate Mantle', pct: 15, color: '#8c8378' },
    ],
    milestone: 'NASA’s MESSENGER orbited Mercury for 4 years (2011–2015), mapping 100% of its cratered surface and confirming polar ice.',
  },
  venus: {
    earthDiameters: 0.95,
    gravity: '8.87 m/s² (0.90 g)',
    escapeVel: '10.36 km/s',
    composition: [
      { label: 'Carbon Dioxide', pct: 96.5, color: '#e6be7e' },
      { label: 'Nitrogen & Clouds', pct: 3.5, color: '#c79b5c' },
    ],
    milestone: 'NASA’s Magellan radar-mapped 98% of Venus through its thick sulfuric acid clouds, revealing vast volcanic plains.',
  },
  earth: {
    earthDiameters: 1.0,
    gravity: '9.81 m/s² (1.00 g)',
    escapeVel: '11.19 km/s',
    composition: [
      { label: 'Nitrogen', pct: 78, color: '#5ab4ff' },
      { label: 'Oxygen', pct: 21, color: '#86e2ec' },
      { label: 'Argon / CO₂', pct: 1, color: '#f4b860' },
    ],
    milestone: 'NASA’s Earth Observing System monitors oceans, climate, clouds, and ice sheets continuously from polar and geostationary orbit.',
  },
  mars: {
    earthDiameters: 0.53,
    gravity: '3.72 m/s² (0.38 g)',
    escapeVel: '5.03 km/s',
    composition: [
      { label: 'Carbon Dioxide', pct: 95.3, color: '#e0724c' },
      { label: 'Nitrogen', pct: 2.7, color: '#c48d72' },
      { label: 'Argon / O₂', pct: 2.0, color: '#9ab0c9' },
    ],
    milestone: 'NASA’s Perseverance rover & Ingenuity helicopter achieved the first powered, controlled flight on another planet in Jezero Crater.',
  },
  jupiter: {
    earthDiameters: 10.97,
    gravity: '24.79 m/s² (2.53 g)',
    escapeVel: '59.5 km/s',
    composition: [
      { label: 'Hydrogen', pct: 89.8, color: '#e0b483' },
      { label: 'Helium', pct: 10.2, color: '#b88c62' },
    ],
    milestone: 'NASA’s Juno spacecraft dives beneath Jupiter’s intense radiation belts, revealing polar cyclone octagons and deep ammonia clouds.',
  },
  saturn: {
    earthDiameters: 9.14,
    gravity: '10.44 m/s² (1.07 g)',
    escapeVel: '35.5 km/s',
    composition: [
      { label: 'Hydrogen', pct: 96.3, color: '#ebd4a2' },
      { label: 'Helium', pct: 3.7, color: '#c2ab7a' },
    ],
    milestone: 'NASA’s Cassini orbited Saturn for 13 years, discovering water-ice geysers erupting from Enceladus and methane lakes on Titan.',
  },
  uranus: {
    earthDiameters: 3.98,
    gravity: '8.69 m/s² (0.89 g)',
    escapeVel: '21.3 km/s',
    composition: [
      { label: 'Hydrogen', pct: 82.5, color: '#8be0e8' },
      { label: 'Helium', pct: 15.2, color: '#6cb7c9' },
      { label: 'Methane', pct: 2.3, color: '#4d87cf' },
    ],
    milestone: 'NASA’s Voyager 2 flew within 81,500 km of Uranus in 1986, uncovering 10 new moons, two faint rings, and an off-center magnetic field.',
  },
  neptune: {
    earthDiameters: 3.86,
    gravity: '11.15 m/s² (1.14 g)',
    escapeVel: '23.5 km/s',
    composition: [
      { label: 'Hydrogen', pct: 80.0, color: '#5988ff' },
      { label: 'Helium', pct: 19.0, color: '#7fa8ff' },
      { label: 'Methane', pct: 1.0, color: '#8be0e8' },
    ],
    milestone: 'Discovered through mathematics before being seen by telescope, Neptune was explored close-up by NASA’s Voyager 2 in August 1989.',
  },
};

/**
 * HologramInfoPanel — Immersive Curved 3D Spatial NASA Observatory Window.
 *
 * Features:
 *  - Gently curved panoramic spatial glass plane (wraps subtly toward the viewer in Quest 3)
 *  - Multi-layer stereoscopic depth: soft ambient halo backplate, crisp curved glass canvas,
 *    floating 3D corner brackets, live 3D miniature rotating planet orb + ring cradle, & ambient stardust
 *  - Animated throw-reveal portal bloom when opened by throwing a planet away
 *  - Interactive 3D pokeable tabs (Overview / Science & Mission), NASA photo cycler, & Close button
 *  - Visual Axial Tilt compass dial, Earth-scale comparison gauge, & atmospheric composition bar
 */
export class HologramInfoPanel {
  constructor(scene, textureLoader, callbacks = {}) {
    this.scene = scene;
    this.textureLoader = textureLoader;
    this.callbacks = callbacks;

    this.group = new THREE.Group();
    this.group.name = 'HologramInfoPanel';
    this.group.visible = false;
    this.scene.add(this.group);

    // Larger, high-clarity Quest 3 spatial observatory dimensions (exact 2000 px/m isotropic resolution!)
    this.width = 0.94;
    this.height = 0.60;
    this.curveRadius = 2.05;

    // Ultra-crisp high-res canvas texture for effortless Quest 3 stereo legibility
    this.canvas = document.createElement('canvas');
    this.canvas.width = 1880;
    this.canvas.height = 1200;
    this.ctx = this.canvas.getContext('2d');

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    this.texture.minFilter = THREE.LinearMipmapLinearFilter;
    this.texture.magFilter = THREE.LinearFilter;

    this._buildCurvedGlassLayers();
    this._buildMiniaturePlanetBadge();
    this._buildAmbientParticles();
    this._buildButtons();
    this._buildTether();

    // State
    this.activeRecord = null;
    this.activeTab = 'overview'; // 'overview' | 'science'
    this.openedByThrow = false;
    this.photoIndex = 0;
    this.loadedImages = new Map();
    this.miniTextures = new Map();
    this.isOpen = false;
    this.fade = 0;
    this.openBurst = 0;

    // Anchor target (either pinned near throw landing point OR smoothly following planet)
    this.pinnedWorldAnchor = null;
    this.targetPos = new THREE.Vector3(0, 1.42, -0.76);
    this.initializedPos = false;

    this._tmpCamPos = new THREE.Vector3();
    this._tmpPlanetPos = new THREE.Vector3();
    this._tmpDir = new THREE.Vector3();
    this._tmpUp = new THREE.Vector3(0, 1, 0);
  }

  /**
   * Preloads primary NASA archive photographs at startup so opening any planet's
   * 3D Observatory Window displays its NASA photo instantaneously.
   */
  preloadPhotos(bodies) {
    if (!Array.isArray(bodies)) return;
    for (const rec of bodies) {
      const first = rec?.data?.photos?.[0];
      if (!first?.file || this.loadedImages.has(first.file)) continue;
      const img = new Image();
      img.onload = () => {
        this.loadedImages.set(first.file, img);
        if (this.isOpen && this.activeRecord?.data?.photos?.[this.photoIndex]?.file === first.file) {
          this._redrawCanvas(img, first);
        }
      };
      img.src = first.file;
    }
  }

  /**
   * Computes curved surface Z offset so elements follow the panoramic arc smoothly.
   */
  _curveZ(x) {
    const r = this.curveRadius;
    return r - Math.sqrt(Math.max(0.01, r * r - x * x));
  }

  _createCurvedPlaneGeometry(w, h, segX = 28) {
    const geo = new THREE.PlaneGeometry(w, h, segX, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      pos.setZ(i, this._curveZ(x));
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  _buildCurvedGlassLayers() {
    // 1. Soft translucent outer ambient glow backplate (sits slightly behind glass for stereo depth)
    const backGeo = this._createCurvedPlaneGeometry(this.width + 0.036, this.height + 0.036, 24);
    this.backGlowMat = new THREE.MeshBasicMaterial({
      color: 0x7cc6ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.backGlowMesh = new THREE.Mesh(backGeo, this.backGlowMat);
    this.backGlowMesh.position.z = -0.012;
    this.backGlowMesh.renderOrder = 22;
    this.group.add(this.backGlowMesh);

    // 2. Main curved high-resolution NASA Observatory glass panel
    const panelGeo = this._createCurvedPlaneGeometry(this.width, this.height, 28);
    this.panelMat = new THREE.MeshBasicMaterial({
      map: this.texture,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.panelMesh = new THREE.Mesh(panelGeo, this.panelMat);
    this.panelMesh.renderOrder = 25;
    this.panelMesh.userData = { kind: 'panelBody' };
    this.group.add(this.panelMesh);

    // 3. Curved luminous top & bottom specular rim lines
    const buildRimArc = (y, zOff) => {
      const pts = [];
      for (let i = 0; i <= 28; i++) {
        const x = -this.width / 2 + (i / 28) * this.width;
        pts.push(new THREE.Vector3(x, y, this._curveZ(x) + zOff));
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    };

    this.frameMat = new THREE.LineBasicMaterial({
      color: 0x8cc9ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.topRim = new THREE.Line(buildRimArc(this.height / 2, 0.004), this.frameMat);
    this.botRim = new THREE.Line(buildRimArc(-this.height / 2, 0.004), this.frameMat);
    this.topRim.renderOrder = 26;
    this.botRim.renderOrder = 26;
    this.group.add(this.topRim, this.botRim);

    // 4. Sculpted 3D floating corner mount brackets (proud by +1.2cm for real Quest 3 stereo depth!)
    this.bracketMat = new THREE.LineBasicMaterial({
      color: 0xffe0a3,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const arm = 0.036;
    const hw = this.width / 2 + 0.008;
    const hh = this.height / 2 + 0.008;
    const corners = [
      [-1, 1],
      [1, 1],
      [1, -1],
      [-1, -1],
    ];
    for (const [sx, sy] of corners) {
      const cx = sx * hw;
      const cy = sy * hh;
      const cz = this._curveZ(cx) + 0.012;
      const ax = cx - sx * arm;
      const az = this._curveZ(ax) + 0.012;
      const pts = [
        new THREE.Vector3(ax, cy, az),
        new THREE.Vector3(cx, cy, cz),
        new THREE.Vector3(cx, cy - sy * arm, cz),
      ];
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), this.bracketMat);
      line.renderOrder = 27;
      this.group.add(line);
    }

    // 5. Opening holographic portal burst ring
    const portalGeo = new THREE.RingGeometry(0.18, 0.195, 64);
    this.portalMat = new THREE.MeshBasicMaterial({
      color: 0xffdea3,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.portalRing = new THREE.Mesh(portalGeo, this.portalMat);
    this.portalRing.position.z = 0.016;
    this.portalRing.renderOrder = 28;
    this.group.add(this.portalRing);
  }

  /**
   * Builds a live 3D rotating miniature hologram of the selected planet floating proudly
   * in the top-right corner of the curved Observatory Window!
   */
  _buildMiniaturePlanetBadge() {
    this.miniGroup = new THREE.Group();
    const mx = this.width / 2 - 0.068;
    const my = this.height / 2 - 0.058;
    this.miniGroup.position.set(mx, my, this._curveZ(mx) + 0.036);
    this.group.add(this.miniGroup);

    this.miniTiltGroup = new THREE.Group();
    this.miniGroup.add(this.miniTiltGroup);

    this.miniMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
    });
    this.miniSphere = new THREE.Mesh(new THREE.SphereGeometry(0.029, 32, 24), this.miniMat);
    this.miniSphere.renderOrder = 29;
    this.miniTiltGroup.add(this.miniSphere);

    // Mini Saturn/Uranus ring (shown only for ringed planets)
    this.miniRingMat = new THREE.MeshBasicMaterial({
      color: 0xebd4a2,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.miniRing = new THREE.Mesh(new THREE.RingGeometry(0.036, 0.054, 48), this.miniRingMat);
    this.miniRing.rotation.x = Math.PI / 2;
    this.miniRing.visible = false;
    this.miniRing.renderOrder = 29;
    this.miniTiltGroup.add(this.miniRing);

    // Delicate orbital cradle halo orbiting the miniature hologram
    this.cradleMat = new THREE.MeshBasicMaterial({
      color: 0x8cc9ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.cradleRing = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.0012, 8, 48), this.cradleMat);
    this.cradleRing.rotation.x = Math.PI * 0.38;
    this.cradleRing.renderOrder = 28;
    this.miniGroup.add(this.cradleRing);
  }

  _buildAmbientParticles() {
    const count = 36;
    const positions = new Float32Array(count * 3);
    this.moteSeeds = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * (this.width + 0.14);
      const y = (Math.random() - 0.5) * (this.height + 0.12);
      const z = this._curveZ(x) + (Math.random() - 0.3) * 0.05;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      this.moteSeeds.push({ x, y, z, phase: Math.random() * Math.PI * 2, speed: 0.4 + Math.random() * 0.7 });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.moteMat = new THREE.PointsMaterial({
      color: 0xffe4b3,
      size: 0.006,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.motePoints = new THREE.Points(geo, this.moteMat);
    this.motePoints.renderOrder = 27;
    this.group.add(this.motePoints);
  }

  _buildButtons() {
    // 6 bottom spatial buttons + prominent top-right ✕ CLOSE button mapped 1:1 from 1880×1200 canvas pixels
    const pixelDefs = [
      { id: 'close_top', label: '✕ CLOSE', px: 1554, py: 36, pw: 274, ph: 82 },
      { id: 'tab_overview', label: 'OVERVIEW', px: 52, py: 1082, pw: 282, ph: 84 },
      { id: 'tab_science', label: 'SCIENCE', px: 352, py: 1082, pw: 282, ph: 84 },
      { id: 'size_down', label: 'SIZE −', px: 652, py: 1082, pw: 256, ph: 84 },
      { id: 'size_up', label: 'SIZE +', px: 926, py: 1082, pw: 256, ph: 84 },
      { id: 'next_photo', label: 'PHOTO', px: 1200, py: 1082, pw: 292, ph: 84 },
      { id: 'close', label: 'RETURN', px: 1510, py: 1082, pw: 318, ph: 84 },
    ];

    this.buttons = [];
    for (const d of pixelDefs) {
      const x = ((d.px + d.pw / 2) / this.canvas.width - 0.5) * this.width;
      const y = (0.5 - (d.py + d.ph / 2) / this.canvas.height) * this.height;
      const w = (d.pw / this.canvas.width) * this.width;
      const h = (d.ph / this.canvas.height) * this.height;

      const isClose = d.id === 'close' || d.id === 'close_top';
      const mat = new THREE.MeshBasicMaterial({
        color: isClose
          ? 0xf28b74
          : d.id === 'size_up' || d.id === 'size_down'
          ? 0xffd28a
          : 0x8cc9ff,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      // Generous raycast padding (+1.4cm) so far-away hand & controller pointing feels effortless
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.014, h + 0.018), mat);
      const bz = this._curveZ(x) + 0.014;
      mesh.position.set(x, y, bz);
      mesh.rotation.y = -Math.asin(THREE.MathUtils.clamp(x / this.curveRadius, -0.5, 0.5));
      mesh.renderOrder = 29;
      mesh.userData = { kind: 'panelButton', buttonId: d.id };
      this.group.add(mesh);

      this.buttons.push({
        ...d,
        x,
        y,
        w,
        h,
        baseZ: bz,
        mesh,
        mat,
        hover: 0,
        press: 0,
      });
    }
  }

  _buildTether() {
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
  }

  getInteractiveMeshes() {
    if (!this.isOpen) return [];
    return this.buttons.map((b) => b.mesh);
  }

  /**
   * Returns both clickable buttons and the curved glass surface so hand pointer rays
   * stop visibly on the panel and highlight buttons from any distance.
   */
  getRaycastTargets() {
    if (!this.isOpen) return [];
    return [...this.buttons.map((b) => b.mesh), this.panelMesh];
  }

  /**
   * Opens or switches the immersive 3D NASA Observatory Window.
   * When customAnchorWorldPos is passed (from throwing a planet away), the window
   * unfurls smoothly with a portal burst anchored near the throw trajectory.
   */
  showForBody(record, toggleIfSame = false, customAnchorWorldPos = null) {
    if (!record) return false;
    if (toggleIfSame && !customAnchorWorldPos && this.isOpen && this.activeRecord === record) {
      this.hide();
      return false;
    }

    this.activeRecord = record;
    this.photoIndex = 0;
    this.activeTab = 'overview';
    this.openedByThrow = !!customAnchorWorldPos;
    this.pinnedWorldAnchor = customAnchorWorldPos ? customAnchorWorldPos.clone() : null;
    this.isOpen = true;
    this.openBurst = 1.0;
    this.group.visible = true;

    const accent = new THREE.Color(record.data.accentHex || '#8cc9ff');
    this.frameMat.color.copy(accent);
    this.tetherMat.color.copy(accent);
    this.backGlowMat.color.copy(accent);
    this.cradleMat.color.copy(accent);
    this.portalMat.color.copy(accent).lerp(new THREE.Color('#ffe6b8'), 0.45);

    this._updateMiniPlanetAppearance(record.data);
    this._loadCurrentPhotoAndRedraw();
    return true;
  }

  _updateMiniPlanetAppearance(data) {
    this.miniTiltGroup.rotation.z = THREE.MathUtils.degToRad(data.axialTiltDeg || 0);
    this.miniRing.visible = !!(data.ringInner && data.ringOuter);
    if (data.ringColor) {
      this.miniRingMat.color.set(data.ringColor);
    } else {
      this.miniRingMat.color.set('#ebd4a2');
    }

    if (data.texture && this.textureLoader) {
      if (this.miniTextures.has(data.texture)) {
        this.miniMat.map = this.miniTextures.get(data.texture);
        this.miniMat.needsUpdate = true;
      } else {
        const tex = this.textureLoader.load(data.texture);
        tex.colorSpace = THREE.SRGBColorSpace;
        this.miniTextures.set(data.texture, tex);
        this.miniMat.map = tex;
        this.miniMat.needsUpdate = true;
      }
    }
  }

  cyclePhoto() {
    if (!this.activeRecord) return;
    const photos = this.activeRecord.data.photos || [];
    if (photos.length <= 1) return;
    this.photoIndex = (this.photoIndex + 1) % photos.length;
    this._loadCurrentPhotoAndRedraw();
  }

  setTab(tab) {
    if (this.activeTab === tab) return;
    this.activeTab = tab;
    this._loadCurrentPhotoAndRedraw();
  }

  setPausedContext(isPaused) {
    if (this.isPausedContext === !!isPaused) return;
    this.isPausedContext = !!isPaused;
    if (this.isOpen && this.activeRecord) {
      this._loadCurrentPhotoAndRedraw();
    }
  }

  refreshDisplay() {
    if (this.isOpen && this.activeRecord) {
      this._loadCurrentPhotoAndRedraw();
    }
  }

  hide() {
    this.isOpen = false;
    this.pinnedWorldAnchor = null;
  }

  triggerButton(buttonId) {
    const btn = this.buttons.find((b) => b.id === buttonId);
    if (btn) btn.press = 1.0;

    if (buttonId === 'tab_overview') {
      this.setTab('overview');
    } else if (buttonId === 'tab_science') {
      this.setTab('science');
    } else if (buttonId === 'size_up') {
      this.callbacks.onPlanetSizeDelta?.(this.activeRecord?.id, 0.25);
      this._loadCurrentPhotoAndRedraw();
    } else if (buttonId === 'size_down') {
      this.callbacks.onPlanetSizeDelta?.(this.activeRecord?.id, -0.25);
      this._loadCurrentPhotoAndRedraw();
    } else if (buttonId === 'next_photo') {
      this.cyclePhoto();
      this.callbacks.onPhotoCycle?.();
    } else if (buttonId === 'close' || buttonId === 'close_top') {
      const closedId = this.activeRecord?.id || null;
      this.hide();
      this.callbacks.onClose?.(closedId);
    }
  }

  checkFingertipPoke(tipWorldPos) {
    if (!this.isOpen || this.fade < 0.4) return null;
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

  setButtonHover(buttonId) {
    for (const btn of this.buttons) {
      if (btn.id === buttonId) btn.hover = 1.0;
    }
  }

  _loadCurrentPhotoAndRedraw() {
    const data = this.activeRecord?.data;
    if (!data) return;

    const photo = (data.photos && data.photos[this.photoIndex]) || null;
    const cached = photo?.file ? this.loadedImages.get(photo.file) : null;
    this._redrawCanvas(cached || null, photo);

    if (!photo || !photo.file || cached) return;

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
      // Zero-network fallback to already-loaded NASA planet surface image in memory
      const texImg = this.activeRecord?.planetMat?.map?.image || this.activeRecord?.sunMat?.uniforms?.uMap?.value?.image;
      if (texImg) {
        this.loadedImages.set(photo.file, texImg);
        if (this.activeRecord?.data === data) {
          this._redrawCanvas(texImg, photo);
        }
      }
    };
    img.src = photo.file;
  }

  _redrawCanvas(img, photo) {
    const ctx = this.ctx;
    const W = this.canvas.width;   // 1880
    const H = this.canvas.height;  // 1200
    const data = this.activeRecord.data;
    const accent = data.accentHex || '#8cd2ff';
    const science = SCIENCE_PROFILES[data.id] || SCIENCE_PROFILES.earth;

    ctx.clearRect(0, 0, W, H);

    // 1. Nearly opaque high-contrast obsidian slate so Quest 3 room light NEVER washes out text
    this._roundRect(ctx, 14, 14, W - 28, H - 28, 36);
    ctx.fillStyle = 'rgba(5, 8, 16, 0.985)';
    ctx.fill();

    // Subtle radial warmth top-left behind title
    const bloom = ctx.createRadialGradient(340, 110, 20, 340, 110, 520);
    bloom.addColorStop(0, this._hexAlpha(accent, 0.16));
    bloom.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = bloom;
    this._roundRect(ctx, 14, 14, W - 28, H - 28, 36);
    ctx.fill();

    // Crisp outer glass border
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = 'rgba(220, 238, 255, 0.34)';
    this._roundRect(ctx, 14, 14, W - 28, H - 28, 36);
    ctx.stroke();

    // 2. HEADER AREA (Big, effortless to read from 2+ meters away!)
    ctx.fillStyle = accent;
    this._roundRect(ctx, 52, 46, 54, 8, 4);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffd98e';
    const pScale = this.activeRecord?.targetPlanetScale || 1.0;
    const scaleTag = Math.abs(pScale - 1.0) > 0.02 ? `  ·  SIZE ${pScale.toFixed(2)}×` : '';
    ctx.fillText(`NASA ARCHIVE  ·  ${(data.nasaMission || 'DEEP SPACE').toUpperCase()}${scaleTag}`, 124, 59);

    // Huge bold planet name
    ctx.font = '700 84px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(data.name, 52, 148);

    // Clear high-contrast subtitle
    ctx.font = '500 32px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#dcebff';
    ctx.fillText(data.subtitle, 52, 196);

    // Axial Tilt Dial cleanly left of top-right ✕ CLOSE button
    this._drawAxialTiltDial(ctx, W - 432, 108, 46, data.axialTiltDeg || 0, accent);

    // Crisp header divider
    ctx.strokeStyle = 'rgba(220, 238, 255, 0.20)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(52, 224);
    ctx.lineTo(W - 52, 224);
    ctx.stroke();

    // 3. LEFT COLUMN: Authentic NASA Space Photography Viewport (610 × 796)
    const imgX = 52;
    const imgY = 250;
    const imgW = 610;
    const imgH = 796;

    ctx.save();
    this._roundRect(ctx, imgX, imgY, imgW, imgH, 24);
    ctx.clip();

    ctx.fillStyle = '#050810';
    ctx.fillRect(imgX, imgY, imgW, imgH);

    if (img) {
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
      ctx.fillStyle = '#d4e6fc';
      ctx.font = '600 26px "JetBrains Mono", monospace';
      ctx.fillText('LOADING NASA PHOTO…', imgX + 120, imgY + imgH / 2);
    }

    // Strong dark gradient scrim for crisp photo caption legibility
    const scrim = ctx.createLinearGradient(0, imgY + imgH - 210, 0, imgY + imgH);
    scrim.addColorStop(0, 'rgba(5, 8, 16, 0.0)');
    scrim.addColorStop(0.38, 'rgba(5, 8, 16, 0.80)');
    scrim.addColorStop(1, 'rgba(5, 8, 16, 0.98)');
    ctx.fillStyle = scrim;
    ctx.fillRect(imgX, imgY + imgH - 210, imgW, 210);

    // Photo gallery indicator dots
    const totalPhotos = data.photos?.length || 1;
    for (let i = 0; i < totalPhotos; i++) {
      ctx.beginPath();
      ctx.arc(imgX + imgW - 32 - (totalPhotos - 1 - i) * 24, imgY + 32, i === this.photoIndex ? 7.5 : 5, 0, Math.PI * 2);
      ctx.fillStyle = i === this.photoIndex ? accent : 'rgba(255, 255, 255, 0.36)';
      ctx.fill();
    }

    if (photo) {
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffd98e';
      ctx.fillText(`NASA  ·  ${photo.nasaId}`, imgX + 24, imgY + imgH - 108);

      ctx.font = '700 28px "Space Grotesk", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      const clipped = photo.title.length > 34 ? photo.title.slice(0, 32) + '…' : photo.title;
      ctx.fillText(clipped, imgX + 24, imgY + imgH - 64);

      ctx.font = '500 20px "JetBrains Mono", monospace';
      ctx.fillStyle = '#d6e6fa';
      ctx.fillText(
        `${(photo.credit || 'NASA / JPL').slice(0, 32)}${photo.date ? '  ·  ' + photo.date.slice(0, 4) : ''}`,
        imgX + 24,
        imgY + imgH - 26
      );
    }
    ctx.restore();

    this._roundRect(ctx, imgX, imgY, imgW, imgH, 24);
    ctx.strokeStyle = this._hexAlpha(accent, 0.48);
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // 4. RIGHT COLUMN: Large, Ultra-Readable Tabbed Content
    const rightX = 698;
    const rightW = W - rightX - 52; // 1130

    if (this.activeTab === 'overview') {
      this._drawOverviewTab(ctx, rightX, 250, rightW, data, science, accent);
    } else {
      this._drawScienceTab(ctx, rightX, 250, rightW, data, science, accent);
    }

    // 5. HIGH-CONTRAST 3D ACTION BUTTONS (exact 1:1 with button hit planes)
    for (const btn of this.buttons) {
      const isActiveTab =
        (btn.id === 'tab_overview' && this.activeTab === 'overview') ||
        (btn.id === 'tab_science' && this.activeTab === 'science');
      const isCloseBtn = btn.id === 'close' || btn.id === 'close_top';
      const isSizeBtn = btn.id === 'size_up' || btn.id === 'size_down';

      this._roundRect(ctx, btn.px, btn.py, btn.pw, btn.ph, 20);
      if (isCloseBtn) {
        ctx.fillStyle = btn.id === 'close_top' ? 'rgba(242, 108, 86, 0.34)' : 'rgba(242, 120, 96, 0.24)';
        ctx.strokeStyle = 'rgba(255, 165, 146, 0.92)';
      } else if (isActiveTab) {
        ctx.fillStyle = this._hexAlpha(accent, 0.34);
        ctx.strokeStyle = '#ffffff';
      } else if (isSizeBtn) {
        ctx.fillStyle = this.isPausedContext
          ? 'rgba(244, 184, 96, 0.28)'
          : 'rgba(255, 255, 255, 0.05)';
        ctx.strokeStyle = this.isPausedContext
          ? 'rgba(255, 220, 152, 0.92)'
          : 'rgba(195, 215, 240, 0.26)';
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
        ctx.strokeStyle = 'rgba(200, 224, 255, 0.52)';
      }
      ctx.fill();
      ctx.lineWidth = 2.8;
      ctx.stroke();

      ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillStyle =
        isSizeBtn && !this.isPausedContext ? 'rgba(190, 210, 236, 0.45)' : '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(btn.label, btn.px + btn.pw / 2, btn.py + btn.ph / 2 + 1);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }

    this.texture.needsUpdate = true;
  }

  _drawAxialTiltDial(ctx, cx, cy, r, tiltDeg, accent) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(215, 234, 255, 0.32)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.30)';
    ctx.beginPath();
    ctx.moveTo(cx, cy - r + 7);
    ctx.lineTo(cx, cy + r - 7);
    ctx.stroke();
    ctx.setLineDash([]);

    const rad = (tiltDeg * Math.PI) / 180;
    const dx = Math.sin(rad) * (r - 7);
    const dy = -Math.cos(rad) * (r - 7);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - dx, cy - dy);
    ctx.lineTo(cx + dx, cy + dy);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx + dx, cy + dy, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#ffe5b0';
    ctx.fill();

    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillStyle = '#e4f0ff';
    ctx.textAlign = 'center';
    ctx.fillText(`TILT ${tiltDeg.toFixed(1)}°`, cx, cy + r + 26);
    ctx.textAlign = 'left';
    ctx.restore();
  }

  _drawOverviewTab(ctx, x, y, w, data, science, accent) {
    // 1. Visual Scale Comparison Bar vs Earth
    this._roundRect(ctx, x, y, w, 96, 20);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.065)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = '#a6d4ff';
    ctx.fillText('SIZE VS EARTH', x + 26, y + 36);

    const ratioTxt =
      data.id === 'earth'
        ? '1.00× EARTH'
        : `${science.earthDiameters}× EARTH DIAMETER`;
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffe4a3';
    ctx.textAlign = 'right';
    ctx.fillText(ratioTxt, x + w - 26, y + 36);
    ctx.textAlign = 'left';

    const barX = x + 26;
    const barY = y + 58;
    const barW = w - 52;
    const barH = 16;
    this._roundRect(ctx, barX, barY, barW, barH, 8);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fill();

    const logFill = THREE.MathUtils.clamp(
      (Math.log10(Math.max(0.25, science.earthDiameters)) + 0.65) / 2.75,
      0.08,
      1.0
    );
    this._roundRect(ctx, barX, barY, barW * logFill, barH, 8);
    const barGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    barGrad.addColorStop(0, this._hexAlpha(accent, 0.85));
    barGrad.addColorStop(1, '#ffe5b0');
    ctx.fillStyle = barGrad;
    ctx.fill();

    // 2. 6-Cell High-Contrast Telemetry Grid (BIG 36px Bold White values!)
    const stats = [
      ['DIAMETER', data.stats.diameter],
      ['SUN DISTANCE', data.stats.distance],
      ['DAY LENGTH', data.stats.dayLength],
      ['ORBITAL YEAR', data.stats.yearLength],
      ['TEMPERATURE', data.stats.temperature],
      ['MOONS', data.stats.moons],
    ];

    const colW = (w - 22) / 2;
    const rowH = 122;
    const gridTop = y + 118;

    stats.forEach(([label, val], idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = x + col * (colW + 22);
      const by = gridTop + row * (rowH + 18);

      this._roundRect(ctx, bx, by, colW, rowH, 20);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.065)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = accent;
      this._roundRect(ctx, bx + 16, by + 22, 6, rowH - 44, 3);
      ctx.fill();

      ctx.font = '700 21px "JetBrains Mono", monospace';
      ctx.fillStyle = '#a6d4ff';
      ctx.fillText(label, bx + 36, by + 44);

      ctx.font = '700 36px "Space Grotesk", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(val, bx + 36, by + 94);
    });

    // 3. Large Readable Observatory Brief
    const briefY = gridTop + 3 * (rowH + 18) + 22;
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffd98e';
    ctx.fillText('OBSERVATORY BRIEF', x, briefY);

    ctx.font = '500 30px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    this._wrapText(ctx, data.fact, x, briefY + 46, w, 43);
  }

  _drawScienceTab(ctx, x, y, w, data, science, accent) {
    // 1. Atmospheric & Bulk Composition Segmented Bar
    this._roundRect(ctx, x, y, w, 212, 22);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.065)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffd98e';
    ctx.fillText('COMPOSITION & ATMOSPHERE', x + 28, y + 42);

    ctx.font = '600 28px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(data.stats.atmosphere, x + 28, y + 86);

    const segX = x + 28;
    const segY = y + 112;
    const segW = w - 56;
    const segH = 24;
    let curX = segX;
    for (const part of science.composition) {
      const pw = Math.max(16, (part.pct / 100) * segW);
      this._roundRect(ctx, curX, segY, Math.min(pw - 4, segX + segW - curX), segH, 8);
      ctx.fillStyle = part.color;
      ctx.fill();
      curX += pw;
    }

    let legX = segX;
    ctx.font = '700 21px "JetBrains Mono", monospace';
    for (const part of science.composition) {
      ctx.beginPath();
      ctx.arc(legX + 8, segY + 52, 7, 0, Math.PI * 2);
      ctx.fillStyle = part.color;
      ctx.fill();
      ctx.fillStyle = '#f2f7ff';
      const txt = `${part.label} ${part.pct}%`;
      ctx.fillText(txt, legX + 24, segY + 59);
      legX += ctx.measureText(txt).width + 44;
    }

    // 2. Physical Gravity & Escape Velocity cards
    const pY = y + 238;
    const colW = (w - 22) / 2;
    const phys = [
      ['SURFACE GRAVITY', science.gravity],
      ['ESCAPE VELOCITY', science.escapeVel],
      ['AXIAL OBLIQUITY', data.stats.axialTilt],
      ['MEAN TEMPERATURE', data.stats.temperature],
    ];
    phys.forEach(([label, val], idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = x + col * (colW + 22);
      const by = pY + row * 140;
      this._roundRect(ctx, bx, by, colW, 122, 20);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.065)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = '700 21px "JetBrains Mono", monospace';
      ctx.fillStyle = '#a6d4ff';
      ctx.fillText(label, bx + 26, by + 44);

      ctx.font = '700 34px "Space Grotesk", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(val, bx + 26, by + 94);
    });

    // 3. NASA Exploration Milestone
    const mY = pY + 306;
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = '#ffd98e';
    ctx.fillText('NASA EXPLORATION MILESTONE', x, mY);

    ctx.font = '500 30px "Space Grotesk", system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    this._wrapText(ctx, science.milestone, x, mY + 46, w, 43);
  }

  _hexAlpha(hex, alpha) {
    const c = new THREE.Color(hex);
    return `rgba(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)}, ${alpha})`;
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

  update(dt, elapsed, camera, solarSystem, masterFade = 1.0) {
    const targetFade = this.isOpen ? masterFade : 0;
    const speed = this.isOpen ? 5.2 : 6.4;
    this.fade = THREE.MathUtils.lerp(this.fade, targetFade, Math.min(1, dt * speed));
    this.openBurst = Math.max(0, this.openBurst - dt * 1.45);

    // Hide redundant top-right mini orb since the real full 3D planet floats unoccluded on the left!
    this.miniGroup.visible = false;

    const visible = this.fade > 0.01 && this.activeRecord;
    this.group.visible = visible;
    this.tetherLine.visible = visible;
    if (!visible) {
      this.initializedPos = false;
      return;
    }

    camera.getWorldPosition(this._tmpCamPos);
    this.activeRecord.mesh.getWorldPosition(this._tmpPlanetPos);

    // Compute dynamic, responsive side-by-side placement EVERY FRAME:
    //  - Thrown planet stays 100% completely visible on the LEFT-HAND SIDE
    //  - Big, readable Curved Info Panel adapts dynamically on the RIGHT-HAND SIDE with zero overlap!
    const anchorPos = this._tmpPlanetPos;
    this._tmpDir.subVectors(anchorPos, this._tmpCamPos);
    const planetDist = Math.max(0.75, this._tmpDir.length());
    this._tmpDir.divideScalar(planetDist);

    const viewRight = new THREE.Vector3().crossVectors(this._tmpDir, this._tmpUp);
    if (viewRight.lengthSq() < 0.0001) viewRight.set(1, 0, 0);
    else viewRight.normalize();

    // Generous distance-compensated panel scaling so text stays HUGE & crystal-clear even when thrown far!
    const distScale = THREE.MathUtils.clamp(planetDist * 0.56, 0.96, 1.56);
    const panelHalfWidthWorld = this.width * 0.5 * distScale;

    // True live visual radius of THIS specific planet (rings, moons, axis, zoom, pause scale!)
    const planetVisualR = solarSystem
      ? solarSystem.getPlanetVisualRadiusWorld(this.activeRecord)
      : this.activeRecord.data.radius * 1.6;

    // Clean dynamic breathing gap so the rightmost edge of planet/rings NEVER touches the panel's left edge
    const gap = Math.max(0.10, planetVisualR * 0.28);
    const lateralOffset = planetVisualR + gap + panelHalfWidthWorld;

    this.targetPos
      .copy(anchorPos)
      .addScaledVector(viewRight, lateralOffset);
    this.targetPos.y = THREE.MathUtils.clamp(anchorPos.y, 1.32, 2.25);

    if (!this.initializedPos) {
      this.group.position.copy(this.targetPos);
      this.initializedPos = true;
    } else {
      this.group.position.lerp(this.targetPos, Math.min(1, dt * 6.5));
    }

    // Subtle zero-gravity float & smooth facing toward user
    this.group.position.y += Math.sin(elapsed * 1.35) * 0.0004;
    this.group.lookAt(this._tmpCamPos);

    // Smooth holographic unfurl animation on open
    const sx = (0.8 + 0.2 * this.fade) * distScale;
    const sy = (0.88 + 0.12 * this.fade) * distScale;
    this.group.scale.set(sx, sy, distScale);

    // Apply opacities across stereo layers
    this.panelMat.opacity = this.fade;
    this.backGlowMat.opacity = this.fade * 0.12;
    this.frameMat.opacity = this.fade * 0.76;
    this.bracketMat.opacity = this.fade * 0.88;
    this.tetherMat.opacity = this.fade * 0.56;
    this.moteMat.opacity = this.fade * 0.62;

    // Keep portal ring hidden so nothing visually clutters behind the readable panel
    this.portalRing.visible = false;

    // Gentle drift on ambient stardust motes around window frame
    const mPos = this.motePoints.geometry.attributes.position;
    for (let i = 0; i < this.moteSeeds.length; i++) {
      const s = this.moteSeeds[i];
      mPos.setXYZ(
        i,
        s.x + Math.sin(elapsed * s.speed + s.phase) * 0.012,
        s.y + Math.cos(elapsed * s.speed * 0.8 + s.phase) * 0.012,
        s.z
      );
    }
    mPos.needsUpdate = true;

    // Horizontal luminous connector tether from LEFT edge of panel to RIGHT edge of the stuck planet!
    const cardLeftWorld = new THREE.Vector3(-this.width / 2, 0, this._curveZ(-this.width / 2));
    this.group.localToWorld(cardLeftWorld);
    const planetRightEdge = anchorPos.clone().addScaledVector(viewRight, planetVisualR * 0.96);

    const posAttr = this.tetherLine.geometry.attributes.position;
    posAttr.setXYZ(0, cardLeftWorld.x, cardLeftWorld.y, cardLeftWorld.z);
    posAttr.setXYZ(1, planetRightEdge.x, planetRightEdge.y, planetRightEdge.z);
    posAttr.needsUpdate = true;

    // Animate 3D raycast / poke button hover glow & physical press-depth
    for (const btn of this.buttons) {
      btn.hover = THREE.MathUtils.lerp(btn.hover, 0, Math.min(1, dt * 8));
      btn.press = THREE.MathUtils.lerp(btn.press, 0, Math.min(1, dt * 10));
      btn.mat.opacity = (btn.hover * 0.45 + btn.press * 0.55) * this.fade;
      btn.mesh.position.z = btn.baseZ - btn.press * 0.008;
    }
  }
}
