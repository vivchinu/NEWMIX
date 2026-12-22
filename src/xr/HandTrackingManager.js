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

// World-space release speed (m/s) needed to count as throwing a planet away
const HAND_THROW_SPEED_THRESHOLD = 0.52;
const CONTROLLER_THROW_SPEED_THRESHOLD = 0.58;

/**
 * HandTrackingManager — Meta Quest 3 WebXR Hand Tracking + Controller Fallback Engine.
 *
 * Gestures (engineered with hysteresis & tracking-loss resilience):
 *  1. MIDDLE PINCH (thumb + middle tip)      -> Zoom In / Zoom Out (1-hand lift/pull OR 2-hand spread/pinch)
 *  2. INDEX PINCH on Planet / Axis Pole      -> Grab Planet smoothly (no rotation) · THROW IT AWAY to open the NASA Info Window!
 *  3. FIST GRIP or INDEX PINCH in open space -> Grab & reposition the whole Solar System smoothly (no pinch rotation)
 *  4. EXTENDED INDEX FINGERTIP POKE          -> Poke any planet for NASA Info Window, or poke 3D dock/panel buttons
 */
export class HandTrackingManager {
  constructor(renderer, scene, camera, solarSystem, hologramPanel, spatialDock, audio, callbacks = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.solarSystem = solarSystem;
    this.hologramPanel = hologramPanel;
    this.spatialDock = spatialDock;
    this.audio = audio;
    this.callbacks = callbacks;

    this.hands = [];
    this.controllers = [];
    this.raycaster = new THREE.Raycaster();
    this.tempMatrix = new THREE.Matrix4();

    // Shared multi-hand zoom state
    this.twoHandZoom = {
      active: false,
      initialDist: 0.25,
      initialScale: 1.0,
    };

    // Shared two-hand solar system translation state (no unintended rotation)
    this.twoHandSystemGrab = {
      active: false,
      prevMid: new THREE.Vector3(),
    };

    this._buildZoomVisuals();

    for (let i = 0; i < 2; i++) {
      this._initHand(i);
      this._initController(i);
    }

    this._vA = new THREE.Vector3();
    this._vB = new THREE.Vector3();
    this._vC = new THREE.Vector3();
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
    this.scaleSprite.scale.set(0.14, 0.052, 1);
    this.scaleSprite.visible = false;
    this.scene.add(this.scaleSprite);
    this.lastRenderedScaleText = '';
  }

  _updateScaleBadge(scale, worldPos, show) {
    this.scaleSprite.visible = show;
    if (!show) return;
    this.scaleSprite.position.copy(worldPos);
    this.scaleSprite.position.y += 0.055;
    this.scaleSpriteMat.opacity = 0.92;

    const text = `ZOOM ${scale.toFixed(2)}×`;
    if (text !== this.lastRenderedScaleText) {
      this.lastRenderedScaleText = text;
      const ctx = this.scaleCtx;
      ctx.clearRect(0, 0, 256, 96);
      ctx.fillStyle = 'rgba(8, 14, 26, 0.84)';
      ctx.strokeStyle = 'rgba(255, 212, 138, 0.85)';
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

    // Index fingertip glowing poke ring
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

    // Middle-pinch glowing zoom reticle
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

    // Delicate constellation skeleton lines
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

    // Tiny luminous starlight joint beads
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
      isMiddlePinching: false,
      isIndexPinching: false,
      isFistGrabbing: false,
      middlePinchStrength: 0,
      indexPinchStrength: 0,
      singleZoomActive: false,
      zoomAnchorPos: new THREE.Vector3(),
      zoomAnchorHeadDist: 0.4,
      zoomAnchorScale: 1.0,
      grabMode: 'none', // 'none' | 'planet' | 'system'
      grabbedPlanetId: null,
      grabOffsetWorld: new THREE.Vector3(),
      prevHandPos: new THREE.Vector3(),
      // Rolling velocity sample buffer (~110ms window) for reliable throw detection!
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
      this._releaseHandGrabs(state, false);
    });

