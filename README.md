# NASA Mixed Reality Solar System (Meta Quest 3 WebXR)

An interactive **Mixed Reality (`immersive-ar`) Solar System** built with **Three.js + WebXR Hand Tracking** for **Meta Quest 3**, powered by NASA planetary textures and authentic NASA mission photography (SDO, MESSENGER, Magellan, Blue Marble, LRO, Viking/Perseverance, Juno, Cassini, and Voyager 2).

Live HTTPS URL: **https://vivchinu.github.io/NEWMIX/**

## Quest 3 Hand Tracking & Raycast Interactions

| Gesture / Controller | Action |
| --- | --- |
| **Zoom In / Out** — Hands: Two-hand middle pinch · Controllers: Hold **both side grip buttons** & spread (or thumbstick) | Smoothly scales the entire Solar System from tabletop to room-scale. |
| **Grab & Throw Planet** — Hands: Thumb + index pinch · Controllers: Hold **side grip button** (up close or via laser ray) & throw | Throws the planet smoothly forward across your room where it **sticks on the left** and opens the large, high-contrast **3D NASA Observatory Panel on the right** with zero overlap. |
| **Point & Click UI (up to 8m)** — Hands: Point + pinch · Controllers: Aim laser + **front trigger** | Laser pointer + glowing reticle clicks **`✕ CLOSE`**, **`RETURN`**, **`OVERVIEW`**, **`SCIENCE`**, **`SIZE + / −`**, **`PHOTO`**, tutorial steps, and dock buttons from afar. |
| **Select Planet Only** — Hands: Fingertip poke · Controllers: Aim + **front trigger** | Ripples and selects a planet (for pause-mode sizing) without opening the Info Panel. |
| **Quick Controls Card (Portrait 3D Menu)** — Hands: Tap the **glowing 3D MENU button on your left wrist** · Controllers: Press **A / B / X / Y** | Opens the Portrait Card Menu right above your left hand with **Area Lock**, **Orbits (Pause / Play)**, **Cosmos Fade**, **Tutorial**, **Reset System**, and a top-right **`✕`** close button. Both the wrist button, hand menu, and all hand tracking visuals hide instantly whenever your hand is not visible. |
| **Splash Screen & Simple Visual Tutorial** | Opens with an atmospheric splash screen and a clean 4-step **Big Image + Instruction** tutorial (2D on desktop, curved 3D panel in Quest 3 MR) with **← Back**, **Next →**, and **Skip / Skip (Already Done)**. |

## Running Locally

```bash
npm install
npm run dev
```

Open the printed HTTPS URL (`https://<your-ip>:5173`) or **https://vivchinu.github.io/NEWMIX/** in **Meta Quest Browser** with Hand Tracking enabled, then tap **Enter Mixed Reality**.
