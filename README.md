# NASA Mixed Reality Solar System (Meta Quest 3 WebXR)

An interactive **Mixed Reality (`immersive-ar`) Solar System** built with **Three.js + WebXR Hand Tracking** for **Meta Quest 3**, powered by NASA planetary textures and authentic NASA mission photography (SDO, MESSENGER, Magellan, Blue Marble, LRO, Viking/Perseverance, Juno, Cassini, and Voyager 2).

Live HTTPS URL: **https://vivchinu.github.io/NEWMIX/**

## Quest 3 Hand Tracking Gestures

| Gesture | Action |
| --- | --- |
| **Two-Hand Middle Pinch** (Thumb + Middle Finger on **both hands**) | **Zoom In / Zoom Out** — pinch middle fingers on both hands and spread apart to zoom in, or bring hands together to zoom out (one-hand middle pinch is disabled). |
| **Grab Planet & Throw Away** (Thumb + Index on Planet / Axis Poles) | **Hold steady (no rotation) & Throw to Stick** — pinch any planet to hold it cleanly without rotation, then throw it away: it **sticks right where it lands**, softly dims the surroundings into an **interactive soft-black veil**, and opens its curved **3D NASA Observatory Window** beside it! Poke **RETURN** to glide it back to orbit. |
| **Pause → Select Planet → Resize** | Tap **PAUSE**, select any planet (poke/pinch/click), and tap **`SIZE +` / `SIZE −`** (on the 3D Observatory Window, 3D MR Dock, or Desktop slider) to scale each planet independently. |
| **Lock / Unlock Solar System Area** | Grabbing while orbits are playing automatically **locks the solar system's room area** (golden perimeter ring) so it never drifts accidentally; toggle **LOCKED / UNLOCKED** anytime via the button on the 3D dock or top bar. |
| **Interactive Soft-Black Fade** | Everything smoothly fades into a calm, interactive **soft-black veil** during planet inspection or when toggling **Fade Out / Dim**, keeping stars shimmering and every control interactive. |

## Running Locally

```bash
npm install
npm run dev
```

Open the printed HTTPS URL (`https://<your-ip>:5173`) or **https://vivchinu.github.io/NEWMIX/** in **Meta Quest Browser** with Hand Tracking enabled, then tap **Enter Mixed Reality**.
