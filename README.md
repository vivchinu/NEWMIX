# NASA Mixed Reality Solar System (Meta Quest 3 WebXR)

An interactive **Mixed Reality (`immersive-ar`) Solar System** built with **Three.js + WebXR Hand Tracking** for **Meta Quest 3**, powered by NASA planetary textures and authentic NASA mission photography (SDO, MESSENGER, Magellan, Blue Marble, LRO, Viking/Perseverance, Juno, Cassini, and Voyager 2).

Live HTTPS URL: **https://vivchinu.github.io/NEWMIX/**

## Quest 3 Hand Tracking Gestures

| Gesture | Action |
| --- | --- |
| **Middle Pinch** (Thumb + Middle Finger) | **Zoom In / Zoom Out** — pinch with **both hands** and spread/bring together, or pinch with **one hand** and lift up/pull closer (zoom in) or lower/push away (zoom out). |
| **Grab Planet & Throw Away** (Thumb + Index on Planet / Axis Poles) | **Hold steady (no rotation) & Throw** — pinch any planet or its tilted axis poles to lift it off its orbit cleanly without unwanted rotation, then **throw it away** to trigger a holographic portal burst and open its curved 3D NASA Observatory Window! |
| **Fist Grip or Pinch Open Space / Rim** | **Reposition Solar System** — smoothly move the entire solar system anywhere in your physical room without unwanted pinch rotation. |
| **Extended Index Fingertip Poke** | **Open NASA Info & Poke Window Controls** — poke any planet (or the curved 3D Observatory Window's `OVERVIEW`, `SCIENCE`, `NEXT PHOTO`, and `CLOSE` buttons, plus the floating MR control bar). |

## Visual, UI & Audio Features

- **Curved 3D NASA Observatory Window**: Multi-layer stereo curved glass window with floating 3D corner brackets, a live rotating miniature 3D planet hologram in an orbital cradle, visual Axial Tilt compass dial, Earth-scale comparison bar, switchable **Overview / Science & Mission** tabs, atmospheric composition breakdown, ambient frame stardust, and verified NASA mission photography.
- **Calm Cosmic Ambient Audio**: Ultra-simple, tranquil deep-space sine soundscape (`C2 + G2` open fifth with a slow-breathing high starlight harmonic) and hushed resonant interaction tones.
- **Quest 3 Color Passthrough (`immersive-ar`)**: Transparent WebGL canvas + additive cosmic shaders let 3,800 twinkling parallax stars, stardust motes, shooting stars, and the Milky Way float right inside your real room, with choreographed **Fade In / Fade Out**.

## Running Locally

```bash
npm install
npm run dev
```

Open the printed HTTPS URL (`https://<your-ip>:5173`) or **https://vivchinu.github.io/NEWMIX/** in **Meta Quest Browser** with Hand Tracking enabled, then tap **Enter Mixed Reality**.
