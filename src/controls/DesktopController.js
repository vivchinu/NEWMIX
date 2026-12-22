import * as THREE from 'three';

/**
 * DesktopController — Smooth mouse & touch controls for testing every interaction
 * on Desktop / Mobile when outside a Quest 3 WebXR headset:
 *  - Click planet / Sun        -> Poke planet (ripple + chime + 3D NASA Info Card)
 *  - Drag planet axis handle   -> Grab planet off its orbit & rotate freely in 3D!
 *  - Left-drag background      -> Orbit smoothly around the Solar System
 *  - Right-drag / Shift+drag   -> Grab & rotate / move the entire Solar System
 *  - Mouse wheel / +/- keys    -> Smooth Zoom In / Zoom Out (mirrors middle-pinch zoom)
 */
export class DesktopController {
  constructor(domElement, camera, solarSystem, hologramPanel, audio, callbacks = {}) {
    this.domElement = domElement;
    this.camera = camera;
    this.solarSystem = solarSystem;
    this.hologramPanel = hologramPanel;
    this.audio = audio;
    this.callbacks = callbacks;

    this.enabled = true;
    this.raycaster = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();

    // Spherical orbit camera coordinates relative to SolarSystemRoot
    this.targetCenter = solarSystem.defaultPosition.clone();
    this.spherical = new THREE.Spherical(2.25, Math.PI * 0.36, 0.42);
    this.targetSpherical = this.spherical.clone();

    // Pointer interaction state
    this.mode = 'idle'; // 'idle' | 'orbit' | 'grabSystem' | 'grabPlanet'
    this.pointerDownPos = new THREE.Vector2();
    this.prevPointer = new THREE.Vector2();
    this.didDrag = false;
    this.grabbedPlanetId = null;
    this.dragPlane = new THREE.Plane();
    this.dragIntersect = new THREE.Vector3();
    this.dragOffset = new THREE.Vector3();

    this._bindEvents();
    this._applyCamera(1.0);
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
    const panelBtns = this.hologramPanel.getInteractiveMeshes();
    if (panelBtns.length) {
      const pHits = this.raycaster.intersectObjects(panelBtns, false);
      if (pHits.length) return pHits[0];
    }
    const targets = this.solarSystem.getInteractiveMeshes();
    const hits = this.raycaster.intersectObjects(targets, false);
    return hits.length ? hits[0] : null;
  }

  _handlePointerDown(e) {
    if (!this.enabled) return;
    this.audio.unlock();
    this._updateNdc(e);
    this.pointerDownPos.set(e.clientX, e.clientY);
    this.prevPointer.set(e.clientX, e.clientY);
    this.didDrag = false;

    const hit = this._raycastInteractive();

    // Check 3D Hologram Panel button click first
    if (hit && hit.object.userData?.kind === 'panelButton') {
      this.hologramPanel.triggerButton(hit.object.userData.buttonId);
      this.audio.playButtonClick();
      return;
    }

    // Grab planet from its axis (dragging axis handle OR Alt+drag planet)
    if (
      e.button === 0 &&
      hit &&
      (hit.object.userData?.kind === 'axis' || (e.altKey && hit.object.userData?.kind === 'planet')) &&
      hit.object.userData.bodyId !== 'sun'
    ) {
      const bodyId = hit.object.userData.bodyId;
      const rec = this.solarSystem.grabPlanet(bodyId);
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
        } else {
          this.dragOffset.set(0, 0, 0);
        }

        this.domElement.style.cursor = 'grabbing';
        this.audio.playGrab(true);
        this.callbacks.onStatus?.(`HOLDING ${rec.data.name.toUpperCase()} BY AXIS — DRAG TO INSPECT & SPIN`);
        return;
      }
    }

    // Right-drag or Shift+left-drag -> Grab & Rotate the whole Solar System directly!
    if (e.button === 2 || (e.button === 0 && e.shiftKey)) {
      this.mode = 'grabSystem';
      this.solarSystem.systemGrabbed = true;
      this.domElement.style.cursor = 'grabbing';
      this.audio.playGrab(false);
      this.callbacks.onStatus?.('GRABBING SOLAR SYSTEM — DRAG TO TILT & ROTATE');
      return;
    }

    // Default left-drag -> Smooth orbit around solar system
    if (e.button === 0) {
      this.mode = 'orbit';
    }
  }

  _handlePointerMove(e) {
    if (!this.enabled) return;
    this._updateNdc(e);

    const dx = e.clientX - this.prevPointer.x;
    const dy = e.clientY - this.prevPointer.y;
    if (Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y) > 5) {
      this.didDrag = true;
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
      this.solarSystem.root.rotation.y += dx * 0.007;
      this.solarSystem.root.rotation.x = THREE.MathUtils.clamp(
        this.solarSystem.root.rotation.x + dy * 0.006,
        -1.05,
        1.05
      );
      this.prevPointer.set(e.clientX, e.clientY);
      return;
    }

    if (this.mode === 'grabPlanet' && this.grabbedPlanetId) {
      this.raycaster.setFromCamera(this.ndc, this.camera);
      if (this.raycaster.ray.intersectPlane(this.dragPlane, this.dragIntersect)) {
        const targetWorld = this.dragIntersect.clone().add(this.dragOffset);
        // Also impart silky 3D rotation as you move the planet around!
        const rotY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx * 0.015);
        const rotX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), dy * 0.012);
        const deltaQ = rotY.multiply(rotX);
        this.solarSystem.updateGrabbedPlanetWorld(this.grabbedPlanetId, targetWorld, deltaQ, dx * 0.03);
      }
      this.prevPointer.set(e.clientX, e.clientY);
      return;
    }

    // Hover feedback when idle
    const hit = this._raycastInteractive();
    if (hit) {
      const u = hit.object.userData;
      if (u?.kind === 'panelButton') {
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
        this.domElement.style.cursor = 'pointer';
      }
    } else {
      this.domElement.style.cursor = 'default';
    }
  }

  _handlePointerUp(e) {
    if (!this.enabled) return;

    if (this.mode === 'grabPlanet' && this.grabbedPlanetId) {
      const dx = e.clientX - this.prevPointer.x;
      this.solarSystem.releasePlanet(this.grabbedPlanetId, dx * 0.14);
      this.grabbedPlanetId = null;
      this.audio.playRelease();
      this.callbacks.onStatus?.('PLANET GLIDING BACK TO ORBIT');
    } else if (this.mode === 'grabSystem') {
      this.solarSystem.systemGrabbed = false;
      this.audio.playRelease();
    } else if (this.mode === 'orbit' && !this.didDrag) {
      // Crisp single click -> Poke Planet for NASA Hologram Info!
      this._updateNdc(e);
      const hit = this._raycastInteractive();
      if (hit && (hit.object.userData?.kind === 'planet' || hit.object.userData?.kind === 'axis')) {
        const bodyId = hit.object.userData.bodyId;
        this.callbacks.onPokePlanet?.(bodyId);
      }
    }

    this.mode = 'idle';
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
