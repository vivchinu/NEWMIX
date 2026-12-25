import * as THREE from 'three';
import './styles/main.css';
import { CELESTIAL_BODIES } from './data/planetsData.js';
import {
  TUTORIAL_STEPS,
  hasCompletedTutorialBefore,
  markTutorialCompleted,
  getGestureSvgMarkup,
} from './data/tutorialData.js';
import { SpatialAudio } from './audio/SpatialAudio.js';
import { CosmicEnvironment } from './scene/CosmicEnvironment.js';
import { SolarSystemManager } from './scene/SolarSystemBuilder.js';
import { HologramInfoPanel } from './ui/HologramInfoPanel.js';
import { SpatialControlBar } from './ui/SpatialControlBar.js';
import { SpatialTutorialPanel } from './ui/SpatialTutorialPanel.js';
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

    // Splash & Interactive Tutorial session state
    this.splashVisible = true;
    this.alreadyCompletedTutorial = hasCompletedTutorialBefore();
    this.tutorialActive = false;
    this.tutorialStepIndex = 0;
    this.tutorialCompletedSteps = new Set();
    this.launchXRTutorialPreference = !this.alreadyCompletedTutorial;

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

    this.spatialTutorial = new SpatialTutorialPanel(this.scene, {
      onPrev: () => this.prevTutorialStep(),
      onNext: () => this.nextTutorialStep(),
      onSkip: () => this.skipTutorial(),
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
        onTwoHandZoom: () => {
          this._markTutorialGestureCompleted('zoom');
        },
        onPanelButtonUsed: () => {
          this._markTutorialGestureCompleted('raycast');
        },
        onAutoLockArea: () => {
          this._autoLockArea();
        },
        onStatusText: (txt) => {
          if (!this.isInXR) this.showToast(txt);
        },
      }
    );
    this.handTracking.setSpatialTutorial(this.spatialTutorial);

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
        onPanelButtonUsed: () => this._markTutorialGestureCompleted('raycast'),
        onAutoLockArea: () => this._autoLockArea(),
        onScaleChange: (scale) => {
          this._updateScaleHUD(scale);
          this._markTutorialGestureCompleted('zoom');
        },
        onStatus: (msg) => this.showToast(msg),
      }
    );
    // Keep desktop orbit paused cleanly while Splash Screen is visible
    this.desktopControls.enabled = false;
  }

  _initUI() {
    this.ui = {
      // Splash Screen elements
      splashScreen: document.getElementById('splash-screen'),
      btnSplashPrimary: document.getElementById('btn-splash-primary'),
      btnSplashSkip: document.getElementById('btn-splash-skip'),
      btnSplashMR: document.getElementById('btn-splash-mr'),
      splashXrStatus: document.getElementById('splash-xr-status'),
      splashXrDot: document.getElementById('splash-xr-dot'),
      splashDoneTag: document.getElementById('splash-done-tag'),

      // Top HUD & Control Capsule
      btnEnterMR: document.getElementById('btn-enter-mr'),
      btnLock: document.getElementById('btn-lock'),
      btnPause: document.getElementById('btn-pause'),
      btnFade: document.getElementById('btn-fade'),
      btnStars: document.getElementById('btn-stars'),
      btnRoom: document.getElementById('btn-room'),
      btnAudio: document.getElementById('btn-audio'),
      btnReset: document.getElementById('btn-reset'),
      btnTutorial: document.getElementById('btn-tutorial'),

      // Interactive 2D Tutorial Coach Card
      tutorialCoach: document.getElementById('tutorial-coach'),
      tutStepLabel: document.getElementById('tut-step-label'),
      tutProgressBars: document.getElementById('tut-progress-bars'),
      btnTutSkipTop: document.getElementById('btn-tut-skip-top'),
      tutTitle: document.getElementById('tut-title'),
      tutDoneBadge: document.getElementById('tut-done-badge'),
      tutGestureName: document.getElementById('tut-gesture-name'),
      tutSvgStage: document.getElementById('tut-svg-stage'),
      tutWhatToMake: document.getElementById('tut-what-to-make'),
      tutHowItProceeds: document.getElementById('tut-how-it-proceeds'),
      tutDesktopHint: document.getElementById('tut-desktop-hint'),
      btnTutPrev: document.getElementById('btn-tut-prev'),
      btnTutSkip: document.getElementById('btn-tut-skip'),
      btnTutNext: document.getElementById('btn-tut-next'),

      // Bottom Planet Dock & Paused Size Controls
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

    // Build tutorial progress bars once
    this.tutBars = [];
    for (let i = 0; i < TUTORIAL_STEPS.length; i++) {
      const bar = document.createElement('span');
      bar.className = 'tut-bar';
      this.ui.tutProgressBars.appendChild(bar);
      this.tutBars.push(bar);
    }

    // Configure Splash Screen labels & skip fast-path for returning users
    this._refreshSplashButtons();

    this.ui.btnSplashPrimary.addEventListener('click', () => {
      if (this.arSupported || this.vrSupported) {
        this._dismissSplash({
          startTutorial: !this.alreadyCompletedTutorial,
          enterMR: true,
        });
      } else if (this.alreadyCompletedTutorial) {
        this._dismissSplash({ startTutorial: false, enterMR: false });
      } else {
        this._dismissSplash({ startTutorial: true, enterMR: false });
      }
    });

    this.ui.btnSplashSkip.addEventListener('click', () => {
      if (this.arSupported || this.vrSupported) {
        if (this.alreadyCompletedTutorial) {
          // Returning Quest 3 user explicitly wants to replay the 3D MR tutorial
          this._dismissSplash({ startTutorial: true, enterMR: true });
        } else {
          // First-time Quest 3 user skips tutorial straight into Mixed Reality
          this.alreadyCompletedTutorial = true;
          markTutorialCompleted();
          this._dismissSplash({ startTutorial: false, enterMR: true });
        }
      } else if (this.alreadyCompletedTutorial) {
        // Returning desktop user clicked "Replay Tutorial"
        this._dismissSplash({ startTutorial: true, enterMR: false });
      } else {
        // Skip Tutorial immediately and enter cleanly on desktop
        this.alreadyCompletedTutorial = true;
        markTutorialCompleted();
        this._dismissSplash({ startTutorial: false, enterMR: false });
      }
    });

    this.ui.btnSplashMR.addEventListener('click', () => {
      this._dismissSplash({
        startTutorial: !this.alreadyCompletedTutorial,
        enterMR: false,
      });
    });

    // Interactive Tutorial Coach buttons
    this.ui.btnTutPrev.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playButtonClick();
      this.prevTutorialStep();
    });
    this.ui.btnTutNext.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playButtonClick();
      this.nextTutorialStep();
    });
    this.ui.btnTutSkip.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playButtonClick();
      this.skipTutorial();
    });
    this.ui.btnTutSkipTop.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playButtonClick();
      this.skipTutorial();
    });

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
    this.btnThrowSelected.className = 'planet-pill is-throw-cta';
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
    this.ui.btnTutorial.addEventListener('click', () => this._handleControlAction('tutorial'));
    this.ui.btnRoom.addEventListener('click', () => this._toggleRoomPreview());

    // Paused per-planet size controls
    this.ui.sizeSlider.addEventListener('input', (e) => {
      this.audio.unlock();
      const val = parseFloat(e.target.value);
      const sel = this.solarSystem.getSelectedBody();
      if (!sel || !this.solarSystem.orbitsPaused) return;
      this.solarSystem.setPlanetScale(sel.id, val);
      this._syncPlanetSizeBar();
      this.hologramPanel.refreshDisplay();
      this._markTutorialGestureCompleted('lock_pause');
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
      if (this.splashVisible) {
        if (e.key === 'Enter') {
          this.ui.btnSplashPrimary.click();
        } else if (e.key === 'Escape') {
          this._dismissSplash({ startTutorial: false, enterMR: false });
        }
        return;
      }

      if (e.key === 'f' || e.key === 'F') this._handleControlAction('fade');
      else if (e.key === 'l' || e.key === 'L') this._handleControlAction('lock');
      else if (e.key === 't' || e.key === 'T') this._handleControlAction('tutorial');
      else if (e.key === ' ') {
        e.preventDefault();
        this._handleControlAction('pause');
      } else if (e.key === '+' || e.key === '=') {
        if (this.solarSystem.orbitsPaused && this.solarSystem.getSelectedBody()) {
          this._handleControlAction('size_up');
        } else {
          const s = this.solarSystem.setTargetScale(this.solarSystem.targetScale * 1.16);
          this._updateScaleHUD(s);
          this._markTutorialGestureCompleted('zoom');
        }
      } else if (e.key === '-' || e.key === '_') {
        if (this.solarSystem.orbitsPaused && this.solarSystem.getSelectedBody()) {
          this._handleControlAction('size_down');
        } else {
          const s = this.solarSystem.setTargetScale(this.solarSystem.targetScale * 0.86);
          this._updateScaleHUD(s);
          this._markTutorialGestureCompleted('zoom');
        }
      } else if (e.key === 'Escape') {
        if (this.hologramPanel.isOpen) {
          const curId = this.hologramPanel.activeRecord?.id || null;
          this.hologramPanel.hide();
          this.solarSystem.returnStuckPlanet(curId);
          this.solarSystem.setFocusedBody(null);
          this._highlightPlanetPill(this.solarSystem.orbitsPaused ? this.solarSystem.selectedBodyId : null);
        } else if (this.tutorialActive) {
          this.skipTutorial();
        }
      }
    });
  }

  _refreshSplashButtons() {
    const hasXR = this.arSupported || this.vrSupported;
    this.ui.splashDoneTag.classList.toggle('hidden', !this.alreadyCompletedTutorial);

    if (hasXR) {
      this.ui.btnSplashPrimary.textContent = this.alreadyCompletedTutorial
        ? 'Enter Mixed Reality (Skip)'
        : 'Enter MR With Tutorial';
      this.ui.btnSplashSkip.textContent = this.alreadyCompletedTutorial
        ? 'Replay MR Tutorial'
        : 'Skip Tutorial & Enter MR';
      this.ui.btnSplashMR.textContent = 'Desktop Preview';
      this.ui.btnSplashMR.classList.remove('hidden');
    } else if (this.alreadyCompletedTutorial) {
      this.ui.btnSplashPrimary.textContent = 'Enter Solar System (Skip)';
      this.ui.btnSplashSkip.textContent = 'Replay Tutorial';
      this.ui.btnSplashMR.classList.add('hidden');
    } else {
      this.ui.btnSplashPrimary.textContent = 'Start With Tutorial';
      this.ui.btnSplashSkip.textContent = 'Skip Tutorial';
      this.ui.btnSplashMR.classList.add('hidden');
    }
  }

  _dismissSplash({ startTutorial = true, enterMR = false } = {}) {
    if (!this.splashVisible) return;
    this.splashVisible = false;
    this.audio.unlock();
    this.audio.playFade(true);

    this.ui.splashScreen.classList.add('is-dismissed');
    document.body.classList.remove('splash-active');
    setTimeout(() => {
      this.ui.splashScreen.classList.add('hidden');
    }, 620);

    this.launchXRTutorialPreference = !!startTutorial;

    if (enterMR && (this.arSupported || this.vrSupported)) {
      this._launchXRSession();
      return;
    }

    this.desktopControls.enabled = true;
    if (startTutorial) {
      this.startTutorial(true);
    } else {
      this.showToast('SOLAR SYSTEM READY · THROW ANY PLANET TO INSPECT NASA DATA');
    }
  }

  /* ==========================================================================
     INTERACTIVE MIXED REALITY & DESKTOP TUTORIAL SESSION
     ========================================================================== */

  startTutorial(resetStep = true) {
    this.tutorialActive = true;
    if (resetStep) {
      this.tutorialStepIndex = 0;
    }
    this._syncTutorialUI();
    this.showToast('TUTORIAL STARTED · PRACTICE EACH GESTURE OR TAP SKIP ANYTIME');
  }

  prevTutorialStep() {
    if (!this.tutorialActive || this.tutorialStepIndex <= 0) return;
    this.tutorialStepIndex -= 1;
    this._syncTutorialUI();
  }

  nextTutorialStep() {
    if (!this.tutorialActive) return;
    if (this.tutorialStepIndex >= TUTORIAL_STEPS.length - 1) {
      this._finishTutorial(false);
      return;
    }
    this.tutorialStepIndex += 1;
    this._syncTutorialUI();
  }

  skipTutorial() {
    this._finishTutorial(true);
  }

  _finishTutorial(skipped = false) {
    this.tutorialActive = false;
    this.alreadyCompletedTutorial = true;
    markTutorialCompleted();
    this._syncTutorialUI();
    this.showToast(
      skipped
        ? 'TUTORIAL SKIPPED · REOPEN ANYTIME VIA TUTORIAL BUTTON'
        : 'TUTORIAL COMPLETE · ENJOY THE MIXED REALITY SOLAR SYSTEM'
    );
  }

  _markTutorialGestureCompleted(stepId) {
    if (!this.tutorialActive) return;
    const isNew = !this.tutorialCompletedSteps.has(stepId);
    this.tutorialCompletedSteps.add(stepId);
    const currentStep = TUTORIAL_STEPS[this.tutorialStepIndex];
    if (isNew && currentStep?.id === stepId) {
      this.audio.playPoke(3);
      this.showToast(`STEP 0${currentStep.number} COMPLETE ✓ · TAP NEXT TO CONTINUE`);
    }
    this._syncTutorialUI();
  }

  _syncTutorialUI() {
    const step = TUTORIAL_STEPS[this.tutorialStepIndex];
    const isDone = this.tutorialCompletedSteps.has(step.id);
    const isLast = this.tutorialStepIndex === TUTORIAL_STEPS.length - 1;

    // Sync desktop HUD toggle state & 3D Quest dock button state
    this.ui.btnTutorial.classList.toggle('is-tutorial-open', this.tutorialActive);
    this.spatialDock.setButtonState('tutorial', this.tutorialActive ? 'TUTORIAL ON' : 'TUTORIAL', this.tutorialActive);

    // Sync 3D Curved Quest 3 SpatialTutorialPanel
    this.spatialTutorial.syncState({
      isOpen: this.tutorialActive,
      stepIndex: this.tutorialStepIndex,
      completedSteps: this.tutorialCompletedSteps,
      alreadyCompletedBefore: this.alreadyCompletedTutorial,
    });

    // Sync 2D Desktop Tutorial Coach Card
    this.ui.tutorialCoach.classList.toggle('hidden', !this.tutorialActive || this.isInXR);
    if (!this.tutorialActive) return;

    this.ui.tutStepLabel.textContent = `STEP 0${step.number} / 0${TUTORIAL_STEPS.length}`;
    this.ui.tutTitle.textContent = step.title;
    this.ui.tutGestureName.textContent = step.gestureName;
    this.ui.tutWhatToMake.textContent = step.whatToMake;
    this.ui.tutHowItProceeds.textContent = step.howItProceeds;
    this.ui.tutDesktopHint.textContent = step.desktopHint;
    this.ui.tutDoneBadge.classList.toggle('hidden', !isDone);

    // Render animated hand-gesture SVG diagram
    if (this.ui.tutSvgStage.dataset.gestureType !== step.gestureType) {
      this.ui.tutSvgStage.dataset.gestureType = step.gestureType;
      this.ui.tutSvgStage.innerHTML = getGestureSvgMarkup(step.gestureType);
    }

    // Update progress bars
    this.tutBars.forEach((bar, idx) => {
      const s = TUTORIAL_STEPS[idx];
      bar.classList.toggle('is-current', idx === this.tutorialStepIndex);
      bar.classList.toggle('is-done', this.tutorialCompletedSteps.has(s.id));
    });

    // Update buttons & returning-user Skip copy
    this.ui.btnTutPrev.disabled = this.tutorialStepIndex === 0;
    this.ui.btnTutNext.textContent = isLast ? 'Start Exploring ✓' : 'Next →';
    this.ui.btnTutSkipTop.textContent = this.alreadyCompletedTutorial ? 'Skip (Done)' : 'Skip Tutorial';
    this.ui.btnTutSkip.textContent = this.alreadyCompletedTutorial ? 'Skip (Already Done)' : 'Skip';
  }

  _syncLockUI() {
    const locked = this.solarSystem.areaLocked;
    this.ui.btnLock.textContent = locked ? 'Locked' : 'Unlocked';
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
      this._markTutorialGestureCompleted('lock_pause');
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

    if (actionId === 'tutorial') {
      this.audio.playButtonClick();
      if (this.tutorialActive) {
        this.skipTutorial();
      } else {
        this.startTutorial(true);
      }
      return;
    }

    if (actionId === 'lock') {
      const locked = this.solarSystem.toggleAreaLock();
      this.audio.playButtonClick();
      this._syncLockUI();
      this._markTutorialGestureCompleted('lock_pause');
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
      const label = fadingIn ? 'Fade' : 'Reveal';
      this.ui.btnFade.textContent = label;
      this.ui.btnFade.classList.toggle('is-active', !fadingIn);
      this.spatialDock.setButtonState('fade', fadingIn ? 'FADE OUT' : 'FADE IN', !fadingIn);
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
      this._markTutorialGestureCompleted('lock_pause');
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
        this.ui.btnFade.textContent = 'Fade';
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
    this._markTutorialGestureCompleted('throw');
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
    this.ui.scaleReadout.textContent = `${scale.toFixed(2)}×`;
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
      this.ui.capabilityLabel.textContent = 'Desktop Preview · Open on Quest 3 for MR';
      this.ui.splashXrStatus.textContent = 'Desktop 3D Preview Ready · Open in Meta Quest Browser for MR';
      this.ui.btnEnterMR.classList.add('xr-unavailable');
      this._refreshSplashButtons();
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
      this.ui.splashXrStatus.textContent = 'Meta Quest 3 Passthrough + Hand Tracking Detected';
      this.ui.splashXrDot.classList.add('is-ready');
      this.ui.btnEnterMR.textContent = 'Enter Mixed Reality';
      this.ui.btnEnterMR.classList.remove('xr-unavailable');
    } else if (this.vrSupported) {
      this.ui.capabilityLabel.textContent = 'WebXR Headset Detected (VR + Hands)';
      this.ui.splashXrStatus.textContent = 'WebXR Headset + Hand Tracking Ready';
      this.ui.splashXrDot.classList.add('is-ready');
      this.ui.btnEnterMR.textContent = 'Enter WebXR';
      this.ui.btnEnterMR.classList.remove('xr-unavailable');
    } else {
      this.ui.capabilityLabel.textContent = 'Desktop Preview · Open on Quest 3 for MR';
      this.ui.splashXrStatus.textContent = 'Desktop 3D Preview Ready · Open in Meta Quest Browser for MR';
      this.ui.btnEnterMR.classList.add('xr-unavailable');
    }
    this._refreshSplashButtons();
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

      // Automatically surface the 3D Spatial Tutorial inside Quest 3 MR if not yet skipped/completed
      if (this.launchXRTutorialPreference || this.tutorialActive) {
        this.tutorialActive = true;
        this._syncTutorialUI();
      } else {
        this._syncTutorialUI();
      }

      session.addEventListener('end', () => {
        this.xrSession = null;
        this.isInXR = false;
        document.body.classList.remove('in-xr');
        this.desktopControls.enabled = !this.splashVisible;
        this.cosmos.setXRMode(this.roomPreviewEnabled);
        this.ui.btnEnterMR.textContent = this.arSupported ? 'Enter Mixed Reality' : 'Enter WebXR';
        this._syncTutorialUI();
        this.showToast('EXITED MIXED REALITY SESSION');
      });

      await this.renderer.xr.setSession(session);
      this.ui.btnEnterMR.textContent = 'Exit Mixed Reality';
    } catch (err) {
      console.error('WebXR session failed:', err);
      this.desktopControls.enabled = !this.splashVisible;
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
        if (this.splashVisible) {
          // Gentle cinematic slow orbit behind the atmospheric splash screen
          this.desktopControls.targetSpherical.theta += dt * 0.08;
          this.desktopControls._applyCamera(Math.min(1, dt * 4.0));
        } else {
          this.desktopControls.update(dt);
        }
      }

      this.solarSystem.update(dt, elapsed, fades, this.camera);
      this._updateScaleHUD(this.solarSystem.currentScale);

      this.hologramPanel.update(dt, elapsed, this.camera, this.solarSystem, fades.master);
      this.spatialTutorial.update(dt, elapsed, this.camera, this.isInXR, this.hologramPanel.isOpen);
      this.spatialDock.update(dt, this.camera, this.isInXR);

      this.renderer.render(this.scene, this.camera);
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__solarApp = new MixedRealitySolarApp();
});
