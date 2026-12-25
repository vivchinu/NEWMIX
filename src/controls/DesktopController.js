import * as THREE from 'three';

const DESKTOP_THROW_SPEED_THRESHOLD = 0.36; // Responsive flick-to-throw threshold on desktop

/**
 * DesktopController — Smooth mouse & touch controls mirroring Quest 3 interactions:
 *  - Click planet              -> Select & ripple planet ONLY (does NOT open UI)
 *  - Grab & flick/throw planet -> Planet sticks on the LEFT & opens curved NASA UI Panel on the RIGHT!
 *  - Click 3D panel buttons    -> Raycast click CLOSE, RETURN, OVERVIEW, SCIENCE, SIZE +/-, PHOTO from any distance
 *  - Left-drag open space      -> Orbit camera around the Solar System
 *  - Shift+drag / Right-drag   -> Move Solar System when UNLOCKED (auto-locks when released while playing)
 *  - Mouse wheel / +/- keys    -> Smooth Zoom In / Zoom Out
 */
export class DesktopController {
  constructor(domElement, camera, solarSystem, hologramPanel, audio, callbacks = {}) {
    this.domElement = domElement;
    this.camera = camera;
    this.solarSystem = solarSystem;
    this.hologramPanel = hologramPanel;
    this.spatialDock = null;
    this.audio = audio;
    this.callbacks = callbacks;

    this.enabled = true;
    this.raycaster = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();

    this.targetCenter = solarSystem.defaultPosition.clone();
    this.spherical = new THREE.Spherical(2.25, Math.PI * 0.36, 0.42);
    this.targetSpherical = this.spherical.clone();

    this.mode = 'idle'; // 'idle' | 'orbit' | 'grabSystem' | 'grabPlanet'
    this.pointerDownPos = new THREE.Vector2();
    this.prevPointer = new THREE.Vector2();
    this.didDrag = false;
    this.grabbedPlanetId = null;
    this.pendingPlanetClickId = null;
    this.dragPlane = new THREE.Plane();
    this.dragIntersect = new THREE.Vector3();
    this.dragOffset = new THREE.Vector3();
    this.prevWorldHit = new THREE.Vector3();
    this.throwSamples = [];

    this._bindEvents();
    this._applyCamera(1.0);
  }

  setSpatialDock(dock) {
    this.spatialDock = dock;
  }

  _bindEvents() {
    this._onPointerDown = this._handlePointerDown.bind(this);
    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onPointerUp = this._handlePointerUp.bind(this);
    this._onWheel = this._handleWheel.bind(this);
    this._onContextMenu = (e) => e.preventDefault();

    this.domElement.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    this.domElement.addEventListener('wheel', this._onWheel, { passive: false });
    this.domElement.addEventListener('contextmenu', this._onContextMenu);
  }

