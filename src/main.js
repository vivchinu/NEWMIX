import * as THREE from 'three';
import './styles/main.css';
import { CELESTIAL_BODIES } from './data/planetsData.js';
import { SpatialAudio } from './audio/SpatialAudio.js';
import { CosmicEnvironment } from './scene/CosmicEnvironment.js';
import { SolarSystemManager } from './scene/SolarSystemBuilder.js';
import { HologramInfoPanel } from './ui/HologramInfoPanel.js';
import { SpatialControlBar } from './ui/SpatialControlBar.js';
import { HandTrackingManager } from './xr/HandTrackingManager.js';
import { DesktopController } from './controls/DesktopController.js';

class MixedRealitySolarApp {
  constructor() {
    this.container = document.getElementById('xr-canvas-container');
    this.isInXR = false;
    this.xrSession = null;
    this.arSupported = false;
    this.vrSupported = false;
    this.roomPreviewEnabled = false;
    this.toastTimer = null;

    this._initRenderer();
    this._initScene();
    this._initModules();
    this._initUI();
    this._checkXRSupport();
    this._startLoop();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true, // CRITICAL for Meta Quest 3 Mixed Reality passthrough
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.xr.enabled = true;
    this.renderer.xr.setReferenceSpaceType('local-floor');
    this.renderer.setClearColor(0x000000, 0);

    this.container.appendChild(this.renderer.domElement);

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.02,
      80
    );
    this.textureLoader = new THREE.TextureLoader();
  }

  _initModules() {
    this.audio = new SpatialAudio();
    this.cosmos = new CosmicEnvironment(this.scene, this.textureLoader);
    this.solarSystem = new SolarSystemManager(this.scene, this.textureLoader);

    this.hologramPanel = new HologramInfoPanel(this.scene, this.textureLoader, {
      onPhotoCycle: () => {
        this.showToast('NEXT NASA MISSION IMAGE');
      },
      onPlanetSizeDelta: (bodyId, delta) => {
        this._adjustPlanetSizeById(bodyId, delta);
      },
      onClose: (closedId) => {
        this.solarSystem.returnStuckPlanet(closedId);
        this.solarSystem.setFocusedBody(null);
        this._highlightPlanetPill(this.solarSystem.orbitsPaused ? this.solarSystem.selectedBodyId : null);
        this.showToast('PANEL CLOSED · PLANET RETURNED TO ORBIT');
      },
    });
    this.hologramPanel.preloadPhotos(this.solarSystem.bodies);

    this.spatialDock = new SpatialControlBar(this.scene, {
      onAction: (actionId) => this._handleControlAction(actionId),
    });

    this.handTracking = new HandTrackingManager(
      this.renderer,
      this.scene,
      this.camera,
      this.solarSystem,
      this.hologramPanel,
      this.spatialDock,
      this.audio,
      {
        onHandStatus: (active) => {
          if (active) {
            this.spatialDock.setStatusText(
              'HANDS ACTIVE · THROW PLANET: OPEN UI · POINT & PINCH: CLICK / CLOSE UI'
            );
          }
        },
        // Poking a planet selects & ripples ONLY — NEVER opens the Info UI!
        onPlanetSelectedOnly: (rec) => {
          this._onPlanetSelectedOnly(rec);
        },
        // ONLY throwing a planet opens the side-by-side Info UI Panel!
        onPlanetThrown: (rec, landingWorldPos) => {
          this._onPlanetStuckReveal(rec, landingWorldPos);
        },
        onAutoLockArea: () => {
          this._autoLockArea();
        },
        onStatusText: (txt) => {
          if (!this.isInXR) this.showToast(txt);
        },
      }
    );

    this.desktopControls = new DesktopController(
      this.renderer.domElement,
      this.camera,
      this.solarSystem,
      this.hologramPanel,
      this.audio,
      {
        // Clicking / poking a planet selects & ripples ONLY — does NOT open the Info UI!
        onPokePlanet: (bodyId) => this.selectPlanetOnlyById(bodyId),
        // Throwing (flicking) a planet sticks it on the LEFT & opens the Info UI on the RIGHT!
        onThrowPlanet: (bodyId, velocity) => this.throwPlanetById(bodyId, velocity),
        onAutoLockArea: () => this._autoLockArea(),
        onScaleChange: (scale) => this._updateScaleHUD(scale),
        onStatus: (msg) => this.showToast(msg),
      }
    );
  }

  _initUI() {
    this.ui = {
      btnEnterMR: document.getElementById('btn-enter-mr'),
      btnLock: document.getElementById('btn-lock'),
      btnPause: document.getElementById('btn-pause'),
      btnFade: document.getElementById('btn-fade'),
      btnStars: document.getElementById('btn-stars'),
      btnRoom: document.getElementById('btn-room'),
      btnAudio: document.getElementById('btn-audio'),
      btnReset: document.getElementById('btn-reset'),
      btnGestures: document.getElementById('btn-gestures'),
      gestureCard: document.getElementById('gesture-card'),
      planetDock: document.getElementById('planet-dock'),
      planetSizeBar: document.getElementById('planet-size-bar'),
      sizeBarPlanet: document.getElementById('size-bar-planet'),
      sizeBarValue: document.getElementById('size-bar-value'),
      sizeSlider: document.getElementById('planet-size-slider'),
      btnPlanetSmaller: document.getElementById('btn-planet-smaller'),
      btnPlanetLarger: document.getElementById('btn-planet-larger'),
      btnPlanetSizeReset: document.getElementById('btn-planet-size-reset'),
      capabilityLabel: document.getElementById('xr-capability-label'),
      scaleReadout: document.getElementById('scale-readout'),
      toast: document.getElementById('status-toast'),
      xrModal: document.getElementById('xr-modal'),
      btnModalClose: document.getElementById('btn-modal-close'),
      btnModalRoom: document.getElementById('btn-modal-room'),
    };

    // Populate planet selector pills (clicking selects planet ONLY; Throw button simulates throw on desktop!)
    this.planetPills = new Map();
    for (const body of CELESTIAL_BODIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'planet-pill';
      btn.dataset.bodyId = body.id;
      btn.innerHTML = `<span class="planet-swatch" style="background:${body.accentHex}"></span>${body.name}`;
      btn.addEventListener('click', () => {
        this.audio.unlock();
        this.selectPlanetOnlyById(body.id);
      });
      this.ui.planetDock.appendChild(btn);
      this.planetPills.set(body.id, btn);
    }

    // Desktop quick "Throw Selected" button for testing throw-to-open even without a mouse flick
    this.btnThrowSelected = document.createElement('button');
    this.btnThrowSelected.id = 'btn-throw-selected';
    this.btnThrowSelected.type = 'button';
    this.btnThrowSelected.className = 'planet-pill is-selected';
    this.btnThrowSelected.title = 'Throw the selected planet to stick on the left and open its NASA Info Panel';
    this.btnThrowSelected.textContent = 'Throw →';
    this.btnThrowSelected.addEventListener('click', () => {
      this.audio.unlock();
      const targetId =
        this.solarSystem.selectedBodyId && this.solarSystem.selectedBodyId !== 'sun'
          ? this.solarSystem.selectedBodyId
          : 'saturn';
      const camDir = new THREE.Vector3();
      this.camera.getWorldDirection(camDir);
      const throwVel = camDir.multiplyScalar(1.25);
      this.throwPlanetById(targetId, throwVel);
    });
    this.ui.planetDock.appendChild(this.btnThrowSelected);

    this.ui.btnEnterMR.addEventListener('click', () => {
      this.audio.unlock();
      if (this.xrSession) {
        this.xrSession.end();
      } else if (this.arSupported || this.vrSupported) {
        this._launchXRSession();
      } else {
        this.ui.xrModal.classList.add('open');
      }
    });

    this.ui.btnLock.addEventListener('click', () => this._handleControlAction('lock'));
    this.ui.btnPause.addEventListener('click', () => this._handleControlAction('pause'));
    this.ui.btnFade.addEventListener('click', () => this._handleControlAction('fade'));
    this.ui.btnStars.addEventListener('click', () => this._handleControlAction('stars'));
    this.ui.btnAudio.addEventListener('click', () => this._handleControlAction('audio'));
    this.ui.btnReset.addEventListener('click', () => this._handleControlAction('reset'));
    this.ui.btnRoom.addEventListener('click', () => this._toggleRoomPreview());

    this.ui.btnGestures.addEventListener('click', () => {
      const collapsed = this.ui.gestureCard.classList.toggle('collapsed');
      this.ui.btnGestures.classList.toggle('is-active', !collapsed);
    });

    // Paused per-planet size controls
    this.ui.sizeSlider.addEventListener('input', (e) => {
      this.audio.unlock();
      const val = parseFloat(e.target.value);
      const sel = this.solarSystem.getSelectedBody();
      if (!sel || !this.solarSystem.orbitsPaused) return;
      this.solarSystem.setPlanetScale(sel.id, val);
      this._syncPlanetSizeBar();
      this.hologramPanel.refreshDisplay();
    });

    this.ui.btnPlanetSmaller.addEventListener('click', () => {
      this.audio.unlock();
      this._handleControlAction('size_down');
    });
    this.ui.btnPlanetLarger.addEventListener('click', () => {
      this.audio.unlock();
      this._handleControlAction('size_up');
    });
    this.ui.btnPlanetSizeReset.addEventListener('click', () => {
      this.audio.unlock();
      this.solarSystem.resetAllPlanetSizes();
      this.audio.playButtonClick();
      this._syncPlanetSizeBar();
      this.hologramPanel.refreshDisplay();
      this.showToast('ALL PLANET SIZES RESET TO 1.00×');
    });

    this.ui.btnModalClose.addEventListener('click', () => {
      this.ui.xrModal.classList.remove('open');
    });
    this.ui.btnModalRoom.addEventListener('click', () => {
      this.ui.xrModal.classList.remove('open');
      if (!this.roomPreviewEnabled) this._toggleRoomPreview();
    });
    this.ui.xrModal.addEventListener('click', (e) => {
      if (e.target === this.ui.xrModal) this.ui.xrModal.classList.remove('open');
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'f' || e.key === 'F') this._handleControlAction('fade');
      else if (e.key === 'l' || e.key === 'L') this._handleControlAction('lock');
      else if (e.key === ' ') {
        e.preventDefault();
        this._handleControlAction('pause');
      } else if (e.key === '+' || e.key === '=') {
        if (this.solarSystem.orbitsPaused && this.solarSystem.getSelectedBody()) {
          this._handleControlAction('size_up');
        } else {
          const s = this.solarSystem.setTargetScale(this.solarSystem.targetScale * 1.16);
          this._updateScaleHUD(s);
        }
      } else if (e.key === '-' || e.key === '_') {
        if (this.solarSystem.orbitsPaused && this.solarSystem.getSelectedBody()) {
          this._handleControlAction('size_down');
        } else {
          const s = this.solarSystem.setTargetScale(this.solarSystem.targetScale * 0.86);
          this._updateScaleHUD(s);
        }
      } else if (e.key === 'Escape') {
        const curId = this.hologramPanel.activeRecord?.id || null;
        this.hologramPanel.hide();
        this.solarSystem.returnStuckPlanet(curId);
        this.solarSystem.setFocusedBody(null);
        this._highlightPlanetPill(this.solarSystem.orbitsPaused ? this.solarSystem.selectedBodyId : null);
      }
    });
  }

  _syncLockUI() {
    const locked = this.solarSystem.areaLocked;
    this.ui.btnLock.textContent = locked ? 'Area Locked' : 'Unlocked';
    this.ui.btnLock.classList.toggle('is-locked', locked);
    this.spatialDock.setButtonState('lock', locked ? 'LOCKED' : 'UNLOCKED', locked);
  }

  _autoLockArea() {
    if (this.solarSystem.areaLocked) return;
    this.solarSystem.setAreaLocked(true);
    this._syncLockUI();
    this.showToast('SOLAR SYSTEM AREA LOCKED WHILE PLAYING · TAP UNLOCK TO MOVE');
  }

  _syncPlanetSizeBar() {
    const paused = this.solarSystem.orbitsPaused;
    this.ui.planetSizeBar.classList.toggle('hidden', !paused);
    this.hologramPanel.setPausedContext(paused);

    const sel = this.solarSystem.getSelectedBody();
    const canResize = paused && !!sel;
    this.spatialDock.setButtonState('size_up', 'SIZE +', canResize);
    this.spatialDock.setButtonState('size_down', 'SIZE −', canResize);

    if (!paused) return;

    if (sel) {
      const s = sel.targetPlanetScale || 1.0;
      this.ui.sizeBarPlanet.textContent = `${sel.data.name.toUpperCase()} SIZE`;
      this.ui.sizeSlider.disabled = false;
      this.ui.sizeSlider.value = s.toFixed(2);
      this.ui.sizeBarValue.textContent = `${s.toFixed(2)}×`;
      this._highlightPlanetPill(sel.id);
    } else {
      this.ui.sizeBarPlanet.textContent = 'SELECT A PLANET';
      this.ui.sizeSlider.disabled = true;
      this.ui.sizeSlider.value = '1.00';
      this.ui.sizeBarValue.textContent = '1.00×';
    }
  }

  _adjustPlanetSizeById(bodyId, delta) {
    if (!this.solarSystem.orbitsPaused) {
      this.showToast('PAUSE ORBITS FIRST TO INCREASE EACH PLANET’S SIZE');
      return;
    }
    const targetId = bodyId || this.solarSystem.selectedBodyId;
    if (!targetId) {
      this.showToast('SELECT A PLANET FIRST TO RESIZE IT');
      return;
    }
    this.solarSystem.selectBody(targetId);
    const res = this.solarSystem.adjustSelectedPlanetScale(delta);
    if (res) {
      this.audio.playButtonClick();
      this._syncPlanetSizeBar();
      this.hologramPanel.refreshDisplay();
      this.showToast(`${res.record.data.name.toUpperCase()} SIZE  ·  ${res.scale.toFixed(2)}×`);
    }
  }

  _toggleRoomPreview() {
    this.roomPreviewEnabled = !this.roomPreviewEnabled;
    document.body.classList.toggle('room-preview', this.roomPreviewEnabled);
    this.ui.btnRoom.classList.toggle('is-active', this.roomPreviewEnabled);
    this.cosmos.setXRMode(this.roomPreviewEnabled);
    this.showToast(
      this.roomPreviewEnabled
        ? 'ROOM PASSTHROUGH PREVIEW — FLOATING COSMOS IN ROOM'
        : 'DEEP SPACE BACKDROP'
    );
  }

  _handleControlAction(actionId) {
    this.audio.unlock();

    if (actionId === 'lock') {
      const locked = this.solarSystem.toggleAreaLock();
      this.audio.playButtonClick();
      this._syncLockUI();
      this.showToast(
        locked
          ? 'SOLAR SYSTEM AREA LOCKED IN PLACE'
          : 'SOLAR SYSTEM AREA UNLOCKED — GRAB TO REPOSITION'
      );
      return;
    }

    if (actionId === 'fade') {
      const fadingIn = this.cosmos.toggleFade();
      this.audio.playFade(fadingIn);
      const label = fadingIn ? 'Fade Out' : 'Fade In';
      this.ui.btnFade.textContent = label;
      this.ui.btnFade.classList.toggle('is-active', !fadingIn);
      this.spatialDock.setButtonState('fade', label.toUpperCase(), !fadingIn);
      this.showToast(fadingIn ? 'COSMIC FADE-IN' : 'COSMIC FADE-OUT');
      return;
    }

    if (actionId === 'pause') {
      const paused = this.solarSystem.togglePause();
      this.audio.playButtonClick();
      this.ui.btnPause.textContent = paused ? 'Play' : 'Pause';
      this.ui.btnPause.classList.toggle('is-active', paused);
      this.spatialDock.setButtonState('pause', paused ? 'PLAY' : 'PAUSE', paused);

      if (paused && !this.solarSystem.getSelectedBody()) {
        const defaultId = this.hologramPanel.activeRecord?.id || 'earth';
        this.solarSystem.selectBody(defaultId);
      }
      this._syncPlanetSizeBar();
      this.showToast(
        paused
          ? 'PAUSED — POKE OR SELECT ANY PLANET TO INCREASE ITS SIZE'
          : 'ORBITS PLAYING — CUSTOM PLANET SIZES KEPT'
      );
      return;
    }

    if (actionId === 'size_up') {
      this._adjustPlanetSizeById(this.solarSystem.selectedBodyId, 0.25);
      return;
    }

    if (actionId === 'size_down') {
      this._adjustPlanetSizeById(this.solarSystem.selectedBodyId, -0.25);
      return;
    }

    if (actionId === 'stars') {
      const mode = this.cosmos.cycleStarsMode();
      this.audio.playButtonClick();
      const mapLabel = { mr: 'Stars: MR', full: 'Stars: Full', minimal: 'Stars: Min' };
      this.ui.btnStars.textContent = mapLabel[mode];
      this.ui.btnStars.classList.toggle('is-active', mode !== 'minimal');
      this.showToast(`COSMIC STARFIELD: ${mode.toUpperCase()}`);
      return;
    }

    if (actionId === 'audio') {
      const on = this.audio.toggle();
      this.ui.btnAudio.textContent = on ? 'Audio' : 'Muted';
      this.ui.btnAudio.classList.toggle('is-active', on);
      this.showToast(on ? 'CALM COSMIC AUDIO ENABLED' : 'AUDIO MUTED');
      return;
    }

    if (actionId === 'reset') {
      this.audio.playButtonClick();
      this.hologramPanel.hide();
      this.solarSystem.resetTransform(this.isInXR);
      if (!this.isInXR) this.desktopControls.resetView();
      if (!this.cosmos.isVisibleTarget()) {
        this.cosmos.fadeIn();
        this.ui.btnFade.textContent = 'Fade Out';
        this.ui.btnFade.classList.remove('is-active');
        this.spatialDock.setButtonState('fade', 'FADE OUT', false);
      }
      this._syncLockUI();
      this._syncPlanetSizeBar();
      this._updateScaleHUD(1.0);
      this.showToast('SOLAR SYSTEM RESET · AREA UNLOCKED · PLANET SIZES 1.00×');
    }
  }

  /**
   * Poking/selecting a planet ripples & selects it (for pause sizing) WITHOUT opening the Info Panel!
   */
  _onPlanetSelectedOnly(rec) {
    if (!rec) return;
    this.solarSystem.selectBody(rec.id);
    this._syncPlanetSizeBar();
    this._highlightPlanetPill(rec.id);
    this.showToast(
      this.solarSystem.orbitsPaused
        ? `${rec.data.name.toUpperCase()} SELECTED · ADJUST SIZE OR THROW TO OPEN INFO UI`
        : `${rec.data.name.toUpperCase()} SELECTED · THROW PLANET TO OPEN NASA INFO UI`
    );
  }

  selectPlanetOnlyById(bodyId) {
    const rec = this.solarSystem.getBodyById(bodyId);
    if (!rec) return;
    this.solarSystem.triggerPokeEffect(bodyId);
    this.audio.playPoke(rec.index);
    this._onPlanetSelectedOnly(rec);
  }

  /**
   * ONLY throwing a planet opens the curved 3D Info Panel (with planet on LEFT, panel dynamically on RIGHT!).
   */
  _onPlanetStuckReveal(rec, landingWorldPos) {
    this.solarSystem.selectBody(rec.id);
    this.solarSystem.setFocusedBody(rec.id);
    this.hologramPanel.showForBody(rec, false, landingWorldPos);
    this._syncPlanetSizeBar();
    this._highlightPlanetPill(rec.id);
    this.showToast(`${rec.data.name.toUpperCase()} ON LEFT · POINT AT PANEL & CLICK CLOSE ANYTIME`);
  }

  throwPlanetById(bodyId, velocity) {
    const rec = this.solarSystem.getBodyById(bodyId);
    if (!rec || rec.isStar) return;
    const landingWorldPos = this.solarSystem.throwPlanet(bodyId, velocity, this.camera);
    this.audio.playThrowReveal(rec.index);
    this._onPlanetStuckReveal(rec, landingWorldPos);
  }

  _highlightPlanetPill(bodyId) {
    for (const [id, el] of this.planetPills.entries()) {
      el.classList.toggle('is-selected', id === bodyId);
    }
  }

  _updateScaleHUD(scale) {
    this.ui.scaleReadout.textContent = `SCALE ${scale.toFixed(2)}×`;
  }

  showToast(message) {
    if (!this.ui?.toast) return;
    this.ui.toast.textContent = message;
    this.ui.toast.classList.add('visible');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.ui.toast.classList.remove('visible');
    }, 2600);
  }

  async _checkXRSupport() {
    if (!('xr' in navigator)) {
      this.ui.capabilityLabel.textContent = 'Desktop 3D Preview (Open on Quest 3 for MR)';
      this.ui.btnEnterMR.classList.add('xr-unavailable');
      return;
    }

    try {
      this.arSupported = await navigator.xr.isSessionSupported('immersive-ar');
    } catch {
      this.arSupported = false;
    }

    try {
      this.vrSupported = await navigator.xr.isSessionSupported('immersive-vr');
    } catch {
      this.vrSupported = false;
    }

    if (this.arSupported) {
      this.ui.capabilityLabel.textContent = 'Quest 3 Mixed Reality + Hand Tracking Ready';
      this.ui.btnEnterMR.textContent = 'Enter Mixed Reality';
      this.ui.btnEnterMR.classList.remove('xr-unavailable');
    } else if (this.vrSupported) {
      this.ui.capabilityLabel.textContent = 'WebXR Headset Detected (VR + Hands)';
      this.ui.btnEnterMR.textContent = 'Enter WebXR';
      this.ui.btnEnterMR.classList.remove('xr-unavailable');
    } else {
      this.ui.capabilityLabel.textContent = 'Desktop 3D Preview (Open on Quest 3 for MR)';
      this.ui.btnEnterMR.classList.add('xr-unavailable');
    }
  }

  async _launchXRSession() {
    const mode = this.arSupported ? 'immersive-ar' : 'immersive-vr';
    const sessionInit = {
      requiredFeatures: ['local-floor'],
      optionalFeatures: ['hand-tracking', 'bounded-floor', 'hit-test', 'layers'],
    };

    try {
      const session = await navigator.xr.requestSession(mode, sessionInit);
      this.xrSession = session;
      this.isInXR = true;
      document.body.classList.add('in-xr');
      this.desktopControls.enabled = false;

      this.scene.background = null;
      this.renderer.setClearColor(0x000000, 0);
      this.cosmos.setXRMode(true);

      this.solarSystem.resetTransform(true);
      this._syncLockUI();
      this.cosmos.masterFade = 0.0;
      this.cosmos.fadeIn();
      this.audio.playFade(true);

      session.addEventListener('end', () => {
        this.xrSession = null;
        this.isInXR = false;
        document.body.classList.remove('in-xr');
        this.desktopControls.enabled = true;
        this.cosmos.setXRMode(this.roomPreviewEnabled);
        this.ui.btnEnterMR.textContent = this.arSupported ? 'Enter Mixed Reality' : 'Enter WebXR';
        this.showToast('EXITED MIXED REALITY SESSION');
      });

      await this.renderer.xr.setSession(session);
      this.ui.btnEnterMR.textContent = 'Exit Mixed Reality';
    } catch (err) {
      console.error('WebXR session failed:', err);
      this.showToast('COULD NOT START WEBXR — CHECK QUEST HAND TRACKING PERMISSIONS');
    }
  }

  _startLoop() {
    const clock = new THREE.Clock();

    this.renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      const fades = this.cosmos.update(dt, elapsed);
      this.audio.setFadeLevel(fades.master);

      this.handTracking.update(dt, elapsed, this.isInXR);

      if (!this.isInXR) {
        this.desktopControls.update(dt);
      }

      this.solarSystem.update(dt, elapsed, fades, this.camera);
      this._updateScaleHUD(this.solarSystem.currentScale);

      this.hologramPanel.update(dt, elapsed, this.camera, this.solarSystem, fades.master);
      this.spatialDock.update(dt, this.camera, this.isInXR);

      this.renderer.render(this.scene, this.camera);
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__solarApp = new MixedRealitySolarApp();
});
