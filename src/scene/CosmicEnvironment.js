import * as THREE from 'three';

/**
 * CosmicEnvironment — Renders the immersive Mixed Reality cosmos:
 *  - 3,800 spectral twinkling 3D parallax stars (additive-blended for Quest 3 passthrough)
 *  - Near-field floating stardust motes around the user's physical room
 *  - Translucent Milky Way celestial dome (pure black stays transparent in AR passthrough)
 *  - Periodic animated shooting stars arcing across the sky
 *  - Master staggered Fade-In / Fade-Out choreographer for the entire experience
 */
export class CosmicEnvironment {
  constructor(scene, textureLoader) {
    this.scene = scene;
    this.textureLoader = textureLoader;
    this.group = new THREE.Group();
    this.group.name = 'CosmicEnvironment';
    this.scene.add(this.group);

    // Master fade state (starts at 0 so the experience opens with a grand cosmic fade-in!)
    this.targetMasterFade = 1.0;
    this.masterFade = 0.0;
    this.fadeSpeed = 0.78; // ~1.3s smooth choreographed fade transition

    // Stars intensity mode for Mixed Reality comfort:
    // 'mr' (balanced floating stars in your room), 'full' (rich planetarium), 'minimal' (subtle)
    this.starsMode = 'mr';
    this.targetStarIntensity = 0.72;
    this.starIntensity = 0.72;
    this.isInXR = false;

    // Interactive Soft-Black Veil state:
    // Auto-engages softly when inspecting a thrown/selected planet, AND interactively toggleable/adjustable!
    this.softBlackMode = 'auto'; // 'auto' | 'on' | 'off'
    this.focusDimActive = false;
    this.softBlackStrength = 0.62; // soft cinema dark veil opacity (0..0.82)
    this.currentSoftBlack = 0.0;
    this.targetSoftBlack = 0.0;

    this._buildSoftBlackVeil();
    this._buildStarfield();
    this._buildRoomStardust();
    this._buildMilkyWayVeil();
    this._buildShootingStars();
  }

  /**
   * Builds a gentle semi-transparent soft-black surrounding immersion dome.
   * In Quest 3 MR passthrough, this softly dims the physical room and background
   * solar system into a rich cinema dark veil while keeping the room gently visible
   * and keeping every 3D planet & window fully interactive.
   */
  _buildSoftBlackVeil() {
    const geo = new THREE.SphereGeometry(14, 32, 20);
    this.veilMat = new THREE.MeshBasicMaterial({
      color: 0x03050a,
      transparent: true,
      opacity: 0,
      side: THREE.BackSide,
      depthWrite: false,
    });
    this.veilMesh = new THREE.Mesh(geo, this.veilMat);
    this.veilMesh.name = 'SoftBlackVeil';
    this.veilMesh.position.y = 1.25;
    this.veilMesh.renderOrder = -20;
    this.veilMesh.visible = false;
    this.group.add(this.veilMesh);
  }

  _buildStarfield() {
    const count = 3800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    // Realistic blackbody stellar spectral palette (no neon purple)
    const spectralPalette = [
      new THREE.Color('#cfe4ff'), // O/B blue-white
      new THREE.Color('#eaf3ff'), // A white
      new THREE.Color('#fff9ee'), // F warm white
      new THREE.Color('#ffebc2'), // G solar ivory
      new THREE.Color('#ffd39b'), // K warm amber
      new THREE.Color('#9ad4ff'), // bright blue giant
    ];

    for (let i = 0; i < count; i++) {
      // Distribute across 3D shells around the room (2.4m to 18m) for real parallax in Quest 3
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);

      const shellRoll = Math.random();
      let r;
      if (shellRoll < 0.22) {
        // Near-room immersive stars (keep clear of immediate 2.2m interaction core)
        r = 2.4 + Math.random() * 2.8;
      } else if (shellRoll < 0.65) {
        r = 5.2 + Math.random() * 6.5;
      } else {
        r = 11.7 + Math.random() * 7.5;
      }

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) + 1.25; // centered around standing eye/chest height
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = spectralPalette[Math.floor(Math.random() * spectralPalette.length)];
      const brightness = 0.55 + Math.random() * 0.45;
      colors[i * 3] = c.r * brightness;
      colors[i * 3 + 1] = c.g * brightness;
      colors[i * 3 + 2] = c.b * brightness;