  _updateNdc(e) {
    const rect = this.domElement.getBoundingClientRect();
    this.ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  _raycastInteractive() {
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const uiTargets = [
      ...(this.spatialDock ? this.spatialDock.getRaycastTargets() : []),
      ...this.hologramPanel.getRaycastTargets(),
    ];
    if (uiTargets.length) {
      const pHits = this.raycaster.intersectObjects(uiTargets, false);
      if (pHits.length) {
        const btnHit = pHits.find(
          (h) => h.object.userData?.kind === 'dockButton' || h.object.userData?.kind === 'panelButton'
        );
        return btnHit || pHits[0];
      }
    }
    const targets = this.solarSystem.getInteractiveMeshes();
    const hits = this.raycaster.intersectObjects(targets, false);
    return hits.length ? hits[0] : null;
  }

  _recordSample(worldPos) {
    const now = performance.now();
    this.throwSamples.push({ t: now, pos: worldPos.clone() });
    while (this.throwSamples.length > 2 && now - this.throwSamples[0].t > 130) {
      this.throwSamples.shift();
    }
  }

  _computeThrowVelocity() {
    const samples = this.throwSamples;
    if (samples.length < 2) return new THREE.Vector3();
    const newest = samples[samples.length - 1];
    let bestVel = new THREE.Vector3();
    let bestSpeed = 0;

    const oldest = samples[0];
    const totalDt = (newest.t - oldest.t) / 1000;
    if (totalDt > 0.015) {
      const avg = newest.pos.clone().sub(oldest.pos).divideScalar(totalDt);
      if (avg.length() > bestSpeed) {
        bestSpeed = avg.length();
        bestVel.copy(avg);
      }
    }

    for (let i = 1; i < samples.length; i++) {
      const a = samples[i - 1];
      const b = samples[i];
      if (newest.t - b.t > 100) continue;
      const dt = (b.t - a.t) / 1000;
      if (dt < 0.008) continue;
      const v = b.pos.clone().sub(a.pos).divideScalar(dt);
      if (v.length() > bestSpeed) {
        bestSpeed = v.length();
        bestVel.copy(v);
      }
    }
    return bestVel;
  }

  _handlePointerDown(e) {
    if (!this.enabled) return;
    this.audio.unlock();
    this._updateNdc(e);
    this.pointerDownPos.set(e.clientX, e.clientY);
    this.prevPointer.set(e.clientX, e.clientY);
    this.didDrag = false;
    this.pendingPlanetClickId = null;
    this.throwSamples = [];

    const hit = this._raycastInteractive();

    // Check 3D Portrait Palm Menu Card button click
    if (hit && hit.object.userData?.kind === 'dockButton' && this.spatialDock) {
      this.spatialDock.triggerButton(hit.object.userData.buttonId);
      this.audio.playButtonClick();
      return;
    }

    // Check 3D Info Panel button click (works from any distance!)
    if (hit && hit.object.userData?.kind === 'panelButton') {
      this.hologramPanel.triggerButton(hit.object.userData.buttonId);
      this.audio.playButtonClick();
      this.callbacks.onPanelButtonUsed?.(hit.object.userData.buttonId);
      return;
    }
    if (hit && (hit.object.userData?.kind === 'panelBody' || hit.object.userData?.kind === 'dockBody')) {
      if (e.button === 0) this.mode = 'orbit';
      return;
    }

    // Grab any planet (from its axis poles OR directly on the planet) -> throw away to open NASA UI!
    if (
      e.button === 0 &&
      !e.shiftKey &&
      hit &&
      (hit.object.userData?.kind === 'axis' || hit.object.userData?.kind === 'planet')
    ) {
      const bodyId = hit.object.userData.bodyId;
      this.pendingPlanetClickId = bodyId;

      if (bodyId !== 'sun') {
        const rec = this.solarSystem.getBodyById(bodyId);
        if (rec) {
          this.mode = 'grabPlanet';
          this.grabbedPlanetId = bodyId;

          const worldCenter = new THREE.Vector3();
          rec.mesh.getWorldPosition(worldCenter);
          const camDir = new THREE.Vector3();
          this.camera.getWorldDirection(camDir);
          this.dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), worldCenter);

          if (this.raycaster.ray.intersectPlane(this.dragPlane, this.dragIntersect)) {
            this.dragOffset.subVectors(worldCenter, this.dragIntersect);
            this._recordSample(worldCenter);
          } else {
            this.dragOffset.set(0, 0, 0);
          }
          return;
        }
      }
    }

