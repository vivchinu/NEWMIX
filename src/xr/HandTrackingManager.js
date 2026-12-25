import * as THREE from 'three';

const BONE_PAIRS = [
  ['wrist', 'thumb-metacarpal'],
  ['thumb-metacarpal', 'thumb-proximal'],
  ['thumb-proximal', 'thumb-distal'],
  ['thumb-distal', 'thumb-tip'],
  ['wrist', 'index-finger-metacarpal'],
  ['index-finger-metacarpal', 'index-finger-proximal'],
  ['index-finger-proximal', 'index-finger-intermediate'],
  ['index-finger-intermediate', 'index-finger-distal'],
  ['index-finger-distal', 'index-finger-tip'],
  ['wrist', 'middle-finger-metacarpal'],
  ['middle-finger-metacarpal', 'middle-finger-proximal'],
  ['middle-finger-proximal', 'middle-finger-intermediate'],
  ['middle-finger-intermediate', 'middle-finger-distal'],
  ['middle-finger-distal', 'middle-finger-tip'],
  ['wrist', 'ring-finger-metacarpal'],
  ['ring-finger-metacarpal', 'ring-finger-proximal'],
  ['ring-finger-proximal', 'ring-finger-intermediate'],
  ['ring-finger-intermediate', 'ring-finger-distal'],
  ['ring-finger-distal', 'ring-finger-tip'],
  ['wrist', 'pinky-finger-metacarpal'],
  ['pinky-finger-metacarpal', 'pinky-finger-proximal'],
  ['pinky-finger-proximal', 'pinky-finger-intermediate'],
  ['pinky-finger-intermediate', 'pinky-finger-distal'],
  ['pinky-finger-distal', 'pinky-finger-tip'],
];

const ALL_JOINTS = [
  'wrist',
  'thumb-metacarpal', 'thumb-proximal', 'thumb-distal', 'thumb-tip',
  'index-finger-metacarpal', 'index-finger-proximal', 'index-finger-intermediate', 'index-finger-distal', 'index-finger-tip',
  'middle-finger-metacarpal', 'middle-finger-proximal', 'middle-finger-intermediate', 'middle-finger-distal', 'middle-finger-tip',
  'ring-finger-metacarpal', 'ring-finger-proximal', 'ring-finger-intermediate', 'ring-finger-distal', 'ring-finger-tip',
  'pinky-finger-metacarpal', 'pinky-finger-proximal', 'pinky-finger-intermediate', 'pinky-finger-distal', 'pinky-finger-tip',
];

const HAND_THROW_SPEED_THRESHOLD = 0.36;
const CONTROLLER_THROW_SPEED_THRESHOLD = 0.36;

/**
 * HandTrackingManager — Meta Quest 3 WebXR Hand Tracking + Full Touch Plus Controller Parity.
 *
 * Bare Hands & Controllers mirror each other 1-to-1:
 *  1. ZOOM IN / OUT:
 *     - Hands: Two-hand middle-finger pinch (both hands) & spread apart / together
 *     - Controllers: Hold BOTH side grip buttons (squeeze) & spread apart / together (or thumbstick Y)
 *  2. GRAB PLANET & THROW FAR:
 *     - Hands: Thumb + index pinch on planet or polar axis -> throw away
 *     - Controllers: Hold SIDE GRIP button (close-range OR aimed ray) -> throw away
 *     - Thrown planet flies smoothly forward, sticks on LEFT, and opens readable NASA UI on RIGHT!
 *  3. FAR-DISTANCE UI RAYCASTING (up to 8m):
 *     - Hands: Point + thumb/index pinch (or close fingertip poke)
 *     - Controllers: Aim laser + press FRONT TRIGGER (or close tip poke)
 *  4. POKE / SELECT PLANET ONLY:
 *     - Hands: Index fingertip poke -> ripple & select ONLY (never opens Info UI)
 *     - Controllers: Aim + FRONT TRIGGER -> ripple & select ONLY (never opens Info UI)
 *  5. MOVE & LOCK SOLAR SYSTEM:
 *     - Hands: Fist or open-space pinch when UNLOCKED
 *     - Controllers: Hold SIDE GRIP button in open space when UNLOCKED (auto-locks on release while playing)
 */
export class HandTrackingManager {
  constructor(renderer, scene, camera, solarSystem, hologramPanel, spatialDock, audio, callbacks = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.solarSystem = solarSystem;
    this.hologramPanel = hologramPanel;
    this.spatialDock = spatialDock;
    this.spatialTutorial = null;
    this.audio = audio;
    this.callbacks = callbacks;

    this.hands = [];
    this.controllers = [];
    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 8.0; // Comfortable far-distance raycasting across any room!
    this.tempMatrix = new THREE.Matrix4();

    // Two-hand middle-pinch zoom (hands)
    this.twoHandZoom = {
      active: false,
      initialDist: 0.25,
      initialScale: 1.0,
    };

    // Two-controller side-grip zoom (mirrors two-hand middle-pinch zoom 1-to-1!)
    this.twoControllerZoom = {
      active: false,
      initialDist: 0.25,
      initialScale: 1.0,
    };

    // Two-hand solar system translation (no rotation)
    this.twoHandSystemGrab = {
      active: false,
      prevMid: new THREE.Vector3(),
    };

    // Wearable 3D Wrist Button & Quest Controller A/B/X/Y Menu toggle state (no palm gesture!)
    this.wristAnchorHandIndex = -1;
    this.prevMenuBtnPressed = [false, false];

    this.lastLockHintAt = 0;
    this._buildZoomVisuals();

    for (let i = 0; i < 2; i++) {
      this._initController(i);
      this._initHand(i);
    }

    this._vA = new THREE.Vector3();
    this._vB = new THREE.Vector3();
    this._vC = new THREE.Vector3();
    this._vD = new THREE.Vector3();
    this._vE = new THREE.Vector3();
    this._rayOrigin = new THREE.Vector3();
    this._rayDir = new THREE.Vector3();
    this._camPos = new THREE.Vector3();
    this._camFwd = new THREE.Vector3();
  }

