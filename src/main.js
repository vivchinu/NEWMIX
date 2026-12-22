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
      alpha: true, // CRITICAL for Meta Quest 3 Mixed Reality passthrough!
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.xr.enabled = true;
    this.renderer.xr.setReferenceSpaceType('local-floor');
    // Start transparent so CSS room/space backdrop or Quest passthrough shows cleanly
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
      onClose: () => {
        this._highlightPlanetPill(null);
      },
    });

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
              'HAND TRACKING ACTIVE · MIDDLE PINCH: ZOOM · GRAB & THROW PLANET: NASA WINDOW'
            );
          }
        },
        onPlanetPoked: (rec, opened) => {
          this._highlightPlanetPill(opened ? rec.id : null);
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
        onPokePlanet: (bodyId) => this.pokePlanetById(bodyId, true),
        onThrowPlanet: (bodyId, velocity) => this.throwPlanetById(bodyId, velocity),
        onScaleChange: (scale) => this._updateScaleHUD(scale),
        onStatus: (msg) => this.showToast(msg),
      }
    );
  }

  _initUI() {
    this.ui = {
      btnEnterMR: document.getElementById('btn-enter-mr'),
      btnFade: document.getElementById('btn-fade'),
      btnPause: document.getElementById('btn-pause'),
      btnStars: document.getElementById('btn-stars'),
      btnAxes: document.getElementById('btn-axes'),
      btnRoom: document.getElementById('btn-room'),
      btnAudio: document.getElementById('btn-audio'),
      btnReset: document.getElementById('btn-reset'),
      btnGestures: document.getElementById('btn-gestures'),
      gestureCard: document.getElementById('gesture-card'),
      planetDock: document.getElementById('planet-dock'),
      capabilityLabel: document.getElementById('xr-capability-label'),
      scaleReadout: document.getElementById('scale-readout'),
      toast: document.getElementById('status-toast'),
      xrModal: document.getElementById('xr-modal'),
      btnModalClose: document.getElementById('btn-modal-close'),
      btnModalRoom: document.getElementById('btn-modal-room'),
    };

    // Populate quick-inspect planet pills
    this.planetPills = new Map();
    for (const body of CELESTIAL_BODIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'planet-pill';
      btn.dataset.bodyId = body.id;
      btn.innerHTML = `<span class="planet-swatch" style="background:${body.accentHex}"></span>${body.name}`;
      btn.addEventListener('click', () => {
        this.audio.unlock();
        this.pokePlanetById(body.id, true);
      });
      this.ui.planetDock.appendChild(btn);
      this.planetPills.set(body.id, btn);
    }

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

    this.ui.btnFade.addEventListener('click', () => this._handleControlAction('fade'));
    this.ui.btnPause.addEventListener('click', () => this._handleControlAction('pause'));
    this.ui.btnStars.addEventListener('click', () => this._handleControlAction('stars'));
    this.ui.btnAxes.addEventListener('click', () => this._handleControlAction('axes'));
    this.ui.btnAudio.addEventListener('click', () => this._handleControlAction('audio'));
    this.ui.btnReset.addEventListener('click', () => this._handleControlAction('reset'));

    this.ui.btnRoom.addEventListener('click', () => this._toggleRoomPreview());

    this.ui.btnGestures.addEventListener('click', () => {
      const collapsed = this.ui.gestureCard.classList.toggle('collapsed');
      this.ui.btnGestures.classList.toggle('is-active', !collapsed);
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

    // Keyboard shortcuts for quick desktop testing
    window.addEventListener('keydown', (e) => {
      if (e.key === 'f' || e.key === 'F') this._handleControlAction('fade');
      else if (e.key === ' ') {
        e.preventDefault();
        this._handleControlAction('pause');
      } else if (e.key === '+' || e.key === '=') {
        const s = this.solarSystem.setTargetScale(this.solarSystem.targetScale * 1.16);
        this._updateScaleHUD(s);
      } else if (e.key === '-' || e.key === '_') {
        const s = this.solarSystem.setTargetScale(this.solarSystem.targetScale * 0.86);
        this._updateScaleHUD(s);
      } else if (e.key === 'Escape') {
        this.hologramPanel.hide();
        this._highlightPlanetPill(null);
      }
    });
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

    if (actionId === 'fade') {
      const fadingIn = this.cosmos.toggleFade();
      this.audio.playFade(fadingIn);
      const label = fadingIn ? 'Fade Out' : 'Fade In';
      this.ui.btnFade.textContent = label;
      this.ui.btnFade.classList.toggle('is-active', !fadingIn);
      this.spatialDock.setButtonState('fade', label.toUpperCase(), !fadingIn);
      this.showToast(fadingIn ? 'COSMIC FADE-IN — MATERIALIZING SOLAR SYSTEM' : 'COSMIC FADE-OUT — DISSOLVING INTO ROOM');
      return;
    }

    if (actionId === 'pause') {
      const paused = this.solarSystem.togglePause();
      this.audio.playButtonClick();
      this.ui.btnPause.textContent = paused ? 'Resume' : 'Pause';
      this.ui.btnPause.classList.toggle('is-active', paused);
      this.spatialDock.setButtonState('pause', paused ? 'PLAY' : 'PAUSE', paused);
      this.showToast(paused ? 'ORBITS PAUSED — GRAB & INSPECT PLANETS' : 'ORBITS RESUMED');
      return;
    }

    if (actionId === 'stars') {
      const mode = this.cosmos.cycleStarsMode();
      this.audio.playButtonClick();
      const mapLabel = { mr: 'Stars: MR', full: 'Stars: Full', minimal: 'Stars: Min' };
      this.ui.btnStars.textContent = mapLabel[mode];
      this.ui.btnStars.classList.toggle('is-active', mode !== 'minimal');
      this.spatialDock.setButtonState('stars', mapLabel[mode].toUpperCase(), mode !== 'minimal');
      this.showToast(`COSMIC STARFIELD: ${mode.toUpperCase()}`);
      return;
    }

    if (actionId === 'axes') {
      this.solarSystem.showAllAxes = !this.solarSystem.showAllAxes;
      this.audio.playButtonClick();
      this.ui.btnAxes.classList.toggle('is-active', this.solarSystem.showAllAxes);
      this.spatialDock.setButtonState('axes', 'AXES', this.solarSystem.showAllAxes);
      this.showToast(
        this.solarSystem.showAllAxes
          ? 'PLANETARY AXES HIGHLIGHTED — PINCH POLES TO GRAB'
          : 'PLANETARY AXES AUTO-HIGHLIGHT ON HOVER'
      );
      return;
    }

    if (actionId === 'audio') {
      const on = this.audio.toggle();
      this.ui.btnAudio.textContent = on ? 'Audio' : 'Muted';
      this.ui.btnAudio.classList.toggle('is-active', on);
      this.spatialDock.setButtonState('audio', on ? 'AUDIO ON' : 'MUTED', on);
      this.showToast(on ? 'COSMIC SPATIAL AUDIO ENABLED' : 'AUDIO MUTED');
      return;
    }

    if (actionId === 'reset') {
      this.audio.playButtonClick();
      this.solarSystem.resetTransform(this.isInXR);
      if (!this.isInXR) this.desktopControls.resetView();
      if (!this.cosmos.isVisibleTarget()) {
        this.cosmos.fadeIn();
        this.ui.btnFade.textContent = 'Fade Out';
        this.ui.btnFade.classList.remove('is-active');
        this.spatialDock.setButtonState('fade', 'FADE OUT', false);
      }
      this._updateScaleHUD(1.0);
      this.showToast('SOLAR SYSTEM CENTERED & SCALE RESET TO 1.00×');
    }
  }

  pokePlanetById(bodyId, toggleIfSame = true) {
    const rec = this.solarSystem.getBodyById(bodyId);
    if (!rec) return;
    this.solarSystem.triggerPokeEffect(bodyId);
    this.audio.playPoke(rec.index);
    const opened = this.hologramPanel.showForBody(rec, toggleIfSame);
    this._highlightPlanetPill(opened ? rec.id : null);
    if (opened) {
      this.showToast(`NASA OBSERVATORY · ${rec.data.name.toUpperCase()} — ${rec.data.nasaMission}`);
    }
  }

  throwPlanetById(bodyId, velocity) {
    const rec = this.solarSystem.getBodyById(bodyId);
    if (!rec) return;
    const revealWorldPos = this.solarSystem.throwPlanet(bodyId, velocity);
    this.audio.playThrowReveal(rec.index);
    this.hologramPanel.showForBody(rec, false, revealWorldPos);
    this._highlightPlanetPill(rec.id);
    this.showToast(`THREW ${rec.data.name.toUpperCase()} — NASA OBSERVATORY WINDOW OPENED`);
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

      // Ensure 100% transparent clear color so Quest 3 passthrough shows your real room!
      this.scene.background = null;
      this.renderer.setClearColor(0x000000, 0);
      this.cosmos.setXRMode(true);

      // Position solar system cleanly in front of standing/seated user and perform dramatic fade-in!
      this.solarSystem.resetTransform(true);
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

      // 1. Update choreographed cosmic fade-in/fade-out, stars, Milky Way & shooting stars
      const fades = this.cosmos.update(dt, elapsed);
      this.audio.setFadeLevel(fades.master);

      // 2. Update Quest 3 WebXR hand tracking / controller gestures (when in XR)
      this.handTracking.update(dt, elapsed, this.isInXR);

      // 3. Update Desktop camera & pointer controls (when outside XR)
      if (!this.isInXR) {
        this.desktopControls.update(dt);
      }

      // 4. Update NASA Solar System planets, rings, axes, asteroid belt, & poke ripples
      this.solarSystem.update(dt, elapsed, fades, this.camera);

      // Keep scale HUD synced cleanly during smooth lerp
      this._updateScaleHUD(this.solarSystem.currentScale);

      // 5. Update 3D NASA Hologram Observatory Window & floating XR Spatial Control Dock
      this.hologramPanel.update(dt, elapsed, this.camera, fades.master);
      this.spatialDock.update(dt, this.camera, this.isInXR);

      this.renderer.render(this.scene, this.camera);
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__solarApp = new MixedRealitySolarApp();
});
