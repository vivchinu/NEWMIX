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

const HAND_THROW_SPEED_THRESHOLD = 0.50;
const CONTROLLER_THROW_SPEED_THRESHOLD = 0.56;

/**
 * HandTrackingManager — Meta Quest 3 WebXR Hand Tracking + Far-Distance Hand Raycasting + Controller Fallback.
 *
 * Interactions:
 *  1. TWO-HAND MIDDLE PINCH (both hands: thumb + middle) -> Zoom In / Zoom Out ONLY with both hands
 *  2. GRAB PLANET & THROW AWAY (thumb + index)           -> Steady grab (no rotation), auto-locks solar system while playing;
 *                                                           THROWING IT sticks planet on the LEFT & opens Info Panel on the RIGHT!
 *  3. FAR-DISTANCE HAND RAYCASTING (point + index pinch) -> Laser pointer + cursor reticle appears whenever pointing at the
 *                                                           Info Panel or 3D Control Dock from up to 8m away; pinch to click/close!
 *  4. EXTENDED INDEX FINGERTIP POKE                      -> Selects planet (for pause sizing) & ripples ONLY — does NOT open UI!
 *  5. FIST / OPEN-SPACE PINCH                            -> Moves Solar System when UNLOCKED (locks area on release while playing)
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

    // Strictly two-hand middle-pinch zoom
    this.twoHandZoom = {
      active: false,
      initialDist: 0.25,
      initialScale: 1.0,
    };

    // Two-hand solar system translation (no rotation)
    this.twoHandSystemGrab = {
      active: false,
      prevMid: new THREE.Vector3(),
    };

    this.lastLockHintAt = 0;
    this._buildZoomVisuals();

    for (let i = 0; i < 2; i++) {
      this._initController(i);
      this._initHand(i);
    }

    this._vA = new THREE.Vector3();
    this._vB = new THREE.Vector3();
    this._vC = new THREE.Vector3();
    this._rayOrigin = new THREE.Vector3();
    this._rayDir = new THREE.Vector3();
    this._camPos = new THREE.Vector3();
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
      rayOverUI: false,
      rayHitButton: null, // { kind: 'panelButton'|'dockButton', buttonId }
      consumedPinchForUI: false,
      lastRayClickTime: 0,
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
      lastPokeTime: 0,
      lastPokedKey: null,
      lostTime: 0,
      thumbTip: new THREE.Vector3(),
      indexTip: new THREE.Vector3(),
      middleTip: new THREE.Vector3(),
      wristPos: new THREE.Vector3(),
      indexPinchPoint: new THREE.Vector3(),
      middlePinchPoint: new THREE.Vector3(),
      tracked: false,
    };

    xrHand.addEventListener('connected', (e) => {
      state.connected = true;
      state.handedness = e.data?.handedness || state.handedness;
      this.callbacks.onHandStatus?.(true);
    });
    xrHand.addEventListener('disconnected', () => {
      state.connected = false;
      state.tracked = false;
      state.visGroup.visible = false;
      state.handRayLine.visible = false;
      state.handCursorGroup.visible = false;
      this._releaseHandGrabs(state, false);
    });

    this.hands.push(state);
  }

  _initController(index) {
    const controller = this.renderer.xr.getController(index);
    this.scene.add(controller);

    const rayGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -4.0),
    ]);
    const rayMat = new THREE.LineBasicMaterial({
      color: 0x8cc9ff,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const rayLine = new THREE.Line(rayGeo, rayMat);
    rayLine.visible = false;
    controller.add(rayLine);

    const ctrlState = {
      index,
      controller,
      rayLine,
      inputSource: null,
      isGamepadController: false,
      squeezing: false,
      grabMode: 'none',
      grabbedPlanetId: null,
      prevPos: new THREE.Vector3(),
      throwSamples: [],
    };

    controller.addEventListener('connected', (e) => {
      ctrlState.inputSource = e.data;
      ctrlState.isGamepadController = !e.data?.hand;
      rayLine.visible = ctrlState.isGamepadController;
    });

    controller.addEventListener('disconnected', () => {
      ctrlState.inputSource = null;
      ctrlState.isGamepadController = false;
      rayLine.visible = false;
      if (ctrlState.grabbedPlanetId) {
        this.solarSystem.releasePlanet(ctrlState.grabbedPlanetId);
        ctrlState.grabbedPlanetId = null;
      }
      ctrlState.grabMode = 'none';
      ctrlState.throwSamples = [];
    });

    // Handles BOTH Quest Touch Plus controller triggers AND Meta Quest native hand pinch selectstart!
    controller.addEventListener('selectstart', () => {
      if (ctrlState.isGamepadController) {
        this._onControllerTrigger(ctrlState);
      } else {
        // Bare-hand Meta native selectstart: if hand ray is pointing at any UI button, fire it cleanly!
        const h = this.hands[index];
        if (h && h.tracked && h.rayHitButton) {
          this._fireRayUIButton(h);
        }
      }
    });

    controller.addEventListener('squeezestart', () => {
      if (!ctrlState.isGamepadController) return;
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
    if (!h.rayHitButton || now - h.lastRayClickTime < 360) return false;
    h.lastRayClickTime = now;
    h.consumedPinchForUI = true;

    const { kind, buttonId } = h.rayHitButton;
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
   * Resolves a rock-solid far-distance pointer ray for a tracked Quest 3 bare hand:
   *  - Primary: Meta Quest's stabilized targetRaySpace via renderer.xr.getController(index)
   *  - Fallback: Smoothed skeleton aim ray (wrist/knuckle -> index-finger-tip)
   */
  _computeHandPointerRay(h, outOrigin, outDir) {
    const ctrl = this.controllers[h.index]?.controller;
    if (ctrl) {
      ctrl.updateMatrixWorld(true);
      outOrigin.setFromMatrixPosition(ctrl.matrixWorld);
      if (outOrigin.lengthSq() > 0.0001) {
        this.tempMatrix.identity().extractRotation(ctrl.matrixWorld);
        outDir.set(0, 0, -1).applyMatrix4(this.tempMatrix).normalize();
        return true;
      }
    }

    // Skeleton fallback ray from index metacarpal/wrist through index tip
    const joints = h.xrHand.joints;
    const base = joints?.['index-finger-metacarpal']?.visible
      ? joints['index-finger-metacarpal']
      : joints?.['wrist'];
    if (!base || !base.visible) return false;

    base.getWorldPosition(this._vA);
    outOrigin.copy(h.indexPinchPoint);
    this._vB.subVectors(h.indexTip, this._vA);
    if (this._vB.lengthSq() < 0.00001) return false;
    this._vB.normalize();
    h.smoothedRayDir.lerp(this._vB, 0.35).normalize();
    outDir.copy(h.smoothedRayDir);
    return true;
  }

  /**
   * Raycasts each tracked hand against the 3D Tutorial Panel, 3D Info Panel, and 3D Control Dock from up to 8m away.
   * Displays a crisp laser pointer + surface cursor reticle and lets users pinch-to-click
   * NEXT, SKIP, CLOSE, RETURN, SCIENCE, OVERVIEW, SIZE +, SIZE -, PHOTO, LOCK, PAUSE, etc. from far away!
   */
  _processHandRaycasting() {
    const uiTargets = [
      ...(this.spatialTutorial ? this.spatialTutorial.getRaycastTargets() : []),
      ...this.hologramPanel.getRaycastTargets(),
      ...this.spatialDock.getRaycastTargets(),
    ];

    this.camera.getWorldPosition(this._camPos);

    for (const h of this.hands) {
      h.rayOverUI = false;
      h.rayHitButton = null;

      // Don't display UI pointer ray while actively holding a planet, moving system, or zooming
      if (
        !h.tracked ||
        !uiTargets.length ||
        h.grabMode !== 'none' ||
        h.isMiddlePinching ||
        this.twoHandZoom.active
      ) {
        h.handRayLine.visible = false;
        h.handCursorGroup.visible = false;
        continue;
      }

      if (!this._computeHandPointerRay(h, this._rayOrigin, this._rayDir)) {
        h.handRayLine.visible = false;
        h.handCursorGroup.visible = false;
        continue;
      }

      this.raycaster.ray.origin.copy(this._rayOrigin);
      this.raycaster.ray.direction.copy(this._rayDir);

      const hits = this.raycaster.intersectObjects(uiTargets, false);
      if (!hits.length) {
        h.handRayLine.visible = false;
        h.handCursorGroup.visible = false;
        continue;
      }

      // Prefer a button hit if ray intersects both a button plane and the backing glass at similar depth
      const btnHit = hits.find(
        (hit) =>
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
        if (kind === 'tutorialButton' && this.spatialTutorial) {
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
    while (samples.length > 2 && now - samples[0].t > 140) {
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
      if (newest.t - b.t > 110) continue;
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
    this._setStatus(`${rec.data.name.toUpperCase()} PINNED ON LEFT · POINT AT PANEL & PINCH TO CLOSE`);
  }

  _notifyAreaLocked() {
    const now = performance.now();
    if (now - this.lastLockHintAt < 900) return;
    this.lastLockHintAt = now;
    this.solarSystem.pulseLockedFeedback();
    this._setStatus('SOLAR SYSTEM AREA LOCKED · POINT AT UNLOCK TO MOVE');
  }

  _getControllerHits(ctrlState) {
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
        h.object.userData?.kind === 'tutorialButton' ||
        h.object.userData?.kind === 'panelButton' ||
        h.object.userData?.kind === 'dockButton'
    );
    const hitObj = (btnHit || hits[0]).object;
    const { kind, buttonId, bodyId } = hitObj.userData || {};

    if (kind === 'tutorialButton' && this.spatialTutorial) {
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
      // Poke/click planet selects & ripples ONLY — does NOT open Info UI (only throwing opens UI!)
      this._triggerPlanetPokeSelectOnly(bodyId);
    }
  }

  _onControllerSqueezeStart(ctrlState) {
    ctrlState.squeezing = true;
    ctrlState.controller.getWorldPosition(ctrlState.prevPos);
    ctrlState.throwSamples = [];
    this._recordThrowSample(ctrlState.throwSamples, ctrlState.prevPos);

    const hits = this._getControllerHits(ctrlState);
    const axisHit = hits.find((h) => h.object.userData?.kind === 'axis' || h.object.userData?.kind === 'planet');
    if (axisHit && axisHit.object.userData.bodyId !== 'sun') {
      const id = axisHit.object.userData.bodyId;
      ctrlState.grabMode = 'planet';
      ctrlState.grabbedPlanetId = id;
      this.solarSystem.selectBody(id);
      this.solarSystem.grabPlanet(id);
      if (!this.solarSystem.orbitsPaused) {
        this.callbacks.onAutoLockArea?.();
      }
      this.audio.playGrab(true);
      this._setStatus(`HOLDING ${id.toUpperCase()} — THROW IT AWAY TO OPEN NASA UI`);
    } else {
      if (this.solarSystem.areaLocked) {
        this._notifyAreaLocked();
        return;
      }
      ctrlState.grabMode = 'system';
      this.solarSystem.systemGrabbed = true;
      this.audio.playGrab(false);
      this._setStatus('MOVING SOLAR SYSTEM IN YOUR ROOM');
    }
  }

  _onControllerSqueezeEnd(ctrlState) {
    ctrlState.squeezing = false;
    if (ctrlState.grabMode === 'planet' && ctrlState.grabbedPlanetId) {
      const vel = this._computeThrowVelocity(ctrlState.throwSamples);
      if (vel.length() >= CONTROLLER_THROW_SPEED_THRESHOLD) {
        this._triggerPlanetThrowStick(ctrlState.grabbedPlanetId, vel);
      } else {
        this.solarSystem.releasePlanet(ctrlState.grabbedPlanetId);
        this.audio.playRelease();
      }
      ctrlState.grabbedPlanetId = null;
    } else if (ctrlState.grabMode === 'system') {
      this.solarSystem.systemGrabbed = false;
      this.audio.playRelease();
      if (!this.solarSystem.orbitsPaused) {
        this.callbacks.onAutoLockArea?.();
      }
    }
    ctrlState.grabMode = 'none';
    ctrlState.throwSamples = [];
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

  _refreshSystemGrabFlag() {
    const anySys =
      this.hands.some((x) => x.grabMode === 'system') ||
      this.controllers.some((c) => c.grabMode === 'system');
    this.solarSystem.systemGrabbed = anySys;
  }

  _sampleHand(h, dt) {
    const joints = h.xrHand.joints;
    const wrist = joints?.['wrist'];
    const thumbTip = joints?.['thumb-tip'];
    const indexTip = joints?.['index-finger-tip'];
    const middleTip = joints?.['middle-finger-tip'];

    const hasCoreJoints =
      wrist && wrist.visible &&
      thumbTip && thumbTip.visible &&
      indexTip && indexTip.visible &&
      middleTip && middleTip.visible;

    if (!hasCoreJoints) {
      h.tracked = false;
      h.visGroup.visible = false;
      h.handRayLine.visible = false;
      h.handCursorGroup.visible = false;
      h.lostTime += dt;
      if (h.lostTime > 0.35 && h.grabMode !== 'none') {
        this._releaseHandGrabs(h, true);
      }
      return;
    }

    h.tracked = true;
    h.lostTime = 0;
    h.visGroup.visible = true;

    h.wasIndexPinching = h.isIndexPinching;

    thumbTip.getWorldPosition(h.thumbTip);
    indexTip.getWorldPosition(h.indexTip);
    middleTip.getWorldPosition(h.middleTip);
    wrist.getWorldPosition(h.wristPos);

    h.indexPinchPoint.copy(h.thumbTip).add(h.indexTip).multiplyScalar(0.5);
    h.middlePinchPoint.copy(h.thumbTip).add(h.middleTip).multiplyScalar(0.5);

    const dIndex = h.thumbTip.distanceTo(h.indexTip);
    const dMiddle = h.thumbTip.distanceTo(h.middleTip);

    h.indexPinchStrength = THREE.MathUtils.clamp(1 - (dIndex - 0.02) / 0.055, 0, 1);
    h.middlePinchStrength = THREE.MathUtils.clamp(1 - (dMiddle - 0.02) / 0.055, 0, 1);

    // 1. MIDDLE PINCH detection (zooms ONLY when BOTH hands pinch)
    const middleEngage = dMiddle < 0.029 && dMiddle <= dIndex + 0.008;
    const middleRelease = dMiddle > 0.044;
    if (!h.isMiddlePinching && middleEngage && h.grabMode === 'none') {
      h.isMiddlePinching = true;
    } else if (h.isMiddlePinching && middleRelease) {
      h.isMiddlePinching = false;
    }

    // 2. INDEX PINCH detection (Click UI via raycast, or Grab Planet / Unlocked System)
    const indexEngage = dIndex < 0.027 && !h.isMiddlePinching && dIndex < dMiddle + 0.004;
    const indexRelease = dIndex > 0.040;
    if (!h.isIndexPinching && indexEngage) {
      h.isIndexPinching = true;
    } else if (h.isIndexPinching && indexRelease) {
      h.isIndexPinching = false;
      h.consumedPinchForUI = false;
    }

    // 3. FIST / PALM GRAB detection
    const ringTip = joints?.['ring-finger-tip'];
    const pinkyTip = joints?.['pinky-finger-tip'];
    const palmRef = joints?.['middle-finger-metacarpal'] || wrist;
    let isFist = false;
    if (ringTip?.visible && pinkyTip?.visible && palmRef?.visible) {
      palmRef.getWorldPosition(this._vA);
      const dI = h.indexTip.distanceTo(this._vA);
      const dM = h.middleTip.distanceTo(this._vA);
      ringTip.getWorldPosition(this._vB);
      pinkyTip.getWorldPosition(this._vC);
      const dR = this._vB.distanceTo(this._vA);
      const dP = this._vC.distanceTo(this._vA);
      const avgCurl = (dI + dM + dR + dP) * 0.25;
      const fistThresh = h.isFistGrabbing ? 0.088 : 0.068;
      isFist = avgCurl < fistThresh && !h.isMiddlePinching;
    }
    h.isFistGrabbing = isFist;

    this._updateHandVisuals(h, joints);
  }

  _updateHandVisuals(h, joints) {
    this.camera.getWorldPosition(this._camPos);

    h.indexTipRing.position.copy(h.indexTip);
    h.indexTipRing.lookAt(this._camPos);
    const pokeScale = h.isIndexPinching ? 0.65 : 1.0 + h.indexPinchStrength * 0.25;
    h.indexTipRing.scale.setScalar(pokeScale);
    h.indexTipRing.material.color.setHex(
      h.grabMode === 'planet' ? 0xffe0a0 : h.isIndexPinching ? 0x6ce3ff : 0x8cd2ff
    );

    h.middlePinchRing.position.copy(h.middlePinchPoint);
    h.middlePinchRing.lookAt(this._camPos);
    const showMid = h.isMiddlePinching || h.middlePinchStrength > 0.45;
    h.middlePinchRing.material.opacity = this.twoHandZoom.active
      ? 0.96
      : h.isMiddlePinching
      ? 0.52
      : showMid
      ? (h.middlePinchStrength - 0.45) * 0.5
      : 0;
    h.middlePinchRing.scale.setScalar(this.twoHandZoom.active ? 1.55 : h.isMiddlePinching ? 1.15 : 0.9);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < ALL_JOINTS.length; i++) {
      const j = joints[ALL_JOINTS[i]];
      if (j && j.visible) {
        j.getWorldPosition(dummy.position);
        const isTip = ALL_JOINTS[i].endsWith('-tip');
        dummy.scale.setScalar(isTip ? 1.25 : 0.85);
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
      if (ja?.visible && jb?.visible) {
        ja.getWorldPosition(this._vA);
        jb.getWorldPosition(this._vB);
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

  update(dt, elapsed, isInXR) {
    if (!isInXR) {
      this.zoomBeam.visible = false;
      this.scaleSprite.visible = false;
      for (const h of this.hands) {
        h.visGroup.visible = false;
        h.handRayLine.visible = false;
        h.handCursorGroup.visible = false;
      }
      return;
    }

    for (const h of this.hands) {
      this._sampleHand(h, dt);
    }

    // 1. Two-hand middle-pinch zoom ONLY
    this._processTwoHandMiddlePinchZoom();

    // 2. Far-distance Hand Raycasting against 3D Info Panel & 3D Control Dock (runs BEFORE grabs!)
    this._processHandRaycasting();

    // 3. Planet & Solar System Grabs (skipped cleanly if pinch was consumed by raycast UI!)
    this._processGrabs();

    // 4. Close-range direct fingertip pokes (buttons + planet select-only ripple)
    this._processPokes();

    // 5. Quest Touch Plus controller support
    this._processControllers(dt);
  }

  _processTwoHandMiddlePinchZoom() {
    const [h0, h1] = this.hands;
    const bothMiddle = h0.tracked && h1.tracked && h0.isMiddlePinching && h1.isMiddlePinching;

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
    this.zoomBeam.visible = false;
    this.scaleSprite.visible = false;
  }

  _processGrabs() {
    if (this.twoHandZoom.active) return;

    for (const h of this.hands) {
      if (!h.tracked || h.isMiddlePinching) continue;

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
            this._recordThrowSample(h.throwSamples, h.indexPinchPoint);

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
      this._recordThrowSample(h.throwSamples, h.indexPinchPoint);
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
        !h.tracked ||
        h.isMiddlePinching ||
        h.isIndexPinching ||
        h.isFistGrabbing ||
        h.grabMode !== 'none'
      ) {
        continue;
      }

      const tip = h.indexTip;

      // 0. Direct close-range poke on 3D Spatial Tutorial buttons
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
    for (const c of this.controllers) {
      if (!c.isGamepadController) continue;

      const hits = this._getControllerHits(c);
      if (hits.length) {
        const btnHit = hits.find(
          (h) =>
            h.object.userData?.kind === 'tutorialButton' ||
            h.object.userData?.kind === 'panelButton' ||
            h.object.userData?.kind === 'dockButton'
        );
        const u = (btnHit || hits[0]).object.userData;
        if (u?.kind === 'tutorialButton' && this.spatialTutorial) {
          this.spatialTutorial.setButtonHover(u.buttonId);
        } else if (u?.kind === 'panelButton') {
          this.hologramPanel.setButtonHover(u.buttonId);
        } else if (u?.kind === 'dockButton') {
          this.spatialDock.setButtonHover(u.buttonId);
        } else if (u?.kind === 'axis') {
          const r = this.solarSystem.getBodyById(u.bodyId);
          if (r) r.axisHoverLevel = 1.0;
        } else if (u?.kind === 'planet') {
          const r = this.solarSystem.getBodyById(u.bodyId);
          if (r) r.hoverLevel = 1.0;
        }
      }

      const gp = c.inputSource?.gamepad;
      if (gp && gp.axes && gp.axes.length >= 4) {
        const stickY = -gp.axes[3];
        if (Math.abs(stickY) > 0.18) {
          const next = this.solarSystem.targetScale * (1 + stickY * dt * 1.4);
          this.solarSystem.setTargetScale(next);
          this.audio.playZoomPulse(this.solarSystem.getNormalizedScale());
        }
      }

      if (c.squeezing && c.grabMode !== 'none') {
        const curPos = this._vA;
        c.controller.getWorldPosition(curPos);
        const deltaPos = this._vB.subVectors(curPos, c.prevPos);

        if (c.grabMode === 'system' && !this.solarSystem.areaLocked) {
          this.solarSystem.root.position.add(deltaPos);
        } else if (c.grabMode === 'planet' && c.grabbedPlanetId) {
          const rec = this.solarSystem.getBodyById(c.grabbedPlanetId);
          if (rec) {
            rec.mesh.getWorldPosition(this._vC);
            this._vC.add(deltaPos);
            this.solarSystem.updateGrabbedPlanetWorld(c.grabbedPlanetId, this._vC);
            this._recordThrowSample(c.throwSamples, curPos);
          }
        }

        c.prevPos.copy(curPos);
      }
    }
  }
}
