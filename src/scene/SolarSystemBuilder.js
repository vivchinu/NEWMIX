import * as THREE from 'three';
import { CELESTIAL_BODIES, MOON_DATA } from '../data/planetsData.js';

/**
 * SolarSystemManager — Builds and animates the NASA Mixed Reality Solar System:
 *  - Volumetric animated Sun with NASA photosphere + plasma shader + volumetric corona
 *  - 8 NASA-textured planets with authentic axial tilts, atmospheric Fresnel shaders,
 *    Saturn & Uranus radial-mapped rings, Earth clouds + Moon, Jupiter Galilean moons
 *  - Dedicated grabbable tilted Axis Pole assembly (North/South luminous handles) on every planet
 *  - Detach-from-orbit grabbing, free 3D wrist/axis rotation, orbital return tether, & spin momentum
 *  - Instanced 850-asteroid belt between Mars and Jupiter
 *  - Outer celestial gimbal ring for grabbing & moving the whole solar system
 *  - Expanding holographic poke ripples + full choreographed fade-in/fade-out support
 */
export class SolarSystemManager {
  constructor(scene, textureLoader) {
    this.scene = scene;
    this.textureLoader = textureLoader;

    // Root transform manipulated by whole-system grab, rotation, and middle-pinch zoom
    this.root = new THREE.Group();
    this.root.name = 'SolarSystemRoot';
    this.defaultPosition = new THREE.Vector3(0, 1.24, -1.08);
    this.root.position.copy(this.defaultPosition);
    this.scene.add(this.root);

    // Smooth scale & transform targets
    this.minScale = 0.28;
    this.maxScale = 3.8;
    this.targetScale = 1.0;
    this.currentScale = 1.0;

    this.orbitsPaused = false;
    this.timeScale = 1.0;
    this.systemHovered = false;
    this.systemGrabbed = false;
    this.showAllAxes = false; // subtle by default; brightens on hover or toggle

    // Solar system room-area lock (auto-locks on grab while playing; toggleable via Lock/Unlock button)
    this.areaLocked = false;
    this.lockPulse = 0;

    // Per-planet selection (for individual size scaling when paused) & soft-black focus tracking
    this.selectedBodyId = null;
    this.focusedBodyId = null;

    // Celestial body records
    this.bodies = []; // index 0 = Sun, 1..8 = Mercury..Neptune
    this.bodyMap = new Map();
    this.moonRecord = null;
    this.galileanMoons = [];
    this.ripples = [];

    // Temp vectors/quats to avoid per-frame allocations
    this._tmpVecA = new THREE.Vector3();
    this._tmpVecB = new THREE.Vector3();
    this._tmpQuat = new THREE.Quaternion();
    this._sunWorldPos = new THREE.Vector3();

    this._buildLighting();
    this._buildSystemGrabGimbal();
    this._buildAllBodies();
    this._buildAsteroidBelt();
  }

  _buildLighting() {
    // Real-time directional illumination radiating from the Sun
    this.sunLight = new THREE.PointLight(0xfff4df, 3.6, 0, 0.25);
    this.sunLight.position.set(0, 0, 0);
    this.root.add(this.sunLight);

    // Subtle cosmic ambient fill so night-sides stay legible in MR passthrough
    this.ambientLight = new THREE.HemisphereLight(0xa8c8ff, 0x222938, 0.58);
    this.scene.add(this.ambientLight);
  }