  _buildZoomVisuals() {
    const beamGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    this.zoomBeamMat = new THREE.LineBasicMaterial({
      color: 0xffd28a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.zoomBeam = new THREE.Line(beamGeo, this.zoomBeamMat);
    this.zoomBeam.frustumCulled = false;
    this.zoomBeam.visible = false;
    this.scene.add(this.zoomBeam);

    this.scaleCanvas = document.createElement('canvas');
    this.scaleCanvas.width = 256;
    this.scaleCanvas.height = 96;
    this.scaleCtx = this.scaleCanvas.getContext('2d');
    this.scaleTex = new THREE.CanvasTexture(this.scaleCanvas);
    this.scaleTex.colorSpace = THREE.SRGBColorSpace;
    this.scaleSpriteMat = new THREE.SpriteMaterial({
      map: this.scaleTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    this.scaleSprite = new THREE.Sprite(this.scaleSpriteMat);
    this.scaleSprite.scale.set(0.15, 0.056, 1);
    this.scaleSprite.visible = false;
    this.scene.add(this.scaleSprite);
    this.lastRenderedScaleText = '';
  }

  _updateScaleBadge(scale, worldPos, show) {
    this.scaleSprite.visible = show;
    if (!show) return;
    this.scaleSprite.position.copy(worldPos);
    this.scaleSprite.position.y += 0.06;
    this.scaleSpriteMat.opacity = 0.94;

    const text = `ZOOM ${scale.toFixed(2)}×`;
    if (text !== this.lastRenderedScaleText) {
      this.lastRenderedScaleText = text;
      const ctx = this.scaleCtx;
      ctx.clearRect(0, 0, 256, 96);
      ctx.fillStyle = 'rgba(8, 14, 26, 0.88)';
      ctx.strokeStyle = 'rgba(255, 212, 138, 0.88)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(8, 12, 240, 72, 20);
      ctx.fill();
      ctx.stroke();

      ctx.font = '700 32px "JetBrains Mono", monospace';
      ctx.fillStyle = '#ffe5b4';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 128, 49);
      this.scaleTex.needsUpdate = true;
    }
  }

  _initHand(index) {
    const xrHand = this.renderer.xr.getHand(index);
    this.scene.add(xrHand);

    const visGroup = new THREE.Group();
    visGroup.visible = false;
    this.scene.add(visGroup);

    // Index fingertip halo
    const indexTipRing = new THREE.Mesh(
      new THREE.RingGeometry(0.006, 0.0115, 24),
      new THREE.MeshBasicMaterial({
        color: 0x8cd2ff,
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    visGroup.add(indexTipRing);

    // Middle-pinch glowing ring
    const middlePinchRing = new THREE.Mesh(
      new THREE.RingGeometry(0.010, 0.0155, 28),
      new THREE.MeshBasicMaterial({
        color: 0xffd28a,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    visGroup.add(middlePinchRing);

    const bonePositions = new Float32Array(BONE_PAIRS.length * 2 * 3);
    const boneGeo = new THREE.BufferGeometry();
    boneGeo.setAttribute('position', new THREE.BufferAttribute(bonePositions, 3));
    const boneMat = new THREE.LineBasicMaterial({
      color: 0x9bd6ff,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const boneLines = new THREE.LineSegments(boneGeo, boneMat);
    boneLines.frustumCulled = false;
    visGroup.add(boneLines);

    const jointGeo = new THREE.SphereGeometry(0.0038, 8, 6);
    const jointMat = new THREE.MeshBasicMaterial({
      color: 0xd8eeff,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const jointInstanced = new THREE.InstancedMesh(jointGeo, jointMat, ALL_JOINTS.length);
    jointInstanced.frustumCulled = false;
    visGroup.add(jointInstanced);

    // FAR-DISTANCE HAND POINTER RAY + GLOWING SURFACE CURSOR RETICLE
    const rayGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(),
      new THREE.Vector3(0, 0, -1),
    ]);
    const handRayMat = new THREE.LineBasicMaterial({
      color: 0x7cc6ff,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const handRayLine = new THREE.Line(rayGeo, handRayMat);
    handRayLine.frustumCulled = false;
    handRayLine.visible = false;
    handRayLine.renderOrder = 35;
    this.scene.add(handRayLine);

    const handCursorGroup = new THREE.Group();
    handCursorGroup.visible = false;
    handCursorGroup.renderOrder = 36;
    const cursorRingMat = new THREE.MeshBasicMaterial({
      color: 0x8cd2ff,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cursorRing = new THREE.Mesh(new THREE.RingGeometry(0.007, 0.013, 28), cursorRingMat);
    cursorRing.renderOrder = 36;
    const cursorCoreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const cursorCore = new THREE.Mesh(new THREE.CircleGeometry(0.0045, 20), cursorCoreMat);
    cursorCore.renderOrder = 37;
    handCursorGroup.add(cursorRing, cursorCore);
    this.scene.add(handCursorGroup);

    const state = {
      index,
      xrHand,
      connected: false,
      handedness: index === 0 ? 'left' : 'right',
      visGroup,
      indexTipRing,
      middlePinchRing,
      boneLines,
      bonePositions,
      jointInstanced,
      jointMat,
      boneMat,
      // Hand Raycast UI pointer visuals & state
      handRayLine,
      handRayMat,
      handCursorGroup,
      cursorRingMat,
      smoothedRayDir: new THREE.Vector3(0, 0, -1),
      hasSmoothedRay: false,
      rayOverUI: false,
      rayHitButton: null, // { kind: 'panelButton'|'dockButton'|'tutorialButton'|'wristButton', buttonId }
      consumedPinchForUI: false,
      lastRayClickTime: -1000,
      // Strict visibility, warmup, anti-freeze & adaptive smoothing state
      inputSource: null,
      tracked: false,
      readyForInteraction: false,
      visibleTime: 0,
      lostTime: 0,
      frozenTime: 0,
      hasSmoothedPose: false,
      hasLastRawPose: false,
      handScale: 1.0,
      rawThumbTip: new THREE.Vector3(),
      rawIndexTip: new THREE.Vector3(),
      rawMiddleTip: new THREE.Vector3(),
      rawWristPos: new THREE.Vector3(),
      prevRawThumbTip: new THREE.Vector3(),
      prevRawIndexTip: new THREE.Vector3(),
      prevRawWristPos: new THREE.Vector3(),
      // Gesture states
      isMiddlePinching: false,
      isIndexPinching: false,
      wasIndexPinching: false,
      isFistGrabbing: false,
      middlePinchStrength: 0,
      indexPinchStrength: 0,
      grabMode: 'none', // 'none' | 'planet' | 'system'
      grabbedPlanetId: null,
      grabOffsetWorld: new THREE.Vector3(),
      prevHandPos: new THREE.Vector3(),
      throwSamples: [],
      lastPokeTime: -1000,
      lastPokedKey: null,
      thumbTip: new THREE.Vector3(),
      indexTip: new THREE.Vector3(),
      middleTip: new THREE.Vector3(),
      wristPos: new THREE.Vector3(),
      indexPinchPoint: new THREE.Vector3(),
      middlePinchPoint: new THREE.Vector3(),
      rawIndexPinchPoint: new THREE.Vector3(),
    };

    xrHand.addEventListener('connected', (e) => {
      const isBareHand = Boolean(e.data && e.data.hand);
      state.inputSource = isBareHand ? e.data : null;
      state.connected = isBareHand;
      if (isBareHand && e.data?.handedness) {
        state.handedness = e.data.handedness;
      }
      if (!isBareHand) {
        this._resetHandHiddenState(state, false);
      } else {
        this.callbacks.onHandStatus?.(true);
      }
    });
    xrHand.addEventListener('disconnected', () => {
      state.inputSource = null;
      state.connected = false;
      state.frozenTime = 0;
      state.hasLastRawPose = false;
      // CRITICAL: Three.js does NOT clear joint.visible on disconnect — clear every joint immediately!
      if (xrHand.joints) {
        for (const k in xrHand.joints) {
          if (xrHand.joints[k]) xrHand.joints[k].visible = false;
        }
      }
      this._resetHandHiddenState(state, false);
    });

    this.hands.push(state);
  }

  _initController(index) {
    const controller = this.renderer.xr.getController(index);
    this.scene.add(controller);

    // Dynamic controller laser beam (shortens cleanly to exact surface hit point up to 8m!)
    const rayGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -2.5),
    ]);
    const rayMat = new THREE.LineBasicMaterial({
      color: 0x8cc9ff,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const rayLine = new THREE.Line(rayGeo, rayMat);
    rayLine.frustumCulled = false;
    rayLine.visible = false;
    rayLine.renderOrder = 35;
    controller.add(rayLine);

    // Subtle controller tip orb (glows warm solar gold while side grip button is held!)
    const gripOrbMat = new THREE.MeshBasicMaterial({
      color: 0x8cc9ff,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const gripOrb = new THREE.Mesh(new THREE.SphereGeometry(0.011, 14, 12), gripOrbMat);
    gripOrb.visible = false;
    gripOrb.renderOrder = 35;
    controller.add(gripOrb);

    // Glowing surface cursor reticle for controller aim (mirrors bare-hand raycast cursor!)
    const cursorGroup = new THREE.Group();
    cursorGroup.visible = false;
    cursorGroup.renderOrder = 36;
    const cursorRingMat = new THREE.MeshBasicMaterial({
      color: 0x8cd2ff,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cursorRing = new THREE.Mesh(new THREE.RingGeometry(0.008, 0.0145, 28), cursorRingMat);
    cursorRing.renderOrder = 36;
    const cursorCore = new THREE.Mesh(
      new THREE.CircleGeometry(0.0048, 20),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    cursorCore.renderOrder = 37;
    cursorGroup.add(cursorRing, cursorCore);
    this.scene.add(cursorGroup);

    const ctrlState = {
      index,
      controller,
      rayLine,
      rayMat,
      gripOrb,
      gripOrbMat,
      cursorGroup,
      cursorRingMat,
      inputSource: null,
      isGamepadController: false,
      tracked: false,
      squeezing: false,
      grabMode: 'none', // 'none' | 'planet' | 'system' | 'lockedWait' | 'zoom'
      grabByRay: false,
      grabRayDist: 1.0,
      grabOffsetWorld: new THREE.Vector3(),
      grabbedPlanetId: null,
      prevPos: new THREE.Vector3(),
      worldPos: new THREE.Vector3(),
      throwSamples: [],
    };

    controller.addEventListener('connected', (e) => {
      ctrlState.inputSource = e.data;
      ctrlState.isGamepadController = Boolean(e.data && !e.data.hand);
      ctrlState.tracked = false;
      rayLine.visible = false;
      gripOrb.visible = false;
      cursorGroup.visible = false;
      if (ctrlState.isGamepadController) {
        this.callbacks.onHandStatus?.(true);
      }
    });

    controller.addEventListener('disconnected', () => {
      ctrlState.inputSource = null;
      ctrlState.isGamepadController = false;
      ctrlState.tracked = false;
      ctrlState.squeezing = false;
      rayLine.visible = false;
      gripOrb.visible = false;
      cursorGroup.visible = false;
      if (ctrlState.grabbedPlanetId) {
        this.solarSystem.releasePlanet(ctrlState.grabbedPlanetId);
        ctrlState.grabbedPlanetId = null;
      }
      ctrlState.grabMode = 'none';
      ctrlState.throwSamples = [];
      this._refreshSystemGrabFlag();
    });

    // Handles BOTH Quest Touch Plus controller front triggers AND Meta Quest native hand pinch selectstart!
    controller.addEventListener('selectstart', () => {
      if (ctrlState.isGamepadController) {
        if (ctrlState.tracked) {
          this._onControllerTrigger(ctrlState);
        }
      } else {
        // Bare-hand Meta native selectstart: ONLY when the hand is genuinely visible & warmed up!
        const h = this.hands[index];
        if (h && h.readyForInteraction && h.rayHitButton) {
          this._fireRayUIButton(h);
        }
      }
    });

    // Quest Touch Plus SIDE GRIP button -> Grab planet/system, Throw planet, or Two-Grip Zoom!
    controller.addEventListener('squeezestart', () => {
      if (!ctrlState.isGamepadController || !ctrlState.tracked) return;
      this._onControllerSqueezeStart(ctrlState);
    });

    controller.addEventListener('squeezeend', () => {
      if (!ctrlState.isGamepadController) return;
      this._onControllerSqueezeEnd(ctrlState);
    });

    this.controllers.push(ctrlState);
  }

  setSpatialTutorial(tutorialPanel) {
    this.spatialTutorial = tutorialPanel;
  }

  _fireRayUIButton(h) {
    const now = performance.now();
    if (!h.readyForInteraction || !h.rayHitButton || now - h.lastRayClickTime < 380) return false;
    h.lastRayClickTime = now;
    h.consumedPinchForUI = true;

    const { kind, buttonId } = h.rayHitButton;
    if (kind === 'wristButton') {
      // Only toggle hand-anchored menu if the wrist hand itself is actually visible right now!
      if (this.wristAnchorHandIndex >= 0 && this.hands[this.wristAnchorHandIndex]?.readyForInteraction) {
        this.spatialDock.toggleXRMenu(this.camera, 'hand');
        this.audio.playButtonClick();
        return true;
      }
      return false;
    }
    if (kind === 'tutorialButton' && this.spatialTutorial) {
      this.spatialTutorial.triggerButton(buttonId);
      this.audio.playButtonClick();
      return true;
    }
    if (kind === 'panelButton') {
      this.hologramPanel.triggerButton(buttonId);
      this.audio.playButtonClick();
      this.callbacks.onPanelButtonUsed?.(buttonId);
      return true;
    }
    if (kind === 'dockButton') {
      this.spatialDock.triggerButton(buttonId);
      this.audio.playButtonClick();
      return true;
    }
    return false;
  }

  /**
   * Resolves a rock-solid, pinch-stabilized far-distance pointer ray for a visibly tracked Quest 3 hand:
   *  - Primary: Meta Quest's live targetRaySpace (ONLY when ctrl.visible & actually near this wrist!)
   *  - Fallback: Smoothed skeleton aim ray (index metacarpal/wrist -> index-finger-tip)
   *  - Pinch-Stabilization: damps ray drift as thumb + index close so distant UI clicks stay dead-center!
   */
  _computeHandPointerRay(h, outOrigin, outDir, dt) {
    let hasRaw = false;
    const rawOrigin = this._vD;
    const rawDir = this._vE;

    const ctrlState = this.controllers[h.index];
    const ctrl = ctrlState?.controller;
    if (ctrl && ctrl.visible && !ctrlState.isGamepadController) {
      ctrl.updateMatrixWorld(true);
      rawOrigin.setFromMatrixPosition(ctrl.matrixWorld);
      if (rawOrigin.lengthSq() > 0.0001 && rawOrigin.distanceTo(h.wristPos) < 0.36) {
        this.tempMatrix.identity().extractRotation(ctrl.matrixWorld);
        rawDir.set(0, 0, -1).applyMatrix4(this.tempMatrix).normalize();
        hasRaw = true;
      }
    }

    if (!hasRaw) {
      const joints = h.xrHand.joints;
      const base = joints?.['index-finger-metacarpal']?.visible
        ? joints['index-finger-metacarpal']
        : joints?.['wrist'];
      if (!base || !base.visible) return false;

      base.getWorldPosition(this._vA);
      rawOrigin.copy(h.indexPinchPoint);
      rawDir.subVectors(h.indexTip, this._vA);
      if (rawDir.lengthSq() < 0.00001) return false;
      rawDir.normalize();
    }

    outOrigin.copy(rawOrigin);

    if (!h.hasSmoothedRay) {
      h.smoothedRayDir.copy(rawDir);
      h.hasSmoothedRay = true;
    } else {
      // Pinch-stabilized smoothing: steady aim freezes gently as fingers close to click!
      const pinchLock =
        h.isIndexPinching || h.indexPinchStrength >= 0.72
          ? 2.2
          : h.indexPinchStrength >= 0.45
          ? 6.0
          : 18.0;
      const alpha = 1 - Math.exp(-pinchLock * Math.max(dt, 0.004));
      h.smoothedRayDir.lerp(rawDir, alpha).normalize();
    }

    outDir.copy(h.smoothedRayDir);
    return true;
  }

  /**
   * Raycasts each visibly tracked hand against the 3D Tutorial Panel, 3D Info Panel, Portrait Card Menu,
   * and the wearable 3D Wrist Button from up to 8m away.
   */
  _processHandRaycasting(dt) {
    const uiTargets = [
      ...(this.spatialTutorial ? this.spatialTutorial.getRaycastTargets() : []),
      ...this.hologramPanel.getRaycastTargets(),
      ...this.spatialDock.getRaycastTargets(),
    ];

    this.camera.getWorldPosition(this._camPos);

    for (const h of this.hands) {
      h.rayOverUI = false;
      h.rayHitButton = null;

      // Never show pointer ray or cursor dots when hand is hidden, warming up, grabbing, or zooming
      if (
        !h.readyForInteraction ||
        !uiTargets.length ||
        h.grabMode !== 'none' ||
        h.isMiddlePinching ||
        this.twoHandZoom.active
      ) {
        h.handRayLine.visible = false;
        h.handCursorGroup.visible = false;
        if (!h.tracked) h.hasSmoothedRay = false;
        continue;
      }

      if (!this._computeHandPointerRay(h, this._rayOrigin, this._rayDir, dt)) {
        h.handRayLine.visible = false;
        h.handCursorGroup.visible = false;
        continue;
      }

      this.raycaster.ray.origin.copy(this._rayOrigin);
      this.raycaster.ray.direction.copy(this._rayDir);

      // Ignore wrist button on its own anchor hand so only the opposite hand targets it
      const hits = this.raycaster
        .intersectObjects(uiTargets, false)
        .filter((hit) => !(hit.object.userData?.kind === 'wristButton' && h.index === this.wristAnchorHandIndex));
      if (!hits.length) {
        h.handRayLine.visible = false;
        h.handCursorGroup.visible = false;
        continue;
      }

      // Prefer a button hit if ray intersects both a button plane and the backing glass at similar depth
      const btnHit = hits.find(
        (hit) =>
          hit.object.userData?.kind === 'wristButton' ||
          hit.object.userData?.kind === 'tutorialButton' ||
          hit.object.userData?.kind === 'panelButton' ||
          hit.object.userData?.kind === 'dockButton'
      );
      const primaryHit = btnHit || hits[0];
      const hitPos = primaryHit.point;

      h.rayOverUI = true;

      // Update laser beam from hand origin straight to surface hit point
      const posAttr = h.handRayLine.geometry.attributes.position;
      posAttr.setXYZ(0, this._rayOrigin.x, this._rayOrigin.y, this._rayOrigin.z);
      posAttr.setXYZ(1, hitPos.x, hitPos.y, hitPos.z);
      posAttr.needsUpdate = true;
      h.handRayLine.visible = true;

      // Position glowing cursor reticle slightly proud of the UI glass toward the viewer
      this._vC.subVectors(this._camPos, hitPos).normalize();
      h.handCursorGroup.position.copy(hitPos).addScaledVector(this._vC, 0.005);
      h.handCursorGroup.lookAt(this._camPos);
      h.handCursorGroup.visible = true;

      if (btnHit) {
        const { kind, buttonId } = btnHit.object.userData;
        h.rayHitButton = { kind, buttonId };
        if (kind === 'wristButton') {
          this.spatialDock.setWristButtonHover();
        } else if (kind === 'tutorialButton' && this.spatialTutorial) {
          this.spatialTutorial.setButtonHover(buttonId);
        } else if (kind === 'panelButton') {
          this.hologramPanel.setButtonHover(buttonId);
        } else if (kind === 'dockButton') {
          this.spatialDock.setButtonHover(buttonId);
        }

        // Turn laser & cursor bright solar gold when hovering a clickable button!
        h.handRayMat.color.setHex(0xffda8e);
        h.cursorRingMat.color.setHex(0xffda8e);
        h.handCursorGroup.scale.setScalar(1.35);

        // Rising edge of thumb+index pinch clicks the button cleanly from ANY distance!
        if (h.isIndexPinching && !h.wasIndexPinching) {
          this._fireRayUIButton(h);
        }
      } else {
        h.handRayMat.color.setHex(0x7cc6ff);
        h.cursorRingMat.color.setHex(0x8cd2ff);
        h.handCursorGroup.scale.setScalar(1.0);
        // If user pinches on the panel glass, consume pinch so it never grabs planets behind the panel
        if (h.isIndexPinching && !h.wasIndexPinching) {
          h.consumedPinchForUI = true;
        }
      }
    }
  }

  _recordThrowSample(samples, worldPos) {
    const now = performance.now();
    samples.push({ t: now, pos: worldPos.clone() });
    while (samples.length > 2 && now - samples[0].t > 180) {
      samples.shift();
    }
  }

  _computeThrowVelocity(samples) {
    if (!samples || samples.length < 2) return new THREE.Vector3();

    const newest = samples[samples.length - 1];
    let bestVel = new THREE.Vector3();
    let bestSpeed = 0;

    const oldest = samples[0];
    const totalDt = (newest.t - oldest.t) / 1000;
    if (totalDt > 0.015) {
      const avgVel = newest.pos.clone().sub(oldest.pos).divideScalar(totalDt);
      if (avgVel.length() > bestSpeed) {
        bestSpeed = avgVel.length();
        bestVel.copy(avgVel);
      }
    }

    for (let i = 1; i < samples.length; i++) {
      const a = samples[i - 1];
      const b = samples[i];
      if (newest.t - b.t > 150) continue;
      const segDt = (b.t - a.t) / 1000;
      if (segDt < 0.008) continue;
      const v = b.pos.clone().sub(a.pos).divideScalar(segDt);
      if (v.length() > bestSpeed) {
        bestSpeed = v.length();
        bestVel.copy(v);
      }
    }

    return bestVel;
  }

  _triggerPlanetThrowStick(bodyId, worldVelocity) {
    const rec = this.solarSystem.getBodyById(bodyId);
    if (!rec) return;
    const landingWorldPos = this.solarSystem.throwPlanet(bodyId, worldVelocity, this.camera);
    this.audio.playThrowReveal(rec.index);
    this.callbacks.onPlanetThrown?.(rec, landingWorldPos);
    this._setStatus(`${rec.data.name.toUpperCase()} PINNED ON LEFT · POINT AT PANEL & CLICK CLOSE`);
  }

  _notifyAreaLocked() {
    const now = performance.now();
    if (now - this.lastLockHintAt < 900) return;
    this.lastLockHintAt = now;
    this.solarSystem.pulseLockedFeedback();
    this._setStatus('SOLAR SYSTEM AREA LOCKED · CLICK UNLOCK TO MOVE');
  }

  _getControllerHits(ctrlState) {
    ctrlState.controller.updateMatrixWorld(true);
    this.tempMatrix.identity().extractRotation(ctrlState.controller.matrixWorld);
    this.raycaster.ray.origin.setFromMatrixPosition(ctrlState.controller.matrixWorld);
    this.raycaster.ray.direction.set(0, 0, -1).applyMatrix4(this.tempMatrix);

    const targets = [
      ...(this.spatialTutorial ? this.spatialTutorial.getRaycastTargets() : []),
      ...this.hologramPanel.getRaycastTargets(),
      ...this.spatialDock.getRaycastTargets(),
      ...this.solarSystem.getInteractiveMeshes(),
    ];
    return this.raycaster.intersectObjects(targets, false);
  }

  _onControllerTrigger(ctrlState) {
    const hits = this._getControllerHits(ctrlState);
    if (!hits.length) return;
    const btnHit = hits.find(
      (h) =>
        h.object.userData?.kind === 'wristButton' ||
        h.object.userData?.kind === 'tutorialButton' ||
        h.object.userData?.kind === 'panelButton' ||
        h.object.userData?.kind === 'dockButton'
    );
    const hitObj = (btnHit || hits[0]).object;
    const { kind, buttonId, bodyId } = hitObj.userData || {};

    if (kind === 'wristButton') {
      if (this.wristAnchorHandIndex >= 0) {
        this.spatialDock.toggleXRMenu(this.camera, 'hand');
        this.audio.playButtonClick();
      }
    } else if (kind === 'tutorialButton' && this.spatialTutorial) {
      this.spatialTutorial.triggerButton(buttonId);
      this.audio.playButtonClick();
    } else if (kind === 'panelButton') {
      this.hologramPanel.triggerButton(buttonId);
      this.audio.playButtonClick();
      this.callbacks.onPanelButtonUsed?.(buttonId);
    } else if (kind === 'dockButton') {
      this.spatialDock.triggerButton(buttonId);
      this.audio.playButtonClick();
    } else if (kind === 'planet' || kind === 'axis') {
      // Trigger on a planet selects & ripples ONLY — does NOT open Info UI (only throwing opens UI!)
      this._triggerPlanetPokeSelectOnly(bodyId);
    }
  }

  _onControllerSqueezeStart(ctrlState) {
    if (ctrlState.squeezing) return;
    ctrlState.squeezing = true;
    ctrlState.controller.updateMatrixWorld(true);
    ctrlState.controller.getWorldPosition(ctrlState.prevPos);
    ctrlState.worldPos.copy(ctrlState.prevPos);
    ctrlState.throwSamples = [];

    // Check if BOTH Quest controllers are now squeezing their side grip buttons (neither holding a planet) -> TWO-GRIP ZOOM!
    const other = this.controllers.find((c) => c !== ctrlState && c.isGamepadController);
    if (other && other.squeezing && other.grabMode !== 'planet') {
      // Upgrade seamlessly into Two-Controller Side-Grip Zoom (mirrors Two-Hand Middle Pinch 1-to-1!)
      other.grabMode = 'zoom';
      ctrlState.grabMode = 'zoom';
      this._refreshSystemGrabFlag();
      return;
    }

    // Priority 1: Close-range physical reach grab on Planet / Axis Pole (just like bare hands!)
    const reachR = 0.16 * Math.max(0.8, Math.min(1.6, this.solarSystem.currentScale));
    const nearAxis = this.solarSystem.findNearestAxisHandle(ctrlState.worldPos, reachR);
    const nearBody = !nearAxis ? this.solarSystem.findNearestBodyTouch(ctrlState.worldPos, 0.085) : null;
    let chosen = nearAxis?.record || (nearBody && !nearBody.record.isStar ? nearBody.record : null);
    let grabbedByRay = false;
    let hitDist = 0.5;

    // Priority 2: Aimed far-distance laser grab on Planet / Axis Pole!
    if (!chosen) {
      const hits = this._getControllerHits(ctrlState);
      const targetHit = hits.find(
        (h) => (h.object.userData?.kind === 'axis' || h.object.userData?.kind === 'planet') &&
          h.object.userData.bodyId !== 'sun'
      );
      if (targetHit) {
        chosen = this.solarSystem.getBodyById(targetHit.object.userData.bodyId);
        grabbedByRay = true;
        hitDist = THREE.MathUtils.clamp(targetHit.distance, 0.35, 3.6);
      }
    }

    if (chosen && chosen.state !== 'grabbed') {
      ctrlState.grabMode = 'planet';
      ctrlState.grabbedPlanetId = chosen.id;
      ctrlState.grabByRay = grabbedByRay;
      ctrlState.grabRayDist = hitDist;

      chosen.mesh.getWorldPosition(this._vA);
      ctrlState.grabOffsetWorld.subVectors(this._vA, ctrlState.worldPos);
      if (!grabbedByRay) {
        ctrlState.grabOffsetWorld.clampLength(
          0,
          chosen.data.radius * this.solarSystem.currentScale * (chosen.currentPlanetScale || 1) * 1.25
        );
      }
      this._recordThrowSample(ctrlState.throwSamples, this._vA);

      this.solarSystem.selectBody(chosen.id);
      this.solarSystem.grabPlanet(chosen.id);
      if (!this.solarSystem.orbitsPaused) {
        this.callbacks.onAutoLockArea?.();
      }
      this.audio.playGrab(true);
      this._setStatus(`HOLDING ${chosen.data.name.toUpperCase()} — THROW IT AWAY TO OPEN NASA UI`);
      return;
    }

    // Priority 3: Grab open space to move Solar System (when UNLOCKED) or standby for 2-grip zoom (when LOCKED)
    if (this.solarSystem.areaLocked) {
      ctrlState.grabMode = 'lockedWait';
      return;
    }

    ctrlState.grabMode = 'system';
    this._refreshSystemGrabFlag();
    this.audio.playGrab(false);
    this._setStatus('MOVING SOLAR SYSTEM — RELEASE WHILE PLAYING TO LOCK AREA');
  }

  _onControllerSqueezeEnd(ctrlState) {
    if (!ctrlState.squeezing && ctrlState.grabMode === 'none') return;
    ctrlState.squeezing = false;

    if (ctrlState.grabMode === 'planet' && ctrlState.grabbedPlanetId) {
      const vel = this._computeThrowVelocity(ctrlState.throwSamples);
      if (vel.length() >= CONTROLLER_THROW_SPEED_THRESHOLD) {
        this._triggerPlanetThrowStick(ctrlState.grabbedPlanetId, vel);
      } else {
        this.solarSystem.releasePlanet(ctrlState.grabbedPlanetId);
        this.audio.playRelease();
        this._setStatus('PLANET RETURNING TO ORBIT · FLICK & RELEASE SIDE GRIP TO THROW');
      }
      ctrlState.grabbedPlanetId = null;
    } else if (ctrlState.grabMode === 'system') {
      ctrlState.grabMode = 'none';
      this._refreshSystemGrabFlag();
      this.audio.playRelease();
      if (!this.solarSystem.orbitsPaused) {
        this.callbacks.onAutoLockArea?.();
      }
    } else if (ctrlState.grabMode === 'lockedWait') {
      // Single grip squeezed & released while locked without engaging two-grip zoom -> inform user cleanly
      this._notifyAreaLocked();
    } else if (ctrlState.grabMode === 'zoom') {
      // End two-controller zoom cleanly
      this.twoControllerZoom.active = false;
      const other = this.controllers.find((c) => c !== ctrlState);
      if (other && other.grabMode === 'zoom') {
        other.grabMode = 'none';
      }
    }

    ctrlState.grabMode = 'none';
    ctrlState.grabByRay = false;
    ctrlState.throwSamples = [];
    this._refreshSystemGrabFlag();
  }

  /**
   * Poking a planet ripples and selects it (great for pause resizing) WITHOUT opening the Info Panel!
   * Only throwing a planet opens the Info Panel.
   */
  _triggerPlanetPokeSelectOnly(bodyId) {
    const rec = this.solarSystem.getBodyById(bodyId);
    if (!rec) return;
    this.solarSystem.selectBody(bodyId);
    this.solarSystem.triggerPokeEffect(bodyId);
    this.audio.playPoke(rec.index);
    this.callbacks.onPlanetSelectedOnly?.(rec);
    this._setStatus(
      this.solarSystem.orbitsPaused
        ? `SELECTED ${rec.data.name.toUpperCase()} · USE SIZE + / − OR THROW TO OPEN UI`
        : `${rec.data.name.toUpperCase()} · GRAB & THROW IT TO OPEN NASA INFO UI`
    );
  }

  _setStatus(text) {
    this.spatialDock.setStatusText(text);
    this.callbacks.onStatusText?.(text);
  }

  _releaseHandGrabs(h, allowThrow = true) {
    if (h.grabMode === 'planet' && h.grabbedPlanetId) {
      const vel = allowThrow ? this._computeThrowVelocity(h.throwSamples) : new THREE.Vector3();
      if (allowThrow && vel.length() >= HAND_THROW_SPEED_THRESHOLD) {
        this._triggerPlanetThrowStick(h.grabbedPlanetId, vel);
      } else {
        this.solarSystem.releasePlanet(h.grabbedPlanetId);
        this.audio.playRelease();
      }
      h.grabbedPlanetId = null;
    } else if (h.grabMode === 'system' && !this.solarSystem.orbitsPaused) {
      this.callbacks.onAutoLockArea?.();
    }
    h.grabMode = 'none';
    h.throwSamples = [];
    h.isMiddlePinching = false;
    h.isIndexPinching = false;
    h.wasIndexPinching = false;
    h.consumedPinchForUI = false;
    h.isFistGrabbing = false;
    this._refreshSystemGrabFlag();
  }

  /**
   * Immediately wipes ALL visuals, cursor dots, rays, and ghost gesture state the exact frame
   * a hand leaves view, goes behind the user's back, or loses Quest 3 optical tracking.
   */
  _resetHandHiddenState(h, allowReleaseThrow = false) {
    h.tracked = false;
    h.readyForInteraction = false;
    h.visibleTime = 0;
    h.hasSmoothedPose = false;
    h.hasSmoothedRay = false;
    h.rayOverUI = false;
    h.rayHitButton = null;
    h.lastPokedKey = null;
    h.visGroup.visible = false;
    h.handRayLine.visible = false;
    h.handCursorGroup.visible = false;

    if (h.grabMode !== 'none') {
      this._releaseHandGrabs(h, allowReleaseThrow);
    } else {
      h.isMiddlePinching = false;
      h.isIndexPinching = false;
      h.wasIndexPinching = false;
      h.consumedPinchForUI = false;
      h.isFistGrabbing = false;
      h.indexPinchStrength = 0;
      h.middlePinchStrength = 0;
      h.throwSamples = [];
    }
  }

  _refreshSystemGrabFlag() {
    const anySys =
      this.hands.some((x) => x.grabMode === 'system') ||
      this.controllers.some((c) => c.grabMode === 'system');
    this.solarSystem.systemGrabbed = anySys;
  }

  _adaptiveSmoothVec(outVec, rawVec, dt, snap) {
    if (snap) {
      outVec.copy(rawVec);
      return;
    }
    const safeDt = Math.max(dt, 0.004);
    const speed = rawVec.distanceTo(outVec) / safeDt;
    // Steady hand = silky smooth anti-jitter (15 Hz); fast motion/throw = instant response (58 Hz)
    const rate = THREE.MathUtils.clamp(15.0 + speed * 42.0, 15.0, 58.0);
    const alpha = 1 - Math.exp(-rate * safeDt);
    outVec.lerp(rawVec, alpha);
  }

  /**
   * Strict 5-layer Meta Quest 3 optical hand visibility check:
   *  1. Live connected bare hand & xrHand.visible (eliminates Three.js stale-joint disconnect bug)
   *  2. Direct XRFrame.getJointPose check rejecting null OR emulatedPosition (guessed/occluded poses)
   *  3. Core joint visibility + non-origin + human hand-span sanity
   *  4. Camera forward-cone check (rejects hands hidden behind the user's back or head)
   *  5. Anti-freeze watchdog (rejects SDK-frozen poses that stop moving bit-for-bit)
   */
  _sampleHand(h, dt, xrFrame, refSpace, activeSources) {
    // Gate 1: Must be an actively connected bare hand present in current XR session inputSources
    const stillActiveSource =
      h.connected &&
      Boolean(h.inputSource?.hand) &&
      h.xrHand.visible &&
      (!activeSources || activeSources.has(h.inputSource));

    const joints = h.xrHand.joints;
    const wrist = joints?.['wrist'];
    const thumbTip = joints?.['thumb-tip'];
    const indexTip = joints?.['index-finger-tip'];
    const middleTip = joints?.['middle-finger-tip'];

    let isVisiblyTracked =
      stillActiveSource &&
      Boolean(
        wrist && wrist.visible &&
        thumbTip && thumbTip.visible &&
        indexTip && indexTip.visible &&
        middleTip && middleTip.visible
      );

    // Gate 2: Direct WebXR XRFrame joint pose check (reject null or emulated/extrapolated poses!)
    if (isVisiblyTracked && xrFrame && refSpace && typeof xrFrame.getJointPose === 'function') {
      try {
        const xrHandData = h.inputSource.hand;
        const coreNames = ['wrist', 'thumb-tip', 'index-finger-tip', 'middle-finger-tip'];
        for (const name of coreNames) {
          const jSpace = xrHandData.get(name);
          const pose = jSpace ? xrFrame.getJointPose(jSpace, refSpace) : null;
          if (!pose || pose.emulatedPosition) {
            isVisiblyTracked = false;
            break;
          }
        }
      } catch {
        // Fallback cleanly to Three.js joint visibility & spatial checks
      }
    }

    // Gate 3 & Gate 4: Read raw joint world positions and verify human anatomy + forward camera cone
    if (isVisiblyTracked) {
      thumbTip.getWorldPosition(h.rawThumbTip);
      indexTip.getWorldPosition(h.rawIndexTip);
      middleTip.getWorldPosition(h.rawMiddleTip);
      wrist.getWorldPosition(h.rawWristPos);

      const span = h.rawWristPos.distanceTo(h.rawIndexTip);
      const wristNonOrigin = h.rawWristPos.lengthSq() > 0.001;
      const distFromHead = h.rawWristPos.distanceTo(this._camPos);

      // Compute angle relative to headset forward look direction (Quest 3 cameras face forward/down)
      this._vA.subVectors(h.rawWristPos, this._camPos);
      const forwardDot = distFromHead > 0.001 ? this._vA.dot(this._camFwd) / distFromHead : -1;

      const inCameraCone =
        wristNonOrigin &&
        span >= 0.04 &&
        span <= 0.36 &&
        distFromHead >= 0.06 &&
        distFromHead <= 1.25 &&
        forwardDot >= 0.05; // Rejects hands hidden behind the user's back or behind the head

      if (!inCameraCone) {
        isVisiblyTracked = false;
      }
    }

    // Gate 5: Anti-freeze watchdog (detects SDK-frozen last-known poses when hand vanishes!)
    if (isVisiblyTracked) {
      if (h.hasLastRawPose) {
        const rawDelta =
          h.rawWristPos.distanceTo(h.prevRawWristPos) +
          h.rawIndexTip.distanceTo(h.prevRawIndexTip) +
          h.rawThumbTip.distanceTo(h.prevRawThumbTip);
        if (rawDelta < 0.000015) {
          h.frozenTime += dt;
          if (h.frozenTime > 0.30) {
            isVisiblyTracked = false;
          }
        } else {
          h.frozenTime = 0;
        }
      }
      h.hasLastRawPose = true;
      h.prevRawWristPos.copy(h.rawWristPos);
      h.prevRawIndexTip.copy(h.rawIndexTip);
      h.prevRawThumbTip.copy(h.rawThumbTip);
    }

    if (!isVisiblyTracked) {
      h.lostTime += dt;
      // Hide EVERY dot, bone, ring, and ray immediately on frame 0!
      // Only allow a brief fast-throw completion if a planet was literally being flung as it left FOV
      const allowQuickThrow =
        h.grabMode === 'planet' &&
        h.lostTime <= 0.14 &&
        this._computeThrowVelocity(h.throwSamples).length() >= HAND_THROW_SPEED_THRESHOLD;
      this._resetHandHiddenState(h, allowQuickThrow);
      return;
    }

    const snap = !h.hasSmoothedPose;
    h.tracked = true;
    h.lostTime = 0;
    h.visibleTime += dt;
    // Brief 120ms stability warmup prevents first-frame tracking-acquisition ghost clicks/grabs!
    h.readyForInteraction = h.visibleTime >= 0.12;
    h.visGroup.visible = true;

    h.wasIndexPinching = h.isIndexPinching;

    // Velocity-adaptive smoothing: eliminates optical fingertip jitter while preserving snappy throws!
    this._adaptiveSmoothVec(h.thumbTip, h.rawThumbTip, dt, snap);
    this._adaptiveSmoothVec(h.indexTip, h.rawIndexTip, dt, snap);
    this._adaptiveSmoothVec(h.middleTip, h.rawMiddleTip, dt, snap);
    this._adaptiveSmoothVec(h.wristPos, h.rawWristPos, dt, snap);
    h.hasSmoothedPose = true;

    h.indexPinchPoint.copy(h.thumbTip).add(h.indexTip).multiplyScalar(0.5);
    h.middlePinchPoint.copy(h.thumbTip).add(h.middleTip).multiplyScalar(0.5);
    h.rawIndexPinchPoint.copy(h.rawThumbTip).add(h.rawIndexTip).multiplyScalar(0.5);

    // Estimate user's hand scale from wrist -> middle knuckle so pinch thresholds fit every hand size!
    const palmRef = joints?.['middle-finger-metacarpal'];
    if (palmRef?.visible) {
      palmRef.getWorldPosition(this._vA);
      const palmLen = h.rawWristPos.distanceTo(this._vA);
      if (palmLen > 0.045 && palmLen < 0.15) {
        const targetScale = THREE.MathUtils.clamp(palmLen / 0.085, 0.78, 1.25);
        h.handScale = snap ? targetScale : THREE.MathUtils.lerp(h.handScale, targetScale, Math.min(1, dt * 6));
      }
    }
    const hs = h.handScale;

    const dIndex = h.thumbTip.distanceTo(h.indexTip);
    const dMiddle = h.thumbTip.distanceTo(h.middleTip);

    h.indexPinchStrength = THREE.MathUtils.clamp(1 - (dIndex - 0.02 * hs) / (0.055 * hs), 0, 1);
    h.middlePinchStrength = THREE.MathUtils.clamp(1 - (dMiddle - 0.02 * hs) / (0.055 * hs), 0, 1);

    // 1. MIDDLE PINCH detection (zooms ONLY when BOTH hands pinch)
    const middleEngage = dMiddle < 0.028 * hs && dMiddle <= dIndex + 0.008 * hs;
    const middleRelease = dMiddle > 0.043 * hs;
    if (!h.isMiddlePinching && middleEngage && h.grabMode === 'none' && h.readyForInteraction) {
      h.isMiddlePinching = true;
    } else if (h.isMiddlePinching && middleRelease) {
      h.isMiddlePinching = false;
    }

    // 2. INDEX PINCH detection (Click UI via raycast, or Grab Planet / Unlocked System)
    const indexEngage =
      dIndex < 0.026 * hs && !h.isMiddlePinching && dIndex < dMiddle + 0.004 * hs && h.readyForInteraction;
    const indexRelease = dIndex > 0.039 * hs;
    if (!h.isIndexPinching && indexEngage) {
      h.isIndexPinching = true;
    } else if (h.isIndexPinching && indexRelease) {
      h.isIndexPinching = false;
      h.consumedPinchForUI = false;
    }

    // 3. FIST / PALM GRAB detection
    const ringTip = joints?.['ring-finger-tip'];
    const pinkyTip = joints?.['pinky-finger-tip'];
    const fistRef = palmRef?.visible ? palmRef : wrist;
    let isFist = false;
    if (h.readyForInteraction && ringTip?.visible && pinkyTip?.visible && fistRef?.visible) {
      fistRef.getWorldPosition(this._vA);
      const dI = h.indexTip.distanceTo(this._vA);
      const dM = h.middleTip.distanceTo(this._vA);
      ringTip.getWorldPosition(this._vB);
      pinkyTip.getWorldPosition(this._vC);
      const dR = this._vB.distanceTo(this._vA);
      const dP = this._vC.distanceTo(this._vA);
      const avgCurl = (dI + dM + dR + dP) * 0.25;
      const fistThresh = (h.isFistGrabbing ? 0.086 : 0.066) * hs;
      isFist = avgCurl < fistThresh && !h.isMiddlePinching;
    }
    h.isFistGrabbing = isFist;

    this._updateHandVisuals(h, joints);
  }

  _updateHandVisuals(h, joints) {
    // Smooth 140ms fade-in when hand enters view (instant snap-off handled when hand hides)
    const visFade = THREE.MathUtils.clamp(h.visibleTime / 0.14, 0, 1);

    h.indexTipRing.position.copy(h.indexTip);
    h.indexTipRing.lookAt(this._camPos);
    const pokeScale = h.isIndexPinching ? 0.65 : 1.0 + h.indexPinchStrength * 0.22;
    h.indexTipRing.scale.setScalar(pokeScale);
    h.indexTipRing.material.opacity = 0.80 * visFade;
    h.indexTipRing.material.color.setHex(
      h.grabMode === 'planet' ? 0xffe0a0 : h.isIndexPinching ? 0x6ce3ff : 0x8cd2ff
    );

    h.middlePinchRing.position.copy(h.middlePinchPoint);
    h.middlePinchRing.lookAt(this._camPos);
    const showMid = h.isMiddlePinching || h.middlePinchStrength > 0.45;
    const midOpacity = this.twoHandZoom.active
      ? 0.96
      : h.isMiddlePinching
      ? 0.52
      : showMid
      ? (h.middlePinchStrength - 0.45) * 0.5
      : 0;
    h.middlePinchRing.material.opacity = midOpacity * visFade;
    h.middlePinchRing.scale.setScalar(this.twoHandZoom.active ? 1.55 : h.isMiddlePinching ? 1.15 : 0.9);

    h.jointMat.opacity = 0.32 * visFade;
    h.boneMat.opacity = 0.22 * visFade;

    if (!this._jointDummy) this._jointDummy = new THREE.Object3D();
    const dummy = this._jointDummy;
    for (let i = 0; i < ALL_JOINTS.length; i++) {
      const j = joints[ALL_JOINTS[i]];
      if (j && j.visible) {
        j.getWorldPosition(dummy.position);
        if (dummy.position.distanceTo(h.rawWristPos) < 0.36) {
          const isTip = ALL_JOINTS[i].endsWith('-tip');
          dummy.scale.setScalar(isTip ? 1.15 : 0.78);
        } else {
          dummy.scale.setScalar(0.0001);
        }
      } else {
        dummy.scale.setScalar(0.0001);
      }
      dummy.updateMatrix();
      h.jointInstanced.setMatrixAt(i, dummy.matrix);
    }
    h.jointInstanced.instanceMatrix.needsUpdate = true;

    let ptr = 0;
    for (const [aName, bName] of BONE_PAIRS) {
      const ja = joints[aName];
      const jb = joints[bName];
      let validBone = false;
      if (ja?.visible && jb?.visible) {
        ja.getWorldPosition(this._vA);
        jb.getWorldPosition(this._vB);
        if (
          this._vA.distanceTo(h.rawWristPos) < 0.36 &&
          this._vB.distanceTo(h.rawWristPos) < 0.36
        ) {
          validBone = true;
        }
      }
      if (validBone) {
        h.bonePositions[ptr++] = this._vA.x;
        h.bonePositions[ptr++] = this._vA.y;
        h.bonePositions[ptr++] = this._vA.z;
        h.bonePositions[ptr++] = this._vB.x;
        h.bonePositions[ptr++] = this._vB.y;
        h.bonePositions[ptr++] = this._vB.z;
      } else {
        for (let k = 0; k < 6; k++) h.bonePositions[ptr++] = 0;
      }
    }
    h.boneLines.geometry.attributes.position.needsUpdate = true;
  }

  /**
   * Verifies live tracking status for Quest Touch Plus controllers so put-down or hidden
   * controllers never leave floating laser beams, orbs, or cursor dots in the room.
   */
  _syncControllerTracking(xrFrame, refSpace, activeSources) {
    for (const c of this.controllers) {
      if (!c.isGamepadController || !c.inputSource) {
        c.tracked = false;
        c.rayLine.visible = false;
        c.gripOrb.visible = false;
        c.cursorGroup.visible = false;
        continue;
      }

      let liveTracked =
        c.controller.visible && (!activeSources || activeSources.has(c.inputSource));

      if (liveTracked && xrFrame && refSpace && c.inputSource.targetRaySpace) {
        try {
          const pose = xrFrame.getPose(c.inputSource.targetRaySpace, refSpace);
          if (!pose || pose.emulatedPosition) {
            liveTracked = false;
          }
        } catch {
          // Fallback to controller.visible
        }
      }

      c.tracked = liveTracked;
      if (!liveTracked) {
        c.rayLine.visible = false;
        c.gripOrb.visible = false;
        c.cursorGroup.visible = false;
        if (c.squeezing || c.grabMode !== 'none') {
          this._onControllerSqueezeEnd(c);
        }
      }
    }
  }

  update(dt, elapsed, isInXR) {
    if (!isInXR) {
      this.zoomBeam.visible = false;
      this.scaleSprite.visible = false;
      this.wristAnchorHandIndex = -1;
      this.spatialDock.setWristButtonPose({ visible: false });
      this.spatialDock.setXRMenuOpen(false);
      for (const h of this.hands) {
        this._resetHandHiddenState(h, false);
      }
      for (const c of this.controllers) {
        c.tracked = false;
        c.rayLine.visible = false;
        c.gripOrb.visible = false;
        c.cursorGroup.visible = false;
      }
      return;
    }

    // Grab current headset pose & live WebXR frame once per animation tick
    this.camera.getWorldPosition(this._camPos);
    this.camera.getWorldDirection(this._camFwd);

    const xrFrame = typeof this.renderer.xr.getFrame === 'function' ? this.renderer.xr.getFrame() : null;
    const refSpace =
      typeof this.renderer.xr.getReferenceSpace === 'function'
        ? this.renderer.xr.getReferenceSpace()
        : null;

    let activeSources = null;
    if (xrFrame?.session?.inputSources) {
      activeSources = new Set();
      for (const src of xrFrame.session.inputSources) {
        activeSources.add(src);
      }
    }

    for (const h of this.hands) {
      this._sampleHand(h, dt, xrFrame, refSpace, activeSources);
    }

    this._syncControllerTracking(xrFrame, refSpace, activeSources);

    // 1. Two-hand middle-pinch zoom (hands)
    this._processTwoHandMiddlePinchZoom();

    // 2. Left-Wrist 3D Button & Hand-Anchored Menu + Controller A/B/X/Y Menu Toggle
    this._processWristButtonAndControllerMenu();

    // 3. Far-distance Hand Raycasting against 3D Tutorial, Info Panel, Portrait Menu Card & Wrist Button
    this._processHandRaycasting(dt);

    // 4. Planet & Solar System Grabs (hands)
    this._processGrabs();

    // 5. Close-range direct fingertip pokes (including pressing the 3D Wrist Button with your right hand!)
    this._processPokes();

    // 6. Full Quest Touch Plus Controller parity (side grip = grab/throw/two-grip zoom, trigger = raycast UI / select)
    this._processControllers(dt);
  }

  /**
   * Anchors BOTH the wearable 3D Wrist Button AND the hand-opened Portrait Quick Controls Card
   * strictly to your visible LEFT hand — so when your left hand is hidden behind your back or
   * out of view, BOTH immediately disappear (never floating in front of your face or teleporting
   * to the other hand!). Quest Controller A / B / X / Y continues toggling in controller mode.
   */
  _processWristButtonAndControllerMenu() {
    // A. Strict LEFT-wrist anchor (only visible when your left hand is actively seen in front of you!)
    const leftHand = this.hands.find((h) => h.tracked && h.handedness === 'left');

    if (leftHand && !this.twoHandZoom.active) {
      this.wristAnchorHandIndex = leftHand.index;

      // Vector from left wrist toward viewer's eyes
      this._vB.subVectors(this._camPos, leftHand.wristPos);
      if (this._vB.lengthSq() > 0.0001) {
        this._vB.normalize();
      } else {
        this._vB.set(0, 0, 1);
      }

      // 1) Watch-style MENU disc right on top of the left wrist
      this._vA.copy(leftHand.wristPos);
      this._vA.y += 0.036;
      this._vA.addScaledVector(this._vB, 0.022);

      // 2) Hand-anchored Portrait Menu Card cleanly above the left wrist (zero overlap with wrist button!)
      this._vD.copy(leftHand.wristPos);
      this._vD.y += 0.255;
      this._vD.addScaledVector(this._vB, -0.02);

      this.spatialDock.setWristButtonPose({
        visible: true,
        worldPos: this._vA,
        handMenuPos: this._vD,
      });
    } else {
      // Left hand is hidden / behind back / not visible -> hide Wrist Button AND Hand Menu IMMEDIATELY!
      this.wristAnchorHandIndex = -1;
      this.spatialDock.setWristButtonPose({ visible: false });
    }

    // B. Quest Touch Plus Controller face button toggle (A / B / X / Y) -> toggles controller-mode Portrait Card
    for (const c of this.controllers) {
      if (!c.isGamepadController || !c.tracked) {
        this.prevMenuBtnPressed[c.index] = false;
        continue;
      }
      const gp = c.inputSource?.gamepad;
      const menuPressed = !!(gp?.buttons?.[4]?.pressed || gp?.buttons?.[5]?.pressed);
      const wasPressed = this.prevMenuBtnPressed[c.index];
      this.prevMenuBtnPressed[c.index] = menuPressed;

      if (menuPressed && !wasPressed) {
        this.spatialDock.toggleXRMenu(this.camera, 'controller');
        this.audio.playButtonClick();
      }
    }
  }

  _processTwoHandMiddlePinchZoom() {
    const [h0, h1] = this.hands;
    const bothMiddle =
      h0.readyForInteraction &&
      h1.readyForInteraction &&
      h0.isMiddlePinching &&
      h1.isMiddlePinching;

    if (bothMiddle) {
      const dist = Math.max(0.05, h0.middlePinchPoint.distanceTo(h1.middlePinchPoint));
      if (!this.twoHandZoom.active) {
        this.twoHandZoom.active = true;
        this.twoHandZoom.initialDist = dist;
        this.twoHandZoom.initialScale = this.solarSystem.targetScale;
        this.audio.playGrab(false);
      }

      const ratio = dist / Math.max(0.06, this.twoHandZoom.initialDist);
      const newScale = this.solarSystem.setTargetScale(this.twoHandZoom.initialScale * ratio);
      this.audio.playZoomPulse(this.solarSystem.getNormalizedScale());
      this.callbacks.onTwoHandZoom?.(newScale);

      const posAttr = this.zoomBeam.geometry.attributes.position;
      posAttr.setXYZ(0, h0.middlePinchPoint.x, h0.middlePinchPoint.y, h0.middlePinchPoint.z);
      posAttr.setXYZ(1, h1.middlePinchPoint.x, h1.middlePinchPoint.y, h1.middlePinchPoint.z);
      posAttr.needsUpdate = true;
      this.zoomBeam.visible = true;
      this.zoomBeamMat.opacity = 0.88;

      this._vA.copy(h0.middlePinchPoint).add(h1.middlePinchPoint).multiplyScalar(0.5);
      this._updateScaleBadge(newScale, this._vA, true);
      this._setStatus(`TWO-HAND MIDDLE PINCH ZOOM  ·  ${newScale.toFixed(2)}×`);
      return;
    }

    if ((h0.tracked && h0.isMiddlePinching) || (h1.tracked && h1.isMiddlePinching)) {
      this._setStatus('PINCH MIDDLE FINGER ON BOTH HANDS TO ZOOM IN / OUT');
    }

    this.twoHandZoom.active = false;
    if (!this.twoControllerZoom.active) {
      this.zoomBeam.visible = false;
      this.scaleSprite.visible = false;
    }
  }

  _processGrabs() {
    if (this.twoHandZoom.active) return;

    for (const h of this.hands) {
      if (!h.readyForInteraction || h.isMiddlePinching) continue;

      // If this hand is currently aiming at the UI panel/dock or just pinched a UI button, do NOT start grabs!
      if (h.grabMode === 'none' && (h.consumedPinchForUI || h.rayOverUI)) {
        continue;
      }

      const nearAxis = this.solarSystem.findNearestAxisHandle(
        h.indexPinchPoint,
        0.135 * Math.max(0.8, Math.min(1.6, this.solarSystem.currentScale))
      );
      if (nearAxis) {
        nearAxis.record.axisHoverLevel = 1.0;
      }

      const wantsPinchGrab = h.isIndexPinching && !h.consumedPinchForUI;
      const wantsFistGrab = h.isFistGrabbing;

      // START GRAB
      if (h.grabMode === 'none' && (wantsPinchGrab || wantsFistGrab)) {
        // Priority 1: Grab any Planet by its Axis Pole or body (no rotation!)
        if (wantsPinchGrab) {
          const grabRadius = 0.13 * Math.max(0.75, Math.min(1.6, this.solarSystem.currentScale));
          const axisTarget = this.solarSystem.findNearestAxisHandle(h.indexPinchPoint, grabRadius);
          const bodyTarget = !axisTarget
            ? this.solarSystem.findNearestBodyTouch(h.indexPinchPoint, 0.052)
            : null;
          const chosen = axisTarget?.record || (bodyTarget && !bodyTarget.record.isStar ? bodyTarget.record : null);

          if (chosen && chosen.state !== 'grabbed') {
            h.grabMode = 'planet';
            h.grabbedPlanetId = chosen.id;
            chosen.mesh.getWorldPosition(this._vA);
            h.grabOffsetWorld.subVectors(this._vA, h.indexPinchPoint);
            h.grabOffsetWorld.clampLength(
              0,
              chosen.data.radius * this.solarSystem.currentScale * (chosen.currentPlanetScale || 1) * 1.15
            );
            h.prevHandPos.copy(h.indexPinchPoint);
            h.throwSamples = [];
            this._recordThrowSample(h.throwSamples, h.rawIndexPinchPoint);

            this.solarSystem.selectBody(chosen.id);
            this.solarSystem.grabPlanet(chosen.id);
            if (!this.solarSystem.orbitsPaused) {
              this.callbacks.onAutoLockArea?.();
            }
            this.audio.playGrab(true);
            this._setStatus(`HOLDING ${chosen.data.name.toUpperCase()} — THROW IT AWAY TO OPEN NASA UI`);
            continue;
          }
        }

        // Priority 2: Grab & reposition the Solar System (ONLY if area is UNLOCKED!)
        const distToSystem = h.wristPos.distanceTo(this.solarSystem.root.position);
        const sysReach = Math.max(1.85, 1.55 * this.solarSystem.currentScale);
        if (distToSystem < sysReach) {
          if (this.solarSystem.areaLocked) {
            this._notifyAreaLocked();
            continue;
          }
          h.grabMode = 'system';
          const grabPt = wantsFistGrab ? h.wristPos : h.indexPinchPoint;
          h.prevHandPos.copy(grabPt);
          this._refreshSystemGrabFlag();
          this.audio.playGrab(false);
          this._setStatus('MOVING SOLAR SYSTEM — RELEASE WHILE PLAYING TO LOCK AREA');
        }
      }

      // RELEASE GRAB
      if (h.grabMode === 'planet' && !wantsPinchGrab) {
        const vel = this._computeThrowVelocity(h.throwSamples);
        const speed = vel.length();
        const planetId = h.grabbedPlanetId;
        h.grabbedPlanetId = null;
        h.grabMode = 'none';
        h.throwSamples = [];

        if (speed >= HAND_THROW_SPEED_THRESHOLD) {
          // Throw planet -> STICKS on left & opens Info Panel dynamically on right!
          this._triggerPlanetThrowStick(planetId, vel);
        } else {
          this.solarSystem.releasePlanet(planetId);
          this.audio.playRelease();
          this._setStatus('PLANET RETURNING TO ORBIT · THROW A PLANET TO OPEN NASA UI');
        }
      } else if (h.grabMode === 'system' && !wantsPinchGrab && !wantsFistGrab) {
        h.grabMode = 'none';
        this._refreshSystemGrabFlag();
        this.audio.playRelease();
        if (!this.solarSystem.orbitsPaused) {
          this.callbacks.onAutoLockArea?.();
        }
      }
    }

    // CONTINUE ACTIVE PLANET GRABS (Pure steady translation — ZERO rotation!)
    for (const h of this.hands) {
      if (!h.tracked || h.grabMode !== 'planet' || !h.grabbedPlanetId) continue;
      const targetWorldPos = this._vA.copy(h.indexPinchPoint).add(h.grabOffsetWorld);
      this.solarSystem.updateGrabbedPlanetWorld(h.grabbedPlanetId, targetWorldPos);
      this._recordThrowSample(h.throwSamples, h.rawIndexPinchPoint);
      h.prevHandPos.copy(h.indexPinchPoint);
    }

    // CONTINUE SOLAR SYSTEM GRAB (Pure translation only when unlocked!)
    if (this.solarSystem.areaLocked) {
      this.twoHandSystemGrab.active = false;
      return;
    }

    const sysHands = this.hands.filter((h) => h.tracked && h.grabMode === 'system');
    if (sysHands.length === 2) {
      const p0 = sysHands[0].isFistGrabbing ? sysHands[0].wristPos : sysHands[0].indexPinchPoint;
      const p1 = sysHands[1].isFistGrabbing ? sysHands[1].wristPos : sysHands[1].indexPinchPoint;
      const mid = this._vA.copy(p0).add(p1).multiplyScalar(0.5);

      if (!this.twoHandSystemGrab.active) {
        this.twoHandSystemGrab.active = true;
        this.twoHandSystemGrab.prevMid.copy(mid);
      } else {
        this._vC.subVectors(mid, this.twoHandSystemGrab.prevMid);
        this.solarSystem.root.position.add(this._vC);
        this.twoHandSystemGrab.prevMid.copy(mid);
      }
      sysHands[0].prevHandPos.copy(p0);
      sysHands[1].prevHandPos.copy(p1);
    } else {
      this.twoHandSystemGrab.active = false;
      if (sysHands.length === 1) {
        const h = sysHands[0];
        const curPos = h.isFistGrabbing ? h.wristPos : h.indexPinchPoint;
        this._vA.subVectors(curPos, h.prevHandPos);
        this.solarSystem.root.position.add(this._vA);
        h.prevHandPos.copy(curPos);
      }
    }
  }

  _processPokes() {
    const now = performance.now();

    for (const h of this.hands) {
      if (
        !h.readyForInteraction ||
        h.isMiddlePinching ||
        h.isIndexPinching ||
        h.isFistGrabbing ||
        h.grabMode !== 'none'
      ) {
        continue;
      }

      const tip = h.indexTip;

      // 0a. Direct opposite-hand fingertip press on wearable 3D Wrist Menu Button (strictly when left hand is visible!)
      if (
        this.wristAnchorHandIndex >= 0 &&
        h.index !== this.wristAnchorHandIndex &&
        this.hands[this.wristAnchorHandIndex]?.readyForInteraction &&
        (this.spatialDock.checkWristButtonPoke(tip) || this.spatialDock.checkWristButtonPoke(h.rawIndexTip))
      ) {
        this.spatialDock.setWristButtonHover();
        const key = 'wrist:menu';
        if (now - h.lastPokeTime > 520 && h.lastPokedKey !== key) {
          h.lastPokeTime = now;
          h.lastPokedKey = key;
          this.spatialDock.toggleXRMenu(this.camera, 'hand');
          this.audio.playButtonClick();
        }
        continue;
      }

      // 0b. Direct close-range poke on 3D Spatial Tutorial buttons
      const tutBtn = this.spatialTutorial?.checkFingertipPoke(tip);
      if (tutBtn) {
        this.spatialTutorial.setButtonHover(tutBtn);
        const key = `tut:${tutBtn}`;
        if (now - h.lastPokeTime > 520 || h.lastPokedKey !== key) {
          h.lastPokeTime = now;
          h.lastPokedKey = key;
          this.spatialTutorial.triggerButton(tutBtn);
          this.audio.playButtonClick();
        }
        continue;
      }

      // 1. Direct close-range poke on Info Panel buttons
      const panelBtn = this.hologramPanel.checkFingertipPoke(tip);
      if (panelBtn) {
        this.hologramPanel.setButtonHover(panelBtn);
        const key = `panel:${panelBtn}`;
        if (now - h.lastPokeTime > 520 || h.lastPokedKey !== key) {
          h.lastPokeTime = now;
          h.lastPokedKey = key;
          this.hologramPanel.triggerButton(panelBtn);
          this.audio.playButtonClick();
          this.callbacks.onPanelButtonUsed?.(panelBtn);
        }
        continue;
      }

      // 2. Direct close-range poke on Floating MR Control Dock buttons
      const dockBtn = this.spatialDock.checkFingertipPoke(tip);
      if (dockBtn) {
        this.spatialDock.setButtonHover(dockBtn);
        const key = `dock:${dockBtn}`;
        if (now - h.lastPokeTime > 520 || h.lastPokedKey !== key) {
          h.lastPokeTime = now;
          h.lastPokedKey = key;
          this.spatialDock.triggerButton(dockBtn);
          this.audio.playButtonClick();
        }
        continue;
      }

      // 3. Direct fingertip poke on any Planet -> SELECT & RIPPLE ONLY (NEVER opens Info UI!)
      const bodyTouch = this.solarSystem.findNearestBodyTouch(tip, 0.036);
      if (bodyTouch) {
        bodyTouch.record.hoverLevel = 1.0;
        const key = `planet:${bodyTouch.record.id}`;
        if (now - h.lastPokeTime > 650 && h.lastPokedKey !== key) {
          h.lastPokeTime = now;
          h.lastPokedKey = key;
          this._triggerPlanetPokeSelectOnly(bodyTouch.record.id);
        }
        continue;
      }

      if (h.lastPokedKey) {
        h.lastPokedKey = null;
      }
    }
  }

  _processControllers(dt) {
    this.camera.getWorldPosition(this._camPos);

    // 1. Sync world positions & safety-check gamepad side-grip button (ONLY for visibly tracked controllers!)
    for (const c of this.controllers) {
      if (!c.isGamepadController || !c.tracked) {
        c.rayLine.visible = false;
        c.gripOrb.visible = false;
        c.cursorGroup.visible = false;
        continue;
      }

      c.controller.updateMatrixWorld(true);
      c.controller.getWorldPosition(c.worldPos);
      c.gripOrb.visible = true;

      const gp = c.inputSource?.gamepad;
      const gripBtn = gp?.buttons?.[1];
      if (gripBtn) {
        const pressed = gripBtn.pressed || gripBtn.value > 0.65;
        if (pressed && !c.squeezing) {
          this._onControllerSqueezeStart(c);
        } else if (!pressed && c.squeezing && gripBtn.value < 0.25) {
          this._onControllerSqueezeEnd(c);
        }
      }

      // Highlight controller grip orb in warm gold while holding side grip button
      c.gripOrbMat.color.setHex(c.squeezing ? 0xffda8e : 0x8cc9ff);
      c.gripOrb.scale.setScalar(c.squeezing ? 1.45 : 1.0);
    }

    // 2. Two-Controller Side-Grip Zoom (mirrors Two-Hand Middle-Pinch Zoom 1-to-1!)
    const [c0, c1] = this.controllers;
    const bothCtrlZoom =
      c0?.isGamepadController &&
      c0.tracked &&
      c1?.isGamepadController &&
      c1.tracked &&
      c0.squeezing &&
      c1.squeezing &&
      c0.grabMode !== 'planet' &&
      c1.grabMode !== 'planet';

    if (bothCtrlZoom) {
      c0.grabMode = 'zoom';
      c1.grabMode = 'zoom';
      this._refreshSystemGrabFlag();

      const dist = Math.max(0.06, c0.worldPos.distanceTo(c1.worldPos));
      if (!this.twoControllerZoom.active) {
        this.twoControllerZoom.active = true;
        this.twoControllerZoom.initialDist = dist;
        this.twoControllerZoom.initialScale = this.solarSystem.targetScale;
        this.audio.playGrab(false);
      }

      const ratio = dist / Math.max(0.06, this.twoControllerZoom.initialDist);
      const newScale = this.solarSystem.setTargetScale(this.twoControllerZoom.initialScale * ratio);
      this.audio.playZoomPulse(this.solarSystem.getNormalizedScale());
      this.callbacks.onTwoHandZoom?.(newScale);

      const posAttr = this.zoomBeam.geometry.attributes.position;
      posAttr.setXYZ(0, c0.worldPos.x, c0.worldPos.y, c0.worldPos.z);
      posAttr.setXYZ(1, c1.worldPos.x, c1.worldPos.y, c1.worldPos.z);
      posAttr.needsUpdate = true;
      this.zoomBeam.visible = true;
      this.zoomBeamMat.opacity = 0.90;

      this._vA.copy(c0.worldPos).add(c1.worldPos).multiplyScalar(0.5);
      this._updateScaleBadge(newScale, this._vA, true);
      this._setStatus(`TWO-GRIP CONTROLLER ZOOM  ·  ${newScale.toFixed(2)}×`);

      c0.rayLine.visible = false;
      c1.rayLine.visible = false;
      c0.cursorGroup.visible = false;
      c1.cursorGroup.visible = false;
      c0.prevPos.copy(c0.worldPos);
      c1.prevPos.copy(c1.worldPos);
      return;
    }

    if (this.twoControllerZoom.active) {
      this.twoControllerZoom.active = false;
      if (!this.twoHandZoom.active) {
        this.zoomBeam.visible = false;
        this.scaleSprite.visible = false;
      }
    }

    // 3. Per-Controller Aim Laser, Reticle Cursor, Grab/Throw Follow & Thumbstick Zoom
    for (const c of this.controllers) {
      if (!c.isGamepadController || !c.tracked) continue;

      const gp = c.inputSource?.gamepad;
      const stickY = gp && gp.axes && gp.axes.length >= 4 ? -gp.axes[3] : 0;

      // Dynamic laser pointer + glowing surface cursor reticle (hidden while holding a planet close-up)
      if (c.grabMode === 'none' || c.grabMode === 'lockedWait') {
        c.rayLine.visible = true;
        const hits = this._getControllerHits(c);
        const rayPosAttr = c.rayLine.geometry.attributes.position;

        if (hits.length) {
          const btnHit = hits.find(
            (h) =>
              h.object.userData?.kind === 'tutorialButton' ||
              h.object.userData?.kind === 'panelButton' ||
              h.object.userData?.kind === 'dockButton' ||
              h.object.userData?.kind === 'wristButton'
          );
          const primaryHit = btnHit || hits[0];
          const u = primaryHit.object.userData;
          const hitDist = Math.min(8.0, Math.max(0.05, primaryHit.distance));

          // Trim laser beam precisely to surface hit point
          rayPosAttr.setXYZ(1, 0, 0, -hitDist);
          rayPosAttr.needsUpdate = true;

          // Position glowing cursor reticle proud of the surface facing viewer
          this._vC.subVectors(this._camPos, primaryHit.point).normalize();
          c.cursorGroup.position.copy(primaryHit.point).addScaledVector(this._vC, 0.005);
          c.cursorGroup.lookAt(this._camPos);
          c.cursorGroup.visible = true;

          const isHighlight =
            u?.kind === 'tutorialButton' ||
            u?.kind === 'panelButton' ||
            u?.kind === 'dockButton' ||
            u?.kind === 'wristButton' ||
            u?.kind === 'axis' ||
            u?.kind === 'planet';

          if (u?.kind === 'tutorialButton' && this.spatialTutorial) {
            this.spatialTutorial.setButtonHover(u.buttonId);
          } else if (u?.kind === 'panelButton') {
            this.hologramPanel.setButtonHover(u.buttonId);
          } else if (u?.kind === 'dockButton') {
            this.spatialDock.setButtonHover(u.buttonId);
          } else if (u?.kind === 'wristButton') {
            this.spatialDock.setWristButtonHover();
          } else if (u?.kind === 'axis') {
            const r = this.solarSystem.getBodyById(u.bodyId);
            if (r) r.axisHoverLevel = 1.0;
          } else if (u?.kind === 'planet') {
            const r = this.solarSystem.getBodyById(u.bodyId);
            if (r) {
              r.hoverLevel = 1.0;
              r.axisHoverLevel = 0.65;
            }
          }

          c.rayMat.color.setHex(isHighlight ? 0xffda8e : 0x7cc6ff);
          c.cursorRingMat.color.setHex(isHighlight ? 0xffda8e : 0x8cd2ff);
          c.cursorGroup.scale.setScalar(isHighlight ? 1.35 : 1.0);
        } else {
          rayPosAttr.setXYZ(1, 0, 0, -2.2);
          rayPosAttr.needsUpdate = true;
          c.rayMat.color.setHex(0x8cc9ff);
          c.cursorGroup.visible = false;
        }
      } else {
        c.cursorGroup.visible = false;
        c.rayLine.visible = c.grabMode === 'planet' && c.grabByRay;
        if (c.rayLine.visible) {
          const rayPosAttr = c.rayLine.geometry.attributes.position;
          rayPosAttr.setXYZ(1, 0, 0, -c.grabRayDist);
          rayPosAttr.needsUpdate = true;
          c.rayMat.color.setHex(0xffda8e);
        }
      }

      // Active Side-Grip Grab Tracking (zero rotation, exact mirror of hand tracking!)
      if (c.squeezing && c.grabMode === 'system' && !this.solarSystem.areaLocked) {
        const deltaPos = this._vB.subVectors(c.worldPos, c.prevPos);
        this.solarSystem.root.position.add(deltaPos);
      } else if (c.squeezing && c.grabMode === 'planet' && c.grabbedPlanetId) {
        const rec = this.solarSystem.getBodyById(c.grabbedPlanetId);
        if (rec) {
          if (c.grabByRay) {
            // Allow thumbstick Y to push/pull a ray-grabbed planet further or closer while holding!
            if (Math.abs(stickY) > 0.18) {
              c.grabRayDist = THREE.MathUtils.clamp(c.grabRayDist + stickY * dt * 1.6, 0.35, 3.6);
            }
            this.tempMatrix.identity().extractRotation(c.controller.matrixWorld);
            this._rayDir.set(0, 0, -1).applyMatrix4(this.tempMatrix).normalize();
            this._vC.copy(c.worldPos).addScaledVector(this._rayDir, c.grabRayDist);
            this.solarSystem.updateGrabbedPlanetWorld(c.grabbedPlanetId, this._vC);
            this._recordThrowSample(c.throwSamples, this._vC);
          } else {
            // Direct close-range physical grab (1:1 with controller tip, exact mirror of hand!)
            this._vC.copy(c.worldPos).add(c.grabOffsetWorld);
            this.solarSystem.updateGrabbedPlanetWorld(c.grabbedPlanetId, this._vC);
            this._recordThrowSample(c.throwSamples, this._vC);
          }
        }
      } else if (Math.abs(stickY) > 0.18) {
        // Thumbstick Y zoom when not holding a ray-grabbed planet
        const next = this.solarSystem.targetScale * (1 + stickY * dt * 1.4);
        this.solarSystem.setTargetScale(next);
        this.audio.playZoomPulse(this.solarSystem.getNormalizedScale());
        this.callbacks.onTwoHandZoom?.(next);
      }

      c.prevPos.copy(c.worldPos);
    }
  }
}