      // Occasional bright hero stars
      sizes[i] = Math.random() < 0.06 ? 3.0 + Math.random() * 2.6 : 1.0 + Math.random() * 1.9;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    this.starMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vTwinkle;

        void main() {
          vColor = color;
          vTwinkle = 0.68 + 0.32 * sin(uTime * (1.2 + fract(aPhase) * 2.4) + aPhase * 12.0);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          float dist = max(1.2, -mvPosition.z);
          gl_PointSize = clamp(aSize * uPixelRatio * (18.0 / dist), 1.5, 16.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vTwinkle;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;
          // Crisp star core + soft diffraction aura
          float core = exp(-d * d * 36.0);
          float halo = exp(-d * d * 8.0) * 0.45;
          float alpha = (core + halo) * vTwinkle * uOpacity;
          gl_FragColor = vec4(vColor * (1.1 + core * 0.5), alpha);
        }
      `,
    });

    this.starField = new THREE.Points(geometry, this.starMaterial);
    this.starField.frustumCulled = false;
    this.group.add(this.starField);
  }

  _buildRoomStardust() {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const cWarm = new THREE.Color('#ffdba4');
    const cCool = new THREE.Color('#9bd8ff');

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const rad = 0.55 + Math.random() * 2.3;
      positions[i * 3] = Math.cos(angle) * rad;
      positions[i * 3 + 1] = 0.35 + Math.random() * 2.1;
      positions[i * 3 + 2] = Math.sin(angle) * rad - 0.85;
      phases[i] = Math.random() * Math.PI * 2;

      const mix = Math.random();
      const c = cWarm.clone().lerp(cCool, mix);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    this.dustMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vColor = color;
          vec3 p = position;
          p.x += sin(uTime * 0.18 + aPhase) * 0.06;
          p.y += cos(uTime * 0.15 + aPhase * 1.7) * 0.05;
          p.z += sin(uTime * 0.12 + aPhase * 2.3) * 0.06;

          vAlpha = 0.32 + 0.38 * sin(uTime * 0.9 + aPhase * 5.0);
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          float dist = max(0.4, -mvPosition.z);
          gl_PointSize = clamp(uPixelRatio * (6.5 / dist), 1.5, 9.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;
          float glow = smoothstep(0.5, 0.0, d);
          glow = glow * glow;
          gl_FragColor = vec4(vColor, glow * vAlpha * uOpacity * 0.65);
        }
      `,
    });

    this.roomDust = new THREE.Points(geometry, this.dustMaterial);
    this.roomDust.frustumCulled = false;
    this.group.add(this.roomDust);
  }

  _buildMilkyWayVeil() {
    const tex = this.textureLoader.load('./textures/stars_milky_way.jpg');
    tex.colorSpace = THREE.SRGBColorSpace;

    const geo = new THREE.SphereGeometry(22, 48, 32);
    this.milkyWayMaterial = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uMap: { value: tex },
        uOpacity: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform float uOpacity;
        varying vec2 vUv;

        void main() {
          vec3 texCol = texture2D(uMap, vUv).rgb;
          // Extract luminance so pure black areas stay 100% transparent in Quest 3 AR passthrough
          float lum = dot(texCol, vec3(0.299, 0.587, 0.114));
          float mask = smoothstep(0.05, 0.42, lum);
          // Warm ivory + subtle stellar blue tint
          vec3 col = texCol * vec3(1.05, 1.04, 1.12);
          float alpha = mask * uOpacity;
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `,
    });

    this.milkyWayMesh = new THREE.Mesh(geo, this.milkyWayMaterial);
    this.milkyWayMesh.rotation.z = THREE.MathUtils.degToRad(34);
    this.milkyWayMesh.position.y = 1.25;
    this.group.add(this.milkyWayMesh);
  }

  _buildShootingStars() {
    this.shootingStars = [];
    const poolSize = 4;

    for (let i = 0; i < poolSize; i++) {
      const points = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)];
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      const colors = new Float32Array([
        1.0, 0.96, 0.88, // bright head
        0.45, 0.78, 1.0, // fading cyan tail
      ]);
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const mat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const line = new THREE.Line(geo, mat);
      line.frustumCulled = false;
      this.group.add(line);

      this.shootingStars.push({
        line,
        mat,
        active: false,
        timer: 1.5 + i * 2.8 + Math.random() * 3.0,
        life: 0,
        duration: 1.1,
        start: new THREE.Vector3(),
        dir: new THREE.Vector3(),
        speed: 14,
        tailLength: 1.6,
      });
    }
  }

  _spawnShootingStar(s) {
    const theta = Math.random() * Math.PI * 2;
    const elev = 0.25 + Math.random() * 0.95; // upper sky hemisphere
    const radius = 8.5 + Math.random() * 6.5;

    s.start.set(
      radius * Math.cos(elev) * Math.cos(theta),
      1.5 + radius * Math.sin(elev),
      radius * Math.cos(elev) * Math.sin(theta)
    );

    // Tangential arcing velocity across the dome
    const tangent = new THREE.Vector3(-Math.sin(theta), -0.25 - Math.random() * 0.35, Math.cos(theta)).normalize();
    if (Math.random() < 0.5) tangent.x *= -1;
    s.dir.copy(tangent);
    s.speed = 9 + Math.random() * 7;
    s.tailLength = 0.9 + Math.random() * 1.1;
    s.duration = 0.85 + Math.random() * 0.65;
    s.life = 0;
    s.active = true;
  }

  setXRMode(inXR) {
    this.isInXR = !!inXR;
  }

  fadeIn() {
    this.targetMasterFade = 1.0;
  }

  /**
   * Fades the solar system smoothly down into a calm, interactive soft-black veil
   * (rather than disappearing completely) so stars whisper and every object stays interactive.
   */
  fadeOut() {
    this.targetMasterFade = 0.22;
  }

  toggleFade() {
    if (this.targetMasterFade > 0.5) {
      this.fadeOut();
      return false;
    }
    this.fadeIn();
    return true;
  }

  isVisibleTarget() {
    return this.targetMasterFade > 0.5;
  }

  /**
   * Automatically engages the soft-black cinema veil when inspecting a thrown/stuck planet.
   */
  setFocusDim(active) {
    this.focusDimActive = !!active;
  }

  cycleSoftBlackMode() {
    const order = ['auto', 'on', 'off'];
    const next = order[(order.indexOf(this.softBlackMode) + 1) % order.length];
    this.softBlackMode = next;
    return this.softBlackMode;
  }

  setSoftBlackStrength(val) {
    this.softBlackStrength = THREE.MathUtils.clamp(val, 0.2, 0.85);
    return this.softBlackStrength;
  }

  setStarsMode(mode) {
    this.starsMode = mode;
    if (mode === 'minimal') {
      this.targetStarIntensity = 0.22;
    } else if (mode === 'full') {
      this.targetStarIntensity = 1.0;
    } else {
      this.starsMode = 'mr';
      this.targetStarIntensity = 0.72;
    }
    return this.starsMode;
  }

  cycleStarsMode() {
    const order = ['mr', 'full', 'minimal'];
    const next = order[(order.indexOf(this.starsMode) + 1) % order.length];
    return this.setStarsMode(next);
  }

  setStarIntensityDirect(val) {
    this.targetStarIntensity = THREE.MathUtils.clamp(val, 0, 1);
  }

  /**
   * Computes smooth staggered fade curves + soft-black background dimming factor
   * so thrown/selected planets shine brightly against the soft-black interactive veil.
   */
  getChoreographedFades() {
    const t = this.masterFade;
    const smooth = (edge0, edge1, x) => {
      const u = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return u * u * (3 - 2 * u);
    };

    // Background dimming when focusing on a stuck/inspected planet in soft-black mode
    const focusSoftDim = this.focusDimActive && this.softBlackMode !== 'off'
      ? THREE.MathUtils.lerp(1.0, 0.28, this.currentSoftBlack / Math.max(0.01, this.softBlackStrength))
      : 1.0;

    return {
      master: t,
      softBlack: this.currentSoftBlack,
      bgDimFactor: focusSoftDim,
      sun: smooth(0.0, 0.45, t),
      orbits: smooth(0.14, 0.65, t),
      planetsBase: smooth(0.18, 0.85, t),
      planetAt: (index, total) => {
        const start = 0.14 + (index / Math.max(1, total)) * 0.28;
        return smooth(start, Math.min(1.0, start + 0.45), t);
      },
      asteroids: smooth(0.32, 0.9, t),
      stars: smooth(0.12, 1.0, t),
    };
  }

  update(dt, elapsed) {
    // Smoothly approach master fade target
    const diff = this.targetMasterFade - this.masterFade;
    if (Math.abs(diff) > 0.0005) {
      this.masterFade += Math.sign(diff) * Math.min(Math.abs(diff), dt * this.fadeSpeed);
    } else {
      this.masterFade = this.targetMasterFade;
    }

    // Compute desired interactive soft-black veil opacity
    const isFadedToSoftBlack = this.targetMasterFade < 0.5;
    if (this.softBlackMode === 'on' || isFadedToSoftBlack) {
      this.targetSoftBlack = isFadedToSoftBlack
        ? Math.max(0.68, this.softBlackStrength)
        : this.softBlackStrength;
    } else if (this.softBlackMode === 'auto' && this.focusDimActive) {
      this.targetSoftBlack = this.softBlackStrength;
    } else {
      this.targetSoftBlack = 0.0;
    }

    this.currentSoftBlack = THREE.MathUtils.lerp(
      this.currentSoftBlack,
      this.targetSoftBlack,
      Math.min(1, dt * 3.4)
    );

    // Apply soft-black immersion dome cleanly (transparent when 0, soft cinema dark veil when active)
    this.veilMesh.visible = this.currentSoftBlack > 0.005;
    this.veilMat.opacity = this.currentSoftBlack;

    this.starIntensity = THREE.MathUtils.lerp(
      this.starIntensity,
      this.targetStarIntensity,
      Math.min(1, dt * 4.0)
    );

    const fades = this.getChoreographedFades();
    // Keep soft twinkling stars alive even when dimmed to soft black so it feels alive & cosmic
    const effectiveStars = Math.max(fades.stars, this.currentSoftBlack * 0.55) * this.starIntensity;

    const milkyWayCap = this.isInXR ? 0.36 : 0.62;

    this.starMaterial.uniforms.uTime.value = elapsed;
    this.starMaterial.uniforms.uOpacity.value = effectiveStars;

    this.dustMaterial.uniforms.uTime.value = elapsed;
    this.dustMaterial.uniforms.uOpacity.value = effectiveStars;

    this.milkyWayMaterial.uniforms.uOpacity.value = effectiveStars * milkyWayCap * (1 - this.currentSoftBlack * 0.35);
    this.milkyWayMesh.rotation.y = elapsed * 0.004;
    this.starField.rotation.y = elapsed * 0.0025;

    // Update shooting stars
    for (const s of this.shootingStars) {
      if (!s.active) {
        s.timer -= dt;
        if (s.timer <= 0 && effectiveStars > 0.22) {
          this._spawnShootingStar(s);
        }
        continue;
      }

      s.life += dt;
      const p = s.life / s.duration;
      if (p >= 1.0) {
        s.active = false;
        s.mat.opacity = 0;
        s.timer = 2.6 + Math.random() * 5.2;
        continue;
      }

      const headDist = s.life * s.speed;
      const head = s.start.clone().addScaledVector(s.dir, headDist);
      const tail = s.start.clone().addScaledVector(s.dir, Math.max(0, headDist - s.tailLength));
      const posAttr = s.line.geometry.attributes.position;
      posAttr.setXYZ(0, head.x, head.y, head.z);
      posAttr.setXYZ(1, tail.x, tail.y, tail.z);
      posAttr.needsUpdate = true;

      const env = Math.sin(p * Math.PI);
      s.mat.opacity = env * effectiveStars * 0.85;
    }

    return fades;
  }
}