  _buildSystemGrabGimbal() {
    this.gimbalGroup = new THREE.Group();
    this.gimbalGroup.name = 'SolarSystemGrabGimbal';

    const ringRadius = 1.34;
    const pts = [];
    const segs = 160;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * ringRadius, 0, Math.sin(a) * ringRadius));
    }
    const ringGeo = new THREE.BufferGeometry().setFromPoints(pts);
    this.gimbalLineMat = new THREE.LineBasicMaterial({
      color: 0x8cc9ff,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const outerRing = new THREE.LineLoop(ringGeo, this.gimbalLineMat);
    this.gimbalGroup.add(outerRing);

    // Fine degree tick marks around the ecliptic compass
    const tickPts = [];
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const major = i % 9 === 0;
      const r0 = ringRadius - (major ? 0.042 : 0.018);
      const r1 = ringRadius + (major ? 0.022 : 0.008);
      tickPts.push(
        new THREE.Vector3(Math.cos(a) * r0, 0, Math.sin(a) * r0),
        new THREE.Vector3(Math.cos(a) * r1, 0, Math.sin(a) * r1)
      );
    }
    const tickGeo = new THREE.BufferGeometry().setFromPoints(tickPts);
    this.gimbalTickMat = new THREE.LineBasicMaterial({
      color: 0xc2e1ff,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.gimbalGroup.add(new THREE.LineSegments(tickGeo, this.gimbalTickMat));

    // 4 sleek diamond grab indicators along the rim
    this.gimbalDiamonds = [];
    const diamondGeo = new THREE.OctahedronGeometry(0.018, 0);
    this.gimbalDiamondMat = new THREE.MeshBasicMaterial({
      color: 0xffd28a,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const d = new THREE.Mesh(diamondGeo, this.gimbalDiamondMat);
      d.position.set(Math.cos(a) * ringRadius, 0, Math.sin(a) * ringRadius);
      d.scale.set(0.7, 1.35, 0.7);
      this.gimbalGroup.add(d);
      this.gimbalDiamonds.push(d);
    }

    this.root.add(this.gimbalGroup);
  }

  _loadTexture(path) {
    const tex = this.textureLoader.load(path);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  _buildAllBodies() {
    CELESTIAL_BODIES.forEach((data, idx) => {
      if (data.isStar) {
        this._buildSun(data, idx);
      } else {
        this._buildPlanet(data, idx);
      }
    });
  }

  _buildSun(data, index) {
    const unit = new THREE.Group();
    unit.name = 'Body_sun';
    this.root.add(unit);

    const sunTex = this._loadTexture(data.texture);

    // Custom animated photosphere plasma shader using NASA SDO texture
    const sunMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uMap: { value: sunTex },
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPulse: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;

        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormalView = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform float uTime;
        uniform float uOpacity;
        uniform float uPulse;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;

        void main() {
          // Subtle dual-layer convection UV flow
          vec2 uv1 = vec2(fract(vUv.x + uTime * 0.008), vUv.y);
          vec2 uv2 = vec2(fract(vUv.x - uTime * 0.005 + sin(vUv.y * 12.0 + uTime * 0.4) * 0.006), vUv.y);
          vec3 c1 = texture2D(uMap, uv1).rgb;
          vec3 c2 = texture2D(uMap, uv2).rgb;
          vec3 base = mix(c1, c2, 0.35);

          // Hot limb brightening & plasma glow
          float fresnel = pow(1.0 - max(dot(vNormalView, vViewDir), 0.0), 2.4);
          vec3 coronaTint = vec3(1.0, 0.56, 0.14);
          vec3 finalCol = base * (1.28 + uPulse * 0.35) + coronaTint * fresnel * 0.95;

          gl_FragColor = vec4(finalCol, uOpacity);
        }
      `,
    });

    const sunGeo = new THREE.SphereGeometry(data.radius, 56, 42);
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.userData = { bodyId: data.id, kind: 'planet' };
    unit.add(sunMesh);

    // Volumetric radial solar corona sprite (pure additive, blends seamlessly in MR room)
    const coronaTex = this._createRadialGlowTexture([
      [0.0, 'rgba(255, 244, 210, 0.95)'],
      [0.24, 'rgba(255, 178, 72, 0.62)'],
      [0.52, 'rgba(255, 102, 24, 0.24)'],
      [0.82, 'rgba(220, 62, 12, 0.06)'],
      [1.0, 'rgba(0, 0, 0, 0.0)'],
    ]);
    const coronaMat = new THREE.SpriteMaterial({
      map: coronaTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coronaSprite = new THREE.Sprite(coronaMat);
    coronaSprite.scale.setScalar(data.radius * 4.5);
    unit.add(coronaSprite);

    // Outer faint solar wind halo
    const outerCoronaMat = new THREE.SpriteMaterial({
      map: coronaTex,
      color: 0xff9a3c,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const outerCorona = new THREE.Sprite(outerCoronaMat);
    outerCorona.scale.setScalar(data.radius * 7.2);
    unit.add(outerCorona);

    const selRingMat = new THREE.MeshBasicMaterial({
      color: 0xffdea3,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const selectionRing = new THREE.Mesh(
      new THREE.RingGeometry(data.radius * 1.32, data.radius * 1.42, 48),
      selRingMat
    );
    unit.add(selectionRing);

    const record = {
      index,
      id: data.id,
      data,
      isStar: true,
      unit,
      tiltGroup: unit,
      spinGroup: sunMesh,
      mesh: sunMesh,
      sunMat,
      coronaSprite,
      coronaMat,
      outerCorona,
      outerCoronaMat,
      selectionRing,
      selRingMat,
      axisAssembly: null,
      state: 'orbiting',
      hoverLevel: 0,
      axisHoverLevel: 0,
      pokePulse: 0,
      targetPlanetScale: 1.0,
      currentPlanetScale: 1.0,
      orbitAngle: 0,
    };

    this.bodies.push(record);
    this.bodyMap.set(data.id, record);
  }

  _buildPlanet(data, index) {
    // 1. Elliptical / slightly inclined orbit track
    const orbitTiltRad = data.orbitTilt || 0;
    const orbitPts = [];
    const segs = 128;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const x = Math.cos(a) * data.orbitRadius;
      const z = Math.sin(a) * data.orbitRadius;
      const y = Math.sin(a) * data.orbitRadius * Math.sin(orbitTiltRad);
      orbitPts.push(new THREE.Vector3(x, y, z));
    }
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts);
    const orbitMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(data.accentHex).lerp(new THREE.Color('#ffffff'), 0.35),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
    this.root.add(orbitLine);

    // 2. Planet root unit (lives directly under SolarSystemRoot for seamless detaching!)
    const unit = new THREE.Group();
    unit.name = `Body_${data.id}`;
    this.root.add(unit);

    // 3. Axial tilt container (true planetary obliquity!)
    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = THREE.MathUtils.degToRad(data.axialTiltDeg);
    unit.add(tiltGroup);

    // 4. Spin container (rotates around the tilted planetary axis!)
    const spinGroup = new THREE.Group();
    tiltGroup.add(spinGroup);

    const tex = this._loadTexture(data.texture);
    const planetMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: data.id === 'earth' ? 0.62 : 0.82,
      metalness: 0.04,
      transparent: true,
      opacity: 0,
    });

    // Subtle Earth city lights on night side via emissive map
    if (data.nightTexture) {
      const nightTex = this._loadTexture(data.nightTexture);
      planetMat.emissiveMap = nightTex;
      planetMat.emissive = new THREE.Color(0xffcc88);
      planetMat.emissiveIntensity = 0.28;
    }

    const sphereGeo = new THREE.SphereGeometry(data.radius, 48, 36);
    const mesh = new THREE.Mesh(sphereGeo, planetMat);
    mesh.userData = { bodyId: data.id, kind: 'planet' };
    spinGroup.add(mesh);

    // Optional rotating cloud layer (Earth)
    let cloudsMesh = null;
    let cloudsMat = null;
    if (data.cloudsTexture) {
      const cloudTex = this._loadTexture(data.cloudsTexture);
      cloudsMat = new THREE.MeshStandardMaterial({
        map: cloudTex,
        alphaMap: cloudTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        roughness: 0.9,
      });
      cloudsMesh = new THREE.Mesh(
        new THREE.SphereGeometry(data.radius * 1.018, 40, 28),
        cloudsMat
      );
      spinGroup.add(cloudsMesh);
    }

    // Optional Atmospheric Fresnel Scattering Rim Shader
    let atmoMesh = null;
    let atmoMat = null;
    if (data.atmosphereColor) {
      atmoMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        uniforms: {
          uColor: { value: new THREE.Color(data.atmosphereColor) },
          uSunWorldPos: { value: new THREE.Vector3() },
          uOpacity: { value: 0 },
          uIntensity: { value: data.atmosphereIntensity || 0.45 },
        },
        vertexShader: /* glsl */ `
          varying vec3 vWorldNormal;
          varying vec3 vWorldPos;
          varying vec3 vNormalView;
          varying vec3 vViewDir;

          void main() {
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vWorldPos = worldPos.xyz;
            vWorldNormal = normalize(mat3(modelMatrix) * normal);
            vec4 mvPos = viewMatrix * worldPos;
            vNormalView = normalize(normalMatrix * normal);
            vViewDir = normalize(-mvPos.xyz);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          uniform vec3 uSunWorldPos;
          uniform float uOpacity;
          uniform float uIntensity;
          varying vec3 vWorldNormal;
          varying vec3 vWorldPos;
          varying vec3 vNormalView;
          varying vec3 vViewDir;

          void main() {
            float rim = pow(1.0 - max(dot(vNormalView, vViewDir), 0.0), 3.0);
            vec3 toSun = normalize(uSunWorldPos - vWorldPos);
            float sunFactor = smoothstep(-0.35, 0.7, dot(vWorldNormal, toSun));
            float alpha = rim * (0.28 + 0.72 * sunFactor) * uIntensity * uOpacity;
            gl_FragColor = vec4(uColor * 1.25, alpha);
          }
        `,
      });
      atmoMesh = new THREE.Mesh(
        new THREE.SphereGeometry(data.radius * 1.068, 40, 28),
        atmoMat
      );
      tiltGroup.add(atmoMesh);
    }

    // Optional Planetary Rings (Saturn & Uranus) with true radial UV mapping!
    let ringMesh = null;
    let ringMat = null;
    if (data.ringInner && data.ringOuter) {
      const ringGeo = this._createRadialRingGeometry(data.ringInner, data.ringOuter, 96);
      if (data.ringTexture) {
        const ringTex = this._loadTexture(data.ringTexture);
        ringMat = new THREE.MeshStandardMaterial({
          map: ringTex,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          roughness: 0.78,
          metalness: 0.05,
          depthWrite: false,
        });
      } else {
        // Delicate translucent ice rings for Uranus
        ringMat = new THREE.MeshBasicMaterial({
          color: data.ringColor || 0x9be7ef,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
      }
      ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      tiltGroup.add(ringMesh);
    }

    // 5. GRABBABLE PLANET AXIS ASSEMBLY (North & South Axial Pole Handles!)
    const axisAssembly = this._buildGrabbableAxis(data);
    tiltGroup.add(axisAssembly.group);

    // 6. Optional Earth's Moon or Jupiter's Galilean Moons
    if (data.hasMoon) {
      this._buildEarthMoon(unit);
    }
    if (data.hasGalileanMoons) {
      this._buildGalileanMoons(unit, data.radius);
    }

    // 7. Curved luminous orbital return tether (visible whenever planet is grabbed off its orbit!)
    const tetherPts = [];
    for (let i = 0; i <= 24; i++) tetherPts.push(new THREE.Vector3());
    const tetherGeo = new THREE.BufferGeometry().setFromPoints(tetherPts);
    const tetherMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(data.accentHex),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const tetherLine = new THREE.Line(tetherGeo, tetherMat);
    tetherLine.frustumCulled = false;
    this.root.add(tetherLine);

    // Orbital slot ring marker (shows home position on orbit when planet is detached!)
    const slotMarkerGeo = new THREE.RingGeometry(data.radius * 0.45, data.radius * 0.65, 28);
    const slotMarkerMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(data.accentHex),
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const slotMarker = new THREE.Mesh(slotMarkerGeo, slotMarkerMat);
    slotMarker.rotation.x = -Math.PI / 2;
    this.root.add(slotMarker);

    const selRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(data.accentHex).lerp(new THREE.Color('#ffe5b0'), 0.45),
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const selectionRing = new THREE.Mesh(
      new THREE.RingGeometry(data.radius * 1.38, data.radius * 1.5, 48),
      selRingMat
    );
    unit.add(selectionRing);

    const record = {
      index,
      id: data.id,
      data,
      isStar: false,
      unit,
      tiltGroup,
      spinGroup,
      mesh,
      planetMat,
      cloudsMesh,
      cloudsMat,
      atmoMesh,
      atmoMat,
      ringMesh,
      ringMat,
      orbitLine,
      orbitMat,
      axisAssembly,
      tetherLine,
      tetherMat,
      slotMarker,
      slotMarkerMat,
      selectionRing,
      selRingMat,
      orbitAngle: data.initialAngle,
      orbitTiltRad,
      orbitSlotPos: new THREE.Vector3(),
      stuckLocalPos: new THREE.Vector3(),
      // Interaction state: 'orbiting' | 'grabbed' | 'thrown' | 'stuck' | 'returning'
      state: 'orbiting',
      hoverLevel: 0,
      axisHoverLevel: 0,
      pokePulse: 0,
      targetPlanetScale: 1.0,
      currentPlanetScale: 1.0,
      throwVelocityLocal: new THREE.Vector3(),
      throwTimer: 0,
      returnProgress: 0,
      homeQuat: new THREE.Quaternion(),
      baseFade: 0,
    };

    this._computeOrbitSlot(record, record.orbitSlotPos);
    unit.position.copy(record.orbitSlotPos);
    slotMarker.position.copy(record.orbitSlotPos);

    this.bodies.push(record);
    this.bodyMap.set(data.id, record);
  }

  /**
   * Builds the tilted North-South axial pole spindle and dual luminous polar
   * grab handles so users can visibly pinch & grab any planet right from its axis!
   */
  _buildGrabbableAxis(data) {
    const group = new THREE.Group();
    group.name = `Axis_${data.id}`;

    // Generous handle span so even small rocky planets (Mercury, Mars) are easy to grab with bare hands
    const halfLen = Math.max(data.radius * 1.72, 0.056);
    const accent = new THREE.Color(data.accentHex).lerp(new THREE.Color('#d8f0ff'), 0.45);

    // Fine axial pole spindle
    const rodGeo = new THREE.CylinderGeometry(0.0014, 0.0014, halfLen * 2, 10);
    const rodMat = new THREE.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const rod = new THREE.Mesh(rodGeo, rodMat);
    group.add(rod);

    // North & South sculpted polar grab handles (crystal finial + halo ring)
    const tipGeo = new THREE.OctahedronGeometry(0.0085, 0);
    const haloGeo = new THREE.TorusGeometry(0.0145, 0.0016, 10, 28);
    const hitGeo = new THREE.SphereGeometry(0.036, 12, 10);

    const tipMat = new THREE.MeshBasicMaterial({
      color: 0xffe0a8,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const haloMat = new THREE.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const invisibleHitMat = new THREE.MeshBasicMaterial({
      visible: false,
    });

    const handles = [];
    for (const sign of [1, -1]) {
      const pole = new THREE.Group();
      pole.position.set(0, sign * halfLen, 0);

      const tip = new THREE.Mesh(tipGeo, tipMat);
      tip.scale.set(0.85, 1.35, 0.85);
      pole.add(tip);

      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.rotation.x = Math.PI / 2;
      pole.add(halo);

      // Generous raycast & touch proxy for effortless grabbing
      const hitMesh = new THREE.Mesh(hitGeo, invisibleHitMat);
      hitMesh.userData = {
        bodyId: data.id,
        kind: 'axis',
        pole: sign > 0 ? 'north' : 'south',
      };
      pole.add(hitMesh);

      group.add(pole);
      handles.push({ pole, tip, halo, hitMesh, sign });
    }

    return {
      group,
      halfLen,
      rod,
      rodMat,
      tipMat,
      haloMat,
      handles,
    };
  }

  _buildEarthMoon(earthUnit) {
    const moonOrbitGroup = new THREE.Group();
    earthUnit.add(moonOrbitGroup);

    const tex = this._loadTexture(MOON_DATA.texture);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.92,
      metalness: 0.02,
      transparent: true,
      opacity: 0,
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(MOON_DATA.radius, 28, 22), mat);
    mesh.position.set(MOON_DATA.orbitRadius, 0.008, 0);
    mesh.userData = { bodyId: 'moon', kind: 'moon' };
    moonOrbitGroup.add(mesh);

    // Subtle lunar orbit ring
    const pts = [];
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * MOON_DATA.orbitRadius, 0.008, Math.sin(a) * MOON_DATA.orbitRadius));
    }
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xaab8cc,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const orbitRing = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), lineMat);
    earthUnit.add(orbitRing);

    this.moonRecord = {
      orbitGroup: moonOrbitGroup,
      mesh,
      mat,
      orbitRing,
      lineMat,
      angle: 0.6,
    };
  }

  _buildGalileanMoons(jupiterUnit, jupiterRadius) {
    const configs = [
      { name: 'Io', r: 0.0048, dist: jupiterRadius * 1.48, speed: 1.9, color: 0xe6d383, angle: 0.3 },
      { name: 'Europa', r: 0.0042, dist: jupiterRadius * 1.78, speed: 1.35, color: 0xdce4ee, angle: 2.1 },
      { name: 'Ganymede', r: 0.0062, dist: jupiterRadius * 2.12, speed: 0.92, color: 0xc2b8a8, angle: 4.0 },
      { name: 'Callisto', r: 0.0055, dist: jupiterRadius * 2.48, speed: 0.62, color: 0x998e82, angle: 5.2 },
    ];

    for (const c of configs) {
      const mat = new THREE.MeshStandardMaterial({
        color: c.color,
        roughness: 0.85,
        transparent: true,
        opacity: 0,
      });
      const m = new THREE.Mesh(new THREE.SphereGeometry(c.r, 16, 12), mat);
      jupiterUnit.add(m);
      this.galileanMoons.push({ mesh: m, mat, ...c });
    }
  }

  _buildAsteroidBelt() {
    const count = 820;
    const geo = new THREE.IcosahedronGeometry(0.0036, 0);
    this.asteroidMat = new THREE.MeshStandardMaterial({
      color: 0xb9aa98,
      roughness: 0.92,
      metalness: 0.08,
      transparent: true,
      opacity: 0,
    });
    this.asteroidMesh = new THREE.InstancedMesh(geo, this.asteroidMat, count);
    this.asteroidMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.565 + Math.random() * 0.085;
      const y = (Math.random() - 0.5) * 0.036;

      dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      dummy.rotation.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);
      const sx = 0.5 + Math.random() * 1.4;
      const sy = 0.4 + Math.random() * 1.1;
      const sz = 0.5 + Math.random() * 1.3;
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      this.asteroidMesh.setMatrixAt(i, dummy.matrix);

      const shade = 0.65 + Math.random() * 0.4;
      color.setRGB(0.76 * shade, 0.70 * shade, 0.63 * shade);
      this.asteroidMesh.setColorAt(i, color);
    }

    this.asteroidMesh.instanceMatrix.needsUpdate = true;
    if (this.asteroidMesh.instanceColor) this.asteroidMesh.instanceColor.needsUpdate = true;

    this.asteroidGroup = new THREE.Group();
    this.asteroidGroup.add(this.asteroidMesh);
    this.root.add(this.asteroidGroup);
  }

  /**
   * Builds RingGeometry with radial UVs (u = 0 at inner edge, u = 1 at outer edge)
   * so Saturn's NASA Cassini ring strip renders with crisp Cassini Division detail.
   */
  _createRadialRingGeometry(innerRadius, outerRadius, thetaSegments = 96) {
    const geo = new THREE.RingGeometry(innerRadius, outerRadius, thetaSegments, 1);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const r = Math.sqrt(x * x + y * y);
      const u = THREE.MathUtils.clamp((r - innerRadius) / (outerRadius - innerRadius), 0, 1);
      uv.setXY(i, u, 0.5);
    }
    uv.needsUpdate = true;
    return geo;
  }

  _createRadialGlowTexture(stops) {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    for (const [offset, col] of stops) {
      grad.addColorStop(offset, col);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _computeOrbitSlot(record, outVec) {
    const a = record.orbitAngle;
    const r = record.data.orbitRadius;
    outVec.set(
      Math.cos(a) * r,
      Math.sin(a) * r * Math.sin(record.orbitTiltRad),
      Math.sin(a) * r
    );
    return outVec;
  }

  // ---- Interactive Operations ----

  getBodyById(id) {
    return this.bodyMap.get(id) || null;
  }

  /**
   * Spawns a tactile expanding holographic shockwave ripple around a poked planet.
   */
  triggerPokeEffect(bodyId) {
    const record = this.bodyMap.get(bodyId);
    if (!record) return;
    record.pokePulse = 1.0;

    const r = record.data.radius;
    const geo = new THREE.RingGeometry(r * 1.15, r * 1.32, 48);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(record.data.accentHex),
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(geo, mat);
    record.unit.add(ring);

    this.ripples.push({
      mesh: ring,
      mat,
      parent: record.unit,
      age: 0,
      duration: 0.72,
    });
  }

  /**
   * Grabs a planet from its axis for smooth positioning without rotating it.
   */
  grabPlanet(bodyId) {
    const record = this.bodyMap.get(bodyId);
    if (!record || record.isStar) return null;
    record.state = 'grabbed';
    record.throwTimer = 0;
    record.throwVelocityLocal.set(0, 0, 0);
    record.returnProgress = 0;
    return record;
  }

  /**
   * Moves a currently grabbed planet cleanly in world space (no pinch/grab rotation).
   */
  updateGrabbedPlanetWorld(bodyId, worldPos) {
    const record = this.bodyMap.get(bodyId);
    if (!record || record.state !== 'grabbed') return;

    const localPos = this._tmpVecA.copy(worldPos);
    this.root.worldToLocal(localPos);
    record.unit.position.lerp(localPos, 0.42);
  }

  /**
   * Gently releases a grabbed planet back to its orbit without triggering info window.
   */
  releasePlanet(bodyId) {
    const record = this.bodyMap.get(bodyId);
    if (!record || record.state !== 'grabbed') return;
    record.state = 'returning';
    record.returnProgress = 0;
  }

  /**
   * Computes the true live world-space bounding radius of a planet (including rings,
   * Earth's Moon, axis handles, solar system zoom, and per-planet scale) so the
   * side-by-side Info Panel adapts dynamically to whichever planet is thrown.
   */
  getPlanetVisualRadiusWorld(record) {
    if (!record) return 0.08;
    const d = record.data;
    const bodyExt = d.radius * 1.28;
    const ringExt = d.ringOuter ? d.ringOuter * 1.18 : 0;
    const moonExt = d.hasMoon ? 0.082 : 0;
    const axisExt = record.axisAssembly ? record.axisAssembly.halfLen * 0.72 : 0;
    const localR = Math.max(bodyExt, ringExt, moonExt, axisExt);
    return localR * this.currentScale * (record.effectiveScale || record.currentPlanetScale || 1.0);
  }

  /**
   * Throws a grabbed planet outward along worldVelocity; it glides smoothly and
   * STICKS cleanly on the viewer's LEFT-HAND SIDE, dynamically sized & spaced for
   * whichever planet it is so the curved Info Panel on the right never overlaps it.
   */
  throwPlanet(bodyId, worldVelocity, camera = null) {
    const record = this.bodyMap.get(bodyId);
    if (!record || record.isStar) return null;

    // Return any previously stuck planet back to orbit
    for (const other of this.bodies) {
      if (other !== record && (other.state === 'stuck' || other.state === 'thrown')) {
        other.state = 'returning';
      }
    }

    record.state = 'thrown';
    record.throwTimer = 0;
    record.throwDuration = 0.56;
    record.throwStartLocal = record.unit.position.clone();
    record.pokePulse = 1.0;
    this.selectedBodyId = record.id;
    this.focusedBodyId = record.id;

    // Give small rocky planets (Mercury, Mars, Venus, Earth) a crisp showcase boost while stuck
    // while preserving any larger user-chosen paused scale!
    const desiredMinLocalR = 0.068 / Math.max(0.45, this.currentScale);
    const minInspectScale = THREE.MathUtils.clamp(desiredMinLocalR / record.data.radius, 1.0, 2.5);
    record.stuckInspectScale = Math.max(record.targetPlanetScale || 1.0, minInspectScale);
    record.effectiveScale = record.stuckInspectScale;

    // Convert world velocity into SolarSystemRoot local space
    const invQuat = this._tmpQuat.copy(this.root.quaternion).invert();
    const localVel = worldVelocity
      .clone()
      .applyQuaternion(invQuat)
      .divideScalar(Math.max(0.2, this.currentScale));
    localVel.clampLength(0.55, 2.8);
    record.throwVelocityLocal.copy(localVel);

    // Compute dynamic side-by-side showcase coordinates with satisfying FAR throw distance:
    //  - Planet sails smoothly forward/outward away from the Solar System and sticks on the LEFT
    //  - Big, ultra-readable NASA Info Panel opens dynamically on the RIGHT with zero overlap!
    const curWorld = new THREE.Vector3();
    record.mesh.getWorldPosition(curWorld);
    const speed = worldVelocity.length();
    const throwDir = speed > 0.001 ? worldVelocity.clone().divideScalar(speed) : new THREE.Vector3(0, 0, -1);

    // Let stronger throws sail genuinely far across the room (0.78m .. 1.85m outward!)
    const travelDist = THREE.MathUtils.clamp(speed * 0.72, 0.78, 1.85);
    let pairCenter = curWorld.clone().addScaledVector(throwDir, travelDist);
    let viewRight = new THREE.Vector3(1, 0, 0);
    let finalDist = 1.85;

    if (camera) {
      const camPos = new THREE.Vector3();
      const camFwd = new THREE.Vector3();
      camera.getWorldPosition(camPos);
      camera.getWorldDirection(camFwd);

      // Gently guide sideways/backward flicks forward so the thrown planet always lands clearly in front of you
      const fromCam = pairCenter.clone().sub(camPos);
      if (fromCam.dot(camFwd) < 0.35) {
        pairCenter.copy(camPos).addScaledVector(camFwd, 1.75);
      }

      const vecFromCam = pairCenter.clone().sub(camPos);
      const dist = vecFromCam.length();
      if (dist > 0.001) {
        // Satisfying far-room throw distance (1.52m .. 2.05m) cleanly clear of the orbital disc!
        finalDist = THREE.MathUtils.clamp(dist, 1.52, 2.05);
        pairCenter.copy(camPos).addScaledVector(vecFromCam.divideScalar(dist), finalDist);
      }

      // Sweet-spot elevation: cleanly above the Sun & orbital disc AND below the top HUD bar!
      const minClearY = this.root.position.y + 0.38 * Math.max(0.85, Math.min(1.4, this.currentScale));
      pairCenter.y = THREE.MathUtils.clamp(Math.max(pairCenter.y, minClearY), minClearY, minClearY + 0.36);

      const lookDir = pairCenter.clone().sub(camPos).normalize();
      viewRight.crossVectors(lookDir, new THREE.Vector3(0, 1, 0));
      if (viewRight.lengthSq() < 0.0001) viewRight.set(1, 0, 0);
      else viewRight.normalize();
    }

    // Offset stuck planet cleanly to the viewer's LEFT according to THIS planet's visual radius & panel width
    const planetVisualR = this.getPlanetVisualRadiusWorld(record);
    const distScaleApprox = THREE.MathUtils.clamp(finalDist * 0.56, 0.96, 1.56);
    const panelHalfWApprox = 0.47 * distScaleApprox;
    const leftShift = THREE.MathUtils.clamp(panelHalfWApprox * 0.62 + planetVisualR * 0.62 + 0.08, 0.36, 0.80);
    const landingWorld = pairCenter.clone().addScaledVector(viewRight, -leftShift);

    const landingLocal = landingWorld.clone();
    this.root.worldToLocal(landingLocal);
    record.stuckLocalPos.copy(landingLocal);
    record.throwArcHeight = THREE.MathUtils.clamp(
      record.throwStartLocal.distanceTo(landingLocal) * 0.14,
      0.05,
      0.22
    );

    // Subtle single arrival pulse ripple (clean, unobtrusive)
    this.triggerPokeEffect(bodyId);

    return landingWorld;
  }

  /**
   * Returns a stuck planet (or all stuck planets) smoothly back to orbit.
   */
  returnStuckPlanet(bodyId = null) {
    for (const r of this.bodies) {
      if (bodyId && r.id !== bodyId) continue;
      if (r.state === 'stuck' || r.state === 'thrown') {
        r.state = 'returning';
      }
    }
    if (!bodyId || this.focusedBodyId === bodyId) {
      this.focusedBodyId = null;
    }
  }

  hasStuckPlanet() {
    return this.bodies.some((r) => r.state === 'stuck' || r.state === 'thrown');
  }

  // ---- Per-Planet Selection & Individual Scaling When Paused ----

  selectBody(bodyId) {
    const rec = bodyId ? this.bodyMap.get(bodyId) || null : null;
    this.selectedBodyId = rec ? rec.id : null;
    return rec;
  }

  getSelectedBody() {
    return this.selectedBodyId ? this.bodyMap.get(this.selectedBodyId) || null : null;
  }

  setFocusedBody(bodyId) {
    this.focusedBodyId = bodyId && this.bodyMap.has(bodyId) ? bodyId : null;
  }

  /**
   * Adjusts an individual planet's scale while orbits are paused (0.55x .. 3.2x).
   */
  setPlanetScale(bodyId, scale) {
    const rec = this.bodyMap.get(bodyId);
    if (!rec) return null;
    rec.targetPlanetScale = THREE.MathUtils.clamp(scale, 0.55, 3.2);
    return rec.targetPlanetScale;
  }

  adjustSelectedPlanetScale(delta) {
    if (!this.orbitsPaused) return null;
    const rec = this.getSelectedBody();
    if (!rec) return null;
    rec.targetPlanetScale = THREE.MathUtils.clamp(rec.targetPlanetScale + delta, 0.55, 3.2);
    return { record: rec, scale: rec.targetPlanetScale };
  }

  resetAllPlanetSizes() {
    for (const r of this.bodies) {
      r.targetPlanetScale = 1.0;
    }
  }

  // ---- Solar System Room Area Lock / Unlock ----

  setAreaLocked(locked) {
    const next = !!locked;
    if (this.areaLocked !== next) {
      this.areaLocked = next;
      this.lockPulse = 1.0;
    }
    return this.areaLocked;
  }

  toggleAreaLock() {
    this.areaLocked = !this.areaLocked;
    this.lockPulse = 1.0;
    return this.areaLocked;
  }

  pulseLockedFeedback() {
    this.lockPulse = 1.0;
  }

  /**
   * Returns world positions of a planet's North and South axis grab handles.
   */
  getAxisHandleWorldPositions(record, outNorth, outSouth) {
    if (!record.axisAssembly) return false;
    record.axisAssembly.handles[0].pole.getWorldPosition(outNorth);
    record.axisAssembly.handles[1].pole.getWorldPosition(outSouth);
    return true;
  }

  /**
   * Finds the nearest grabbable planet axis handle within maxWorldDist meters.
   */
  findNearestAxisHandle(worldPoint, maxWorldDist = 0.095) {
    let best = null;
    let bestDist = maxWorldDist;
    const north = new THREE.Vector3();
    const south = new THREE.Vector3();

    for (const record of this.bodies) {
      if (record.isStar || !record.axisAssembly) continue;
      this.getAxisHandleWorldPositions(record, north, south);

      const dN = worldPoint.distanceTo(north);
      const dS = worldPoint.distanceTo(south);
      const dMin = Math.min(dN, dS);
      if (dMin < bestDist) {
        bestDist = dMin;
        best = {
          record,
          pole: dN <= dS ? 'north' : 'south',
          poleWorldPos: dN <= dS ? north.clone() : south.clone(),
          distance: dMin,
        };
      }
    }
    return best;
  }

  /**
   * Finds the nearest celestial body whose surface (accounting for per-planet scale + padding) touches worldPoint.
   */
  findNearestBodyTouch(worldPoint, touchPadding = 0.032) {
    let best = null;
    let bestMargin = Infinity;
    const center = new THREE.Vector3();

    for (const record of this.bodies) {
      record.mesh.getWorldPosition(center);
      const worldRadius = record.data.radius * this.currentScale * (record.currentPlanetScale || 1.0);
      const dist = worldPoint.distanceTo(center);
      if (dist <= worldRadius + touchPadding) {
        const margin = dist - worldRadius;
        if (margin < bestMargin) {
          bestMargin = margin;
          best = { record, distance: dist, worldCenter: center.clone(), worldRadius };
        }
      }
    }
    return best;
  }

  /**
   * Smoothly sets target scale (called by two-hand middle-pinch zoom or desktop scroll).
   */
  setTargetScale(scale) {
    this.targetScale = THREE.MathUtils.clamp(scale, this.minScale, this.maxScale);
    return this.targetScale;
  }

  getNormalizedScale() {
    return (this.currentScale - this.minScale) / (this.maxScale - this.minScale);
  }

  togglePause() {
    this.orbitsPaused = !this.orbitsPaused;
    return this.orbitsPaused;
  }

  resetTransform(isInXR = false) {
    this.targetScale = 1.0;
    this.root.position.copy(
      isInXR ? this.defaultPosition : new THREE.Vector3(0, 1.24, -1.08)
    );
    this.root.rotation.set(0, 0, 0);
    this.areaLocked = false;
    this.focusedBodyId = null;
    this.resetAllPlanetSizes();
    for (const r of this.bodies) {
      if (r.state === 'grabbed' || r.state === 'thrown' || r.state === 'stuck') {
        r.state = 'returning';
      }
    }
  }

  /**
   * Collects raycastable meshes (planets + axis handles) for desktop/controller/hand-ray picking.
   */
  getInteractiveMeshes() {
    const list = [];
    for (const r of this.bodies) {
      list.push(r.mesh);
      if (r.axisAssembly) {
        for (const h of r.axisAssembly.handles) {
          list.push(h.hitMesh);
        }
      }
    }
    return list;
  }

  update(dt, elapsed, fades, camera) {
    // Smooth zoom damping
    this.currentScale = THREE.MathUtils.lerp(
      this.currentScale,
      this.targetScale,
      Math.min(1, dt * 10.0)
    );
    this.root.scale.setScalar(this.currentScale);

    this.lockPulse = Math.max(0, this.lockPulse - dt * 1.8);

    // Sun world position for accurate atmospheric day/night rim shaders
    this.bodies[0].mesh.getWorldPosition(this._sunWorldPos);
    const camPos = camera ? camera.getWorldPosition(this._tmpVecB) : null;

    // Update lighting & outer area-lock gimbal (full brightness, no dimming)
    this.sunLight.intensity = 3.6 * fades.sun;

    const gimbalColorHex = this.areaLocked ? 0xf4b860 : 0x8cc9ff;
    this.gimbalLineMat.color.setHex(gimbalColorHex);
    this.gimbalTickMat.color.setHex(this.areaLocked ? 0xffe0a3 : 0xc2e1ff);
    this.gimbalDiamondMat.color.setHex(this.areaLocked ? 0xffc66e : 0x8cc9ff);

    const gimbalTarget = this.systemGrabbed
      ? 0.85
      : this.areaLocked
      ? 0.45 + this.lockPulse * 0.52
      : this.systemHovered
      ? 0.56
      : 0.24 + this.lockPulse * 0.4;
    this.gimbalLineMat.opacity = gimbalTarget * fades.orbits;
    this.gimbalTickMat.opacity = (gimbalTarget + 0.08) * fades.orbits;
    this.gimbalDiamondMat.opacity = (this.areaLocked ? 0.86 : this.systemGrabbed ? 0.95 : 0.44) * fades.orbits;
    for (const d of this.gimbalDiamonds) {
      d.rotation.y = this.areaLocked ? 0 : elapsed * 0.9;
    }

    // Update Asteroid Belt
    this.asteroidMat.opacity = 0.82 * fades.asteroids;
    if (!this.orbitsPaused) {
      this.asteroidGroup.rotation.y += dt * 0.028 * this.timeScale;
    }

    const totalPlanets = this.bodies.length - 1;

    // Update Sun & Planets
    for (const record of this.bodies) {
      record.pokePulse = Math.max(0, record.pokePulse - dt * 1.9);

      // Smooth independent per-planet scaling (plus gentle showcase boost when thrown/stuck!)
      const desiredScale =
        record.state === 'stuck' || record.state === 'thrown'
          ? Math.max(record.targetPlanetScale || 1.0, record.stuckInspectScale || 1.0)
          : record.targetPlanetScale || 1.0;

      record.currentPlanetScale = THREE.MathUtils.lerp(
        record.currentPlanetScale,
        desiredScale,
        Math.min(1, dt * 8.5)
      );
      record.effectiveScale = record.currentPlanetScale;
      record.unit.scale.setScalar(record.currentPlanetScale);

      const isSelected = this.selectedBodyId === record.id;

      // Selection / Stuck halo ring billboarded toward viewer
      if (record.selectionRing && record.selRingMat) {
        const ringGoal =
          record.state === 'stuck'
            ? 0.88
            : isSelected && this.orbitsPaused
            ? 0.78
            : isSelected
            ? 0.42
            : 0;
        record.selRingMat.opacity = THREE.MathUtils.lerp(
          record.selRingMat.opacity,
          ringGoal * fades.master,
          Math.min(1, dt * 8)
        );
        if (record.selRingMat.opacity > 0.01 && camPos) {
          record.selectionRing.lookAt(camPos);
          const pulse = 1.0 + 0.05 * Math.sin(elapsed * 2.8);
          record.selectionRing.scale.setScalar(pulse);
        }
      }

      if (record.isStar) {
        const sFade = fades.sun;
        record.sunMat.uniforms.uTime.value = elapsed;
        record.sunMat.uniforms.uOpacity.value = sFade;
        record.sunMat.uniforms.uPulse.value = record.pokePulse;
        record.coronaMat.opacity = 0.82 * sFade * (0.94 + 0.06 * Math.sin(elapsed * 2.1));
        record.outerCoronaMat.opacity = 0.36 * sFade * (0.9 + 0.1 * Math.cos(elapsed * 1.4));
        record.mesh.rotation.y += dt * record.data.rotationSpeed;
        record.unit.visible = sFade > 0.005;
        continue;
      }

      const pFade = fades.planetAt(record.index - 1, totalPlanets);
      record.baseFade = pFade;
      record.unit.visible = pFade > 0.005;

      // Advance orbital position only when playing and orbiting
      if (
        !this.orbitsPaused &&
        record.state !== 'grabbed' &&
        record.state !== 'thrown' &&
        record.state !== 'stuck'
      ) {
        record.orbitAngle += dt * record.data.orbitSpeed * this.timeScale;
      }
      this._computeOrbitSlot(record, record.orbitSlotPos);
      record.slotMarker.position.copy(record.orbitSlotPos);

      // Update planet world-local positioning based on state
      if (record.state === 'orbiting') {
        record.unit.position.copy(record.orbitSlotPos);
        record.unit.quaternion.slerp(record.homeQuat, Math.min(1, dt * 6.0));
        record.tetherMat.opacity = THREE.MathUtils.lerp(record.tetherMat.opacity, 0, Math.min(1, dt * 8));
        record.slotMarkerMat.opacity = THREE.MathUtils.lerp(record.slotMarkerMat.opacity, 0, Math.min(1, dt * 8));
      } else if (record.state === 'grabbed') {
        this._updateTetherCurve(record);
        record.tetherMat.opacity = THREE.MathUtils.lerp(record.tetherMat.opacity, 0.72 * pFade, Math.min(1, dt * 10));
        record.slotMarkerMat.opacity = THREE.MathUtils.lerp(record.slotMarkerMat.opacity, 0.75 * pFade, Math.min(1, dt * 10));
        record.slotMarker.rotation.z = elapsed * 1.5;
      } else if (record.state === 'thrown') {
        record.throwTimer += dt;
        const dur = record.throwDuration || 0.56;
        const t = THREE.MathUtils.clamp(record.throwTimer / dur, 0, 1);
        const easeOut = 1 - Math.pow(1 - t, 3);
        const startPos = record.throwStartLocal || record.unit.position;
        record.unit.position.lerpVectors(startPos, record.stuckLocalPos, easeOut);
        // Subtle natural upward ballistic arc as the planet sails outward across your room
        record.unit.position.y += Math.sin(t * Math.PI) * (record.throwArcHeight || 0.12);
        this._updateTetherCurve(record);
        record.tetherMat.opacity = THREE.MathUtils.lerp(record.tetherMat.opacity, 0.8 * pFade, Math.min(1, dt * 12));
        record.slotMarkerMat.opacity = THREE.MathUtils.lerp(record.slotMarkerMat.opacity, 0.68 * pFade, Math.min(1, dt * 12));
        if (t >= 1) {
          record.unit.position.copy(record.stuckLocalPos);
          record.state = 'stuck';
        }
      } else if (record.state === 'stuck') {
        // Stick smoothly right where thrown with a calm subtle zero-gravity float
        record.unit.position.set(
          record.stuckLocalPos.x,
          record.stuckLocalPos.y + Math.sin(elapsed * 1.6) * 0.008,
          record.stuckLocalPos.z
        );
        this._updateTetherCurve(record);
        record.tetherMat.opacity = THREE.MathUtils.lerp(record.tetherMat.opacity, 0.42 * pFade, Math.min(1, dt * 6));
        record.slotMarkerMat.opacity = THREE.MathUtils.lerp(record.slotMarkerMat.opacity, 0.45 * pFade, Math.min(1, dt * 6));
      } else if (record.state === 'returning') {
        record.unit.position.lerp(record.orbitSlotPos, Math.min(1, dt * 4.5));
        record.unit.quaternion.slerp(record.homeQuat, Math.min(1, dt * 4.5));
        this._updateTetherCurve(record);
        const dist = record.unit.position.distanceTo(record.orbitSlotPos);
        const tetherAlpha = THREE.MathUtils.clamp(dist / 0.18, 0, 1) * 0.6 * pFade;
        record.tetherMat.opacity = tetherAlpha;
        record.slotMarkerMat.opacity = tetherAlpha;
        if (dist < 0.004 && record.unit.quaternion.angleTo(record.homeQuat) < 0.02) {
          record.unit.position.copy(record.orbitSlotPos);
          record.unit.quaternion.copy(record.homeQuat);
          record.state = 'orbiting';
        }
      }

      // Gentle natural diurnal spin around the planet's axis
      record.spinGroup.rotation.y += dt * record.data.rotationSpeed;

      // Apply fade-in/fade-out + soft-black focus dim opacities
      record.planetMat.opacity = pFade;
      if (record.cloudsMat) {
        record.cloudsMat.opacity = 0.62 * pFade;
        record.cloudsMesh.rotation.y += dt * 0.08;
      }
      if (record.atmoMat) {
        record.atmoMat.uniforms.uSunWorldPos.value.copy(this._sunWorldPos);
        record.atmoMat.uniforms.uOpacity.value = pFade * (1.0 + record.pokePulse * 0.65);
      }
      if (record.ringMat) {
        record.ringMat.opacity = (record.data.ringTexture ? 0.92 : 0.42) * pFade;
      }

      // Orbit line highlight on hover / grab / stuck
      const highlight = Math.max(
        record.hoverLevel,
        record.axisHoverLevel,
        record.state === 'grabbed' || record.state === 'stuck' ? 1 : 0
      );
      record.orbitMat.opacity = (0.18 + highlight * 0.55) * fades.orbits;

      // Grabbable Axis Pole visual responsiveness
      if (record.axisAssembly) {
        const axBoost = Math.max(
          record.axisHoverLevel,
          record.state === 'grabbed' || record.state === 'stuck' ? 1.0 : 0,
          this.showAllAxes ? 0.65 : 0
        );
        record.axisAssembly.rodMat.opacity = (0.24 + axBoost * 0.68) * pFade;
        record.axisAssembly.tipMat.opacity = (0.38 + axBoost * 0.6) * pFade;
        record.axisAssembly.haloMat.opacity = (0.28 + axBoost * 0.68) * pFade;

        const handleScale = 1.0 + axBoost * 0.42 + (record.state === 'grabbed' ? 0.18 * Math.sin(elapsed * 8) : 0);
        for (const h of record.axisAssembly.handles) {
          h.halo.scale.setScalar(handleScale);
          h.tip.rotation.y = elapsed * (1.2 + axBoost * 2.4);
        }
      }

      const pop = 1.0 + record.pokePulse * 0.14;
      record.mesh.scale.setScalar(pop);

      record.hoverLevel = THREE.MathUtils.lerp(record.hoverLevel, 0, Math.min(1, dt * 8));
      record.axisHoverLevel = THREE.MathUtils.lerp(record.axisHoverLevel, 0, Math.min(1, dt * 8));
    }

    // Update Earth's Moon
    if (this.moonRecord) {
      const earthRec = this.bodyMap.get('earth');
      const eFade = earthRec ? earthRec.baseFade : 1;
      if (!this.orbitsPaused) {
        this.moonRecord.angle += dt * MOON_DATA.orbitSpeed * this.timeScale;
      }
      this.moonRecord.orbitGroup.rotation.y = this.moonRecord.angle;
      this.moonRecord.mesh.rotation.y = -this.moonRecord.angle;
      this.moonRecord.mat.opacity = eFade;
      this.moonRecord.lineMat.opacity = 0.22 * eFade;
    }

    // Update Jupiter's Galilean Moons
    if (this.galileanMoons.length) {
      const jupRec = this.bodyMap.get('jupiter');
      const jFade = jupRec ? jupRec.baseFade : 1;
      for (const m of this.galileanMoons) {
        if (!this.orbitsPaused) m.angle += dt * m.speed * this.timeScale;
        m.mesh.position.set(Math.cos(m.angle) * m.dist, Math.sin(m.angle * 2) * 0.004, Math.sin(m.angle) * m.dist);
        m.mat.opacity = jFade;
      }
    }

    // Update expanding poke / throw shockwave ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rip = this.ripples[i];
      rip.age += dt;
      const p = rip.age / rip.duration;
      if (p >= 1) {
        rip.parent.remove(rip.mesh);
        rip.mesh.geometry.dispose();
        rip.mat.dispose();
        this.ripples.splice(i, 1);
        continue;
      }
      const easeOut = 1 - Math.pow(1 - p, 3);
      rip.mesh.scale.setScalar(1.0 + easeOut * 1.9);
      rip.mat.opacity = (1 - p) * 0.85;
      if (camPos) {
        rip.mesh.lookAt(camPos);
      }
    }
  }

  _updateTetherCurve(record) {
    const start = record.orbitSlotPos;
    const end = record.unit.position;
    const mid = this._tmpVecA.copy(start).lerp(end, 0.5);
    mid.y += Math.min(0.18, start.distanceTo(end) * 0.35);

    const posAttr = record.tetherLine.geometry.attributes.position;
    const steps = posAttr.count - 1;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const inv = 1 - t;
      const x = inv * inv * start.x + 2 * inv * t * mid.x + t * t * end.x;
      const y = inv * inv * start.y + 2 * inv * t * mid.y + t * t * end.y;
      const z = inv * inv * start.z + 2 * inv * t * mid.z + t * t * end.z;
      posAttr.setXYZ(i, x, y, z);
    }
    posAttr.needsUpdate = true;
  }
}
