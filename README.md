# NASA Mixed Reality Solar System (Meta Quest 3 WebXR)

An interactive **Mixed Reality (`immersive-ar`) Solar System** built with **Three.js + WebXR Hand Tracking** for **Meta Quest 3**, powered by NASA planetary textures and authentic NASA mission photography (SDO, MESSENGER, Magellan, Blue Marble, LRO, Viking/Perseverance, Juno, Cassini, and Voyager 2).

Live HTTPS URL: **https://vivchinu.github.io/NEWMIX/**

## Quest 3 Hand Tracking & Raycast Interactions

| Gesture | Action |
| --- | --- |
| **Two-Hand Middle Pinch** (Thumb + Middle Finger on **both hands**) | **Zoom In / Zoom Out** — pinch middle fingers on both hands and spread apart to zoom in, or bring hands together to zoom out. |
| **Grab Planet & Throw Away** (Thumb + Index on Planet / Axis Poles) | **Throw-Only UI Showcase** — hold any planet cleanly without rotation and throw it away: the planet **sticks cleanly on the left-hand side** and the curved **3D NASA Observatory Panel** opens dynamically on the **right-hand side** with zero overlap (adapting automatically to any planet's size, rings, and scale). |
| **Far-Distance Hand Raycasting** (Point hand at Panel or Dock + Index Pinch) | **Interact & Close from Far Away** — pointing your hand toward the 3D Info Panel or Control Dock projects a laser pointer and glowing cursor reticle from up to 8m away; pinch thumb + index to click **`✕ CLOSE`**, **`RETURN`**, **`OVERVIEW`**, **`SCIENCE`**, **`SIZE + / −`**, **`PHOTO`**, or dock controls. |
| **Extended Index Fingertip Poke** | **Select & Ripple Only** — poking any planet triggers a ripple and selects it (for pause-mode sizing) without opening the Info Panel. |
| **Pause → Select Planet → Resize** | Tap **PAUSE**, poke/select any planet, and tap **`SIZE +` / `SIZE −`** to resize each planet independently. |
| **Lock / Unlock Solar System Area** | Grabbing while playing automatically locks the solar system's room area (golden perimeter ring); toggle **LOCKED / UNLOCKED** anytime via the button. |
| **Splash Screen & Interactive Gesture Tutorial** | Launches with an atmospheric splash screen and a 4-step interactive tutorial (2D animated SVG on desktop + live animated curved 3D Tutorial Panel inside Quest 3 MR) illustrating each gesture and how it unfolds in Mixed Reality, with a one-tap **Skip Tutorial** / **Skip (Already Done)** button and automatic completion tracking. |

## Running Locally

```bash
npm install
npm run dev
```

Open the printed HTTPS URL (`https://<your-ip>:5173`) or **https://vivchinu.github.io/NEWMIX/** in **Meta Quest Browser** with Hand Tracking enabled, then tap **Enter Mixed Reality**.