    this.hands.push(state);
  }

  _initController(index) {
    const controller = this.renderer.xr.getController(index);
    this.scene.add(controller);

    const rayGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -2.5),
    ]);
    const rayMat = new THREE.LineBasicMaterial({
      color: 0x8cc9ff,
      transparent: true,
      opacity: 0.45,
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

    controller.addEventListener('selectstart', () => {
      if (!ctrlState.isGamepadController) return;
      this._onControllerTrigger(ctrlState);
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

  _recordThrowSample(samples, worldPos) {
    const now = performance.now();
    samples.push({ t: now, pos: worldPos.clone() });
    // Keep last ~140ms of samples
    while (samples.length > 2 && now - samples[0].t > 140) {
      samples.shift();
    }
  }

  /**
   * Computes peak & trailing throw velocity (m/s) over the recent ~120ms window
   * so brief deceleration right before fingers open still cleanly registers a throw.
   */
  _computeThrowVelocity(samples) {
    if (!samples || samples.length < 2) return new THREE.Vector3();

    const newest = samples[samples.length - 1];
    let bestVel = new THREE.Vector3();
    let bestSpeed = 0;

    // 1. Overall trailing window velocity
    const oldest = samples[0];
    const totalDt = (newest.t - oldest.t) / 1000;
    if (totalDt > 0.015) {
      const avgVel = newest.pos.clone().sub(oldest.pos).divideScalar(totalDt);
      const s = avgVel.length();
      if (s > bestSpeed) {
        bestSpeed = s;
        bestVel.copy(avgVel);
      }
    }

    // 2. Peak 2-sample segment velocity within last 110ms (catches crisp wrist flicks!)
    for (let i = 1; i < samples.length; i++) {
      const a = samples[i - 1];
      const b = samples[i];
      if (newest.t - b.t > 110) continue;
      const segDt = (b.t - a.t) / 1000;
      if (segDt < 0.008) continue;
      const v = b.pos.clone().sub(a.pos).divideScalar(segDt);
      const s = v.length();
      if (s > bestSpeed) {
        bestSpeed = s;
        bestVel.copy(v);
      }
    }

    return bestVel;
  }

  _triggerPlanetThrowReveal(bodyId, worldVelocity) {
    const rec = this.solarSystem.getBodyById(bodyId);
    if (!rec) return;
    const revealWorldPos = this.solarSystem.throwPlanet(bodyId, worldVelocity);
    this.audio.playThrowReveal(rec.index);
    this.hologramPanel.showForBody(rec, false, revealWorldPos);
    this.callbacks.onPlanetPoked?.(rec, true);
    this._setStatus(`THREW ${rec.data.name.toUpperCase()} — NASA OBSERVATORY WINDOW OPEN`);
  }

  _getControllerHits(ctrlState) {
    this.tempMatrix.identity().extractRotation(ctrlState.controller.matrixWorld);
    this.raycaster.ray.origin.setFromMatrixPosition(ctrlState.controller.matrixWorld);
    this.raycaster.ray.direction.set(0, 0, -1).applyMatrix4(this.tempMatrix);

    const targets = [
      ...this.hologramPanel.getInteractiveMeshes(),
      ...this.spatialDock.getInteractiveMeshes(),
      ...this.solarSystem.getInteractiveMeshes(),
    ];
    return this.raycaster.intersectObjects(targets, false);
  }

  _onControllerTrigger(ctrlState) {
    const hits = this._getControllerHits(ctrlState);
    if (!hits.length) return;
    const hitObj = hits[0].object;
    const { kind, buttonId, bodyId } = hitObj.userData || {};

    if (kind === 'panelButton') {
      this.hologramPanel.triggerButton(buttonId);
      this.audio.playButtonClick();
    } else if (kind === 'dockButton') {
      this.spatialDock.triggerButton(buttonId);
      this.audio.playButtonClick();
    } else if (kind === 'planet' || kind === 'axis') {
      this._triggerPlanetPoke(bodyId);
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
      this.solarSystem.grabPlanet(id);
      this.audio.playGrab(true);
      this._setStatus(`HOLDING ${id.toUpperCase()} — THROW IT AWAY TO OPEN NASA INFO`);
    } else {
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
        this._triggerPlanetThrowReveal(ctrlState.grabbedPlanetId, vel);
      } else {
        this.solarSystem.releasePlanet(ctrlState.grabbedPlanetId);
        this.audio.playRelease();
      }
      ctrlState.grabbedPlanetId = null;
    } else if (ctrlState.grabMode === 'system') {
      this.solarSystem.systemGrabbed = false;
      this.audio.playRelease();
    }
    ctrlState.grabMode = 'none';
    ctrlState.throwSamples = [];
  }

  _triggerPlanetPoke(bodyId) {
    const rec = this.solarSystem.getBodyById(bodyId);
    if (!rec) return;
    this.solarSystem.triggerPokeEffect(bodyId);
    this.audio.playPoke(rec.index);
    const opened = this.hologramPanel.showForBody(rec, true);
    this.callbacks.onPlanetPoked?.(rec, opened);
    this._setStatus(
      opened
        ? `NASA OBSERVATORY: ${rec.data.name.toUpperCase()} · POKE BUTTONS OR THROW ANOTHER PLANET`
        : 'MIDDLE PINCH: ZOOM · GRAB & THROW PLANET: NASA WINDOW · POKE: INFO'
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
        this._triggerPlanetThrowReveal(h.grabbedPlanetId, vel);
      } else {
        this.solarSystem.releasePlanet(h.grabbedPlanetId);
        this.audio.playRelease();
      }
      h.grabbedPlanetId = null;
    }
    h.grabMode = 'none';
    h.throwSamples = [];
    h.singleZoomActive = false;
    h.isMiddlePinching = false;
    h.isIndexPinching = false;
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
      h.lostTime += dt;
      if (h.lostTime > 0.35 && (h.grabMode !== 'none' || h.singleZoomActive)) {
        // If user flicked hand fast out of tracking volume while holding a planet, still check throw!
        this._releaseHandGrabs(h, true);
      }
      return;
    }

    h.tracked = true;
    h.lostTime = 0;
    h.visGroup.visible = true;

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

    // 1. MIDDLE PINCH detection (Thumb + Middle Finger) — dedicated Zoom In / Zoom Out
    const middleEngage = dMiddle < 0.029 && dMiddle <= dIndex + 0.008;
    const middleRelease = dMiddle > 0.044;
    if (!h.isMiddlePinching && middleEngage && h.grabMode === 'none') {
      h.isMiddlePinching = true;
    } else if (h.isMiddlePinching && middleRelease) {
      h.isMiddlePinching = false;
    }

    // 2. INDEX PINCH detection (Thumb + Index Finger) — Grab Planet Axis or Move Solar System
    const indexEngage = dIndex < 0.026 && !h.isMiddlePinching && dIndex < dMiddle + 0.003;
    const indexRelease = dIndex > 0.039;
    if (!h.isIndexPinching && indexEngage) {
      h.isIndexPinching = true;
    } else if (h.isIndexPinching && indexRelease) {
      h.isIndexPinching = false;
    }

    // 3. FIST / PALM GRAB detection — Grab & Move Solar System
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
    const showMid = h.isMiddlePinching || h.middlePinchStrength > 0.35;
    h.middlePinchRing.material.opacity = h.isMiddlePinching
      ? 0.95
      : showMid
      ? (h.middlePinchStrength - 0.35) * 0.85
      : 0;
    h.middlePinchRing.scale.setScalar(h.isMiddlePinching ? 1.45 : 0.85 + h.middlePinchStrength * 0.4);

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
      for (const h of this.hands) h.visGroup.visible = false;
      return;
    }

    for (const h of this.hands) {
      this._sampleHand(h, dt);
    }

    this._processMiddlePinchZoom();
    this._processGrabs();
    this._processPokes();
    this._processControllers(dt);
  }

  _processMiddlePinchZoom() {
    const [h0, h1] = this.hands;
    const bothMiddle = h0.tracked && h1.tracked && h0.isMiddlePinching && h1.isMiddlePinching;
    const oneMiddle =
      !bothMiddle &&
      ((h0.tracked && h0.isMiddlePinching) || (h1.tracked && h1.isMiddlePinching));

    this.camera.getWorldPosition(this._camPos);

    if (bothMiddle) {
      h0.singleZoomActive = false;
      h1.singleZoomActive = false;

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

      const posAttr = this.zoomBeam.geometry.attributes.position;
      posAttr.setXYZ(0, h0.middlePinchPoint.x, h0.middlePinchPoint.y, h0.middlePinchPoint.z);
      posAttr.setXYZ(1, h1.middlePinchPoint.x, h1.middlePinchPoint.y, h1.middlePinchPoint.z);
      posAttr.needsUpdate = true;
      this.zoomBeam.visible = true;
      this.zoomBeamMat.opacity = 0.85;

      this._vA.copy(h0.middlePinchPoint).add(h1.middlePinchPoint).multiplyScalar(0.5);
      this._updateScaleBadge(newScale, this._vA, true);
      this._setStatus(`TWO-HAND MIDDLE PINCH ZOOM  ·  ${newScale.toFixed(2)}×`);
      return;
    }

    this.twoHandZoom.active = false;
    this.zoomBeam.visible = false;

    if (oneMiddle) {
      const activeHand = h0.tracked && h0.isMiddlePinching ? h0 : h1;
      const otherHand = activeHand === h0 ? h1 : h0;
      otherHand.singleZoomActive = false;

      const headDist = activeHand.middlePinchPoint.distanceTo(this._camPos);
      if (!activeHand.singleZoomActive) {
        activeHand.singleZoomActive = true;
        activeHand.zoomAnchorPos.copy(activeHand.middlePinchPoint);
        activeHand.zoomAnchorHeadDist = headDist;
        activeHand.zoomAnchorScale = this.solarSystem.targetScale;
        this.audio.playGrab(false);
      }

      const deltaY = activeHand.middlePinchPoint.y - activeHand.zoomAnchorPos.y;
      const deltaPull = activeHand.zoomAnchorHeadDist - headDist;
      const zoomDriver = deltaY * 1.15 + deltaPull * 0.85;
      const newScale = this.solarSystem.setTargetScale(
        activeHand.zoomAnchorScale * Math.exp(zoomDriver * 3.4)
      );
      this.audio.playZoomPulse(this.solarSystem.getNormalizedScale());
      this._updateScaleBadge(newScale, activeHand.middlePinchPoint, true);
      this._setStatus(`MIDDLE PINCH ZOOM  ·  ${newScale.toFixed(2)}×  (MOVE UP/IN TO ZOOM IN)`);
      return;
    }

    h0.singleZoomActive = false;
    h1.singleZoomActive = false;
    this.scaleSprite.visible = false;
  }

  _processGrabs() {
    if (this.twoHandZoom.active) return;

    for (const h of this.hands) {
      if (!h.tracked || h.isMiddlePinching) continue;

      // Hover glow on nearby planet axis poles BEFORE pinching
      const nearAxis = this.solarSystem.findNearestAxisHandle(
        h.indexPinchPoint,
        0.135 * Math.max(0.8, Math.min(1.6, this.solarSystem.currentScale))
      );
      if (nearAxis) {
        nearAxis.record.axisHoverLevel = 1.0;
      }

      const wantsPinchGrab = h.isIndexPinching;
      const wantsFistGrab = h.isFistGrabbing;

      // START GRAB
      if (h.grabMode === 'none' && (wantsPinchGrab || wantsFistGrab)) {
        // Priority 1: Grab a Planet from its Axis Pole or body (no rotation — throw away to open NASA info!)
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
            h.grabOffsetWorld.clampLength(0, chosen.data.radius * this.solarSystem.currentScale * 1.15);
            h.prevHandPos.copy(h.indexPinchPoint);
            h.throwSamples = [];
            this._recordThrowSample(h.throwSamples, h.indexPinchPoint);

            this.solarSystem.grabPlanet(chosen.id);
            this.audio.playGrab(true);
            this._setStatus(`HOLDING ${chosen.data.name.toUpperCase()} — THROW IT AWAY TO OPEN NASA INFO`);
            continue;
          }
        }

        // Priority 2: Grab & reposition the Solar System smoothly (no pinch rotation!)
        const distToSystem = h.wristPos.distanceTo(this.solarSystem.root.position);
        const sysReach = Math.max(1.85, 1.55 * this.solarSystem.currentScale);
        if (distToSystem < sysReach) {
          h.grabMode = 'system';
          const grabPt = wantsFistGrab ? h.wristPos : h.indexPinchPoint;
          h.prevHandPos.copy(grabPt);
          this._refreshSystemGrabFlag();
          this.audio.playGrab(false);
          this._setStatus('SOLAR SYSTEM GRABBED — MOVE FREELY IN YOUR ROOM');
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
          // User threw the planet away -> kinetic comet arc + open immersive NASA Info Window!
          this._triggerPlanetThrowReveal(planetId, vel);
        } else {
          this.solarSystem.releasePlanet(planetId);
          this.audio.playRelease();
          this._setStatus('PLANET RETURNING TO ORBIT · THROW A PLANET TO OPEN NASA INFO');
        }
      } else if (h.grabMode === 'system' && !wantsPinchGrab && !wantsFistGrab) {
        h.grabMode = 'none';
        this._refreshSystemGrabFlag();
        this.audio.playRelease();
      }
    }

    // CONTINUE ACTIVE PLANET GRABS (Pure clean translation — ZERO rotation!)
    for (const h of this.hands) {
      if (!h.tracked || h.grabMode !== 'planet' || !h.grabbedPlanetId) continue;

      const targetWorldPos = this._vA.copy(h.indexPinchPoint).add(h.grabOffsetWorld);
      this.solarSystem.updateGrabbedPlanetWorld(h.grabbedPlanetId, targetWorldPos);
      this._recordThrowSample(h.throwSamples, h.indexPinchPoint);
      h.prevHandPos.copy(h.indexPinchPoint);
    }

    // CONTINUE SOLAR SYSTEM GRAB (Pure smooth translation — ZERO rotation on pinch/grab!)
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

      const panelBtn = this.hologramPanel.checkFingertipPoke(tip);
      if (panelBtn) {
        this.hologramPanel.setButtonHover(panelBtn);
        const key = `panel:${panelBtn}`;
        if (now - h.lastPokeTime > 550 || h.lastPokedKey !== key) {
          h.lastPokeTime = now;
          h.lastPokedKey = key;
          this.hologramPanel.triggerButton(panelBtn);
          this.audio.playButtonClick();
        }
        continue;
      }

      const dockBtn = this.spatialDock.checkFingertipPoke(tip);
      if (dockBtn) {
        this.spatialDock.setButtonHover(dockBtn);
        const key = `dock:${dockBtn}`;
        if (now - h.lastPokeTime > 550 || h.lastPokedKey !== key) {
          h.lastPokeTime = now;
          h.lastPokedKey = key;
          this.spatialDock.triggerButton(dockBtn);
          this.audio.playButtonClick();
        }
        continue;
      }

      const bodyTouch = this.solarSystem.findNearestBodyTouch(tip, 0.036);
      if (bodyTouch) {
        bodyTouch.record.hoverLevel = 1.0;
        const key = `planet:${bodyTouch.record.id}`;
        if (now - h.lastPokeTime > 650 && h.lastPokedKey !== key) {
          h.lastPokeTime = now;
          h.lastPokedKey = key;
          this._triggerPlanetPoke(bodyTouch.record.id);
        } else if (now - h.lastPokeTime > 1200) {
          h.lastPokeTime = now;
          h.lastPokedKey = key;
          this._triggerPlanetPoke(bodyTouch.record.id);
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
        const u = hits[0].object.userData;
        if (u?.kind === 'panelButton') this.hologramPanel.setButtonHover(u.buttonId);
        else if (u?.kind === 'dockButton') this.spatialDock.setButtonHover(u.buttonId);
        else if (u?.kind === 'axis') {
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

        if (c.grabMode === 'system') {
          // Pure translation, zero rotation on grab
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