    // Right-drag or Shift+left-drag -> Reposition Solar System cleanly (ONLY when area is UNLOCKED!)
    if (e.button === 2 || (e.button === 0 && e.shiftKey)) {
      if (this.solarSystem.areaLocked) {
        this.solarSystem.pulseLockedFeedback();
        this.callbacks.onStatus?.('SOLAR SYSTEM AREA LOCKED · CLICK UNLOCK TO MOVE');
        return;
      }
      this.mode = 'grabSystem';
      this.solarSystem.systemGrabbed = true;
      const camDir = new THREE.Vector3();
      this.camera.getWorldDirection(camDir);
      this.dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), this.solarSystem.root.position);
      if (this.raycaster.ray.intersectPlane(this.dragPlane, this.dragIntersect)) {
        this.prevWorldHit.copy(this.dragIntersect);
      }
      this.domElement.style.cursor = 'grabbing';
      this.audio.playGrab(false);
      this.callbacks.onStatus?.('MOVING SOLAR SYSTEM — RELEASE WHILE PLAYING TO LOCK AREA');
      return;
    }

    if (e.button === 0) {
      this.mode = 'orbit';
    }
  }

  _handlePointerMove(e) {
    if (!this.enabled) return;
    this._updateNdc(e);

    const dx = e.clientX - this.prevPointer.x;
    const dy = e.clientY - this.prevPointer.y;
    const movedPx = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);

    if (movedPx > 6 && !this.didDrag) {
      this.didDrag = true;
      if (this.mode === 'grabPlanet' && this.grabbedPlanetId) {
        this.solarSystem.selectBody(this.grabbedPlanetId);
        const rec = this.solarSystem.grabPlanet(this.grabbedPlanetId);
        if (rec) {
          if (!this.solarSystem.orbitsPaused) {
            this.callbacks.onAutoLockArea?.();
          }
          this.domElement.style.cursor = 'grabbing';
          this.audio.playGrab(true);
          this.callbacks.onStatus?.(
            `HOLDING ${rec.data.name.toUpperCase()} — THROW IT AWAY TO STICK & OPEN NASA INFO`
          );
        }
      }
    }

    if (this.mode === 'orbit') {
      this.targetSpherical.theta -= dx * 0.0062;
      this.targetSpherical.phi = THREE.MathUtils.clamp(
        this.targetSpherical.phi - dy * 0.0055,
        0.22,
        Math.PI - 0.28
      );
      this.prevPointer.set(e.clientX, e.clientY);
      return;
    }

    if (this.mode === 'grabSystem') {
      if (this.solarSystem.areaLocked) return;
      this.raycaster.setFromCamera(this.ndc, this.camera);
      if (this.raycaster.ray.intersectPlane(this.dragPlane, this.dragIntersect)) {
        const delta = this.dragIntersect.clone().sub(this.prevWorldHit);
        this.solarSystem.root.position.add(delta);
        this.prevWorldHit.copy(this.dragIntersect);
      }
      this.prevPointer.set(e.clientX, e.clientY);
      return;
    }

    if (this.mode === 'grabPlanet' && this.grabbedPlanetId && this.didDrag) {
      this.raycaster.setFromCamera(this.ndc, this.camera);
      if (this.raycaster.ray.intersectPlane(this.dragPlane, this.dragIntersect)) {
        const targetWorld = this.dragIntersect.clone().add(this.dragOffset);
        this.solarSystem.updateGrabbedPlanetWorld(this.grabbedPlanetId, targetWorld);
        this._recordSample(targetWorld);
      }
      this.prevPointer.set(e.clientX, e.clientY);
      return;
    }

    // Hover feedback when idle
    const hit = this._raycastInteractive();
    if (hit) {
      const u = hit.object.userData;
      if (u?.kind === 'dockButton' && this.spatialDock) {
        this.spatialDock.setButtonHover(u.buttonId);
        this.domElement.style.cursor = 'pointer';
      } else if (u?.kind === 'panelButton') {
        this.hologramPanel.setButtonHover(u.buttonId);
        this.domElement.style.cursor = 'pointer';
      } else if (u?.kind === 'axis') {
        const rec = this.solarSystem.getBodyById(u.bodyId);
        if (rec) rec.axisHoverLevel = 1.0;
        this.domElement.style.cursor = 'grab';
      } else if (u?.kind === 'planet') {
        const rec = this.solarSystem.getBodyById(u.bodyId);
        if (rec) {
          rec.hoverLevel = 1.0;
          rec.axisHoverLevel = 0.65;
        }
        this.domElement.style.cursor = 'grab';
      }
    } else {
      this.domElement.style.cursor = 'default';
    }
  }

  _handlePointerUp(e) {
    if (!this.enabled) return;

    if (this.mode === 'grabPlanet' && this.grabbedPlanetId) {
      if (!this.didDrag) {
        this.callbacks.onPokePlanet?.(this.grabbedPlanetId);
      } else {
        const vel = this._computeThrowVelocity();
        if (vel.length() >= DESKTOP_THROW_SPEED_THRESHOLD) {
          this.callbacks.onThrowPlanet?.(this.grabbedPlanetId, vel);
        } else {
          this.solarSystem.releasePlanet(this.grabbedPlanetId);
          this.audio.playRelease();
          this.callbacks.onStatus?.('PLANET GLIDING BACK TO ORBIT — FLICK TO THROW & STICK');
        }
      }
      this.grabbedPlanetId = null;
    } else if (this.mode === 'grabSystem') {
      this.solarSystem.systemGrabbed = false;
      this.audio.playRelease();
      if (!this.solarSystem.orbitsPaused) {
        this.callbacks.onAutoLockArea?.();
      }
    } else if (!this.didDrag && this.pendingPlanetClickId) {
      this.callbacks.onPokePlanet?.(this.pendingPlanetClickId);
    } else if (this.mode === 'orbit' && !this.didDrag) {
      this._updateNdc(e);
      const hit = this._raycastInteractive();
      if (hit && (hit.object.userData?.kind === 'planet' || hit.object.userData?.kind === 'axis')) {
        this.callbacks.onPokePlanet?.(hit.object.userData.bodyId);
      } else if (!hit) {
        this.callbacks.onBackgroundClick?.();
      }
    }

    this.mode = 'idle';
    this.pendingPlanetClickId = null;
    this.throwSamples = [];
    this.domElement.style.cursor = 'default';
  }

  _handleWheel(e) {
    if (!this.enabled) return;
    e.preventDefault();
    this.audio.unlock();
    const factor = Math.exp(-e.deltaY * 0.0011);
    const nextScale = this.solarSystem.setTargetScale(this.solarSystem.targetScale * factor);
    this.audio.playZoomPulse(this.solarSystem.getNormalizedScale());
    this.callbacks.onScaleChange?.(nextScale);
  }

  resetView() {
    this.targetSpherical.set(2.25, Math.PI * 0.36, 0.42);
  }

  _applyCamera(alpha) {
    this.spherical.radius = THREE.MathUtils.lerp(this.spherical.radius, this.targetSpherical.radius, alpha);
    this.spherical.phi = THREE.MathUtils.lerp(this.spherical.phi, this.targetSpherical.phi, alpha);
    this.spherical.theta = THREE.MathUtils.lerp(this.spherical.theta, this.targetSpherical.theta, alpha);

    this.targetCenter.lerp(this.solarSystem.root.position, alpha);
    const offset = new THREE.Vector3().setFromSpherical(this.spherical);
    this.camera.position.copy(this.targetCenter).add(offset);
    this.camera.lookAt(this.targetCenter);
  }

  update(dt) {
    if (!this.enabled) return;
    this._applyCamera(Math.min(1, dt * 8.0));
  }
}
