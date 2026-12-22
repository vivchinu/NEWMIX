# NASA Mixed Reality Solar System (Meta Quest 3 WebXR)

An interactive **Mixed Reality (`immersive-ar`) Solar System** built with **Three.js + WebXR Hand Tracking** for **Meta Quest 3**, powered by NASA planetary textures and authentic NASA mission photography (SDO, MESSENGER, Magellan, Blue Marble, LRO, Viking/Perseverance, Juno, Cassini, and Voyager 2).

## Quest 3 Hand Tracking Gestures

| Gesture | Action |
| --- | --- |
| **Middle Pinch** (Thumb + Middle Finger) | **Zoom In / Zoom Out** — pinch with **both hands** and spread/bring together, or pinch with **one hand** and lift up/pull closer (zoom in) or lower/push away (zoom out). |
| **Pinch Planet Axis** (Thumb + Index Finger on North/South Axis Poles) | **Grab & Rotate Planet** — detach any planet right from its tilted rotational axis, hold it close, and rotate your wrist freely in 3D. Release to glide back onto its orbit with spin momentum. |
| **Fist Grip or Pinch Open Space / Rim** | **Grab & Rotate Solar System** — move and tilt the entire solar system anywhere in your physical room (supports 1-hand and 2-hand steering). |
| **Extended Index Fingertip Poke** | **Open NASA Info Hologram** — poke any planet (or the Sun) to trigger a cosmic ripple and float a 3D glass NASA mission card with real NASA photography, telemetry, and pokeable buttons. |

## Visual & Immersion Features

- **Quest 3 Color Passthrough (`immersive-ar`)**: Transparent WebGL canvas + additive cosmic shaders let stars, stardust motes, and the Milky Way float right inside your real room.
- **Choreographed Fade-In / Fade-Out**: Smooth staggered fade-in on launch and interactive **Fade Out / Fade In** toggle in both the 3D floating MR dock and desktop HUD.
- **Authentic NASA Imagery**: 2K NASA-derived equirectangular planet textures (including animated Sun plasma shader, Earth clouds + night lights + Moon, Saturn radial-mapped Cassini rings, Uranus sideways 97.8° tilt + ring, Jupiter's Galilean moons, and an instanced 820-rock Asteroid Belt) plus verified NASA Image Library mission photographs.
- **Procedural Spatial Audio**: Web Audio API cosmic ambient pad + tactile chimes for poking, grabbing, zooming, and fading.

## Running on Meta Quest 3

WebXR requires **HTTPS** on Quest Browser:

```bash
npm install
npm run dev
```

1. Ensure **Hand Tracking** is enabled in Quest 3 *Settings → Movement Tracking*.
2. Open the printed LAN HTTPS URL (`https://<your-computer-ip>:5173`) in **Meta Quest Browser** (accept the local dev certificate warning) — or deploy `dist/` to any HTTPS host such as GitHub Pages.
3. Tap **Enter Mixed Reality** and allow passthrough & hand tracking.

## Desktop & Mobile Preview Controls

- **Click** any planet (or use the bottom planet bar) to **poke** it and open the 3D NASA Hologram Info Card.
- **Drag** a planet's luminous North/South **axis poles** (or `Alt + Drag` any planet) to detach and spin it in 3D.
- **Left-Drag** background to orbit; **Shift + Drag** (or **Right-Drag**) to tilt/rotate the whole solar system.
- **Scroll Wheel** (or `+` / `-`) to zoom smoothly; press **`F`** to trigger Cosmic Fade-Out / Fade-In; click **Room Preview** to preview passthrough contrast on desktop.
