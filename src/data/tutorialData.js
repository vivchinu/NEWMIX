/**
 * Interactive Mixed Reality Tutorial curriculum.
 * Used identically by both the 2D Desktop Tutorial Coach and the
 * 3D Curved Quest 3 Mixed Reality SpatialTutorialPanel.
 */
export const TUTORIAL_STORAGE_KEY = 'newmix_mr_tutorial_completed_v1';

export const TUTORIAL_STEPS = [
  {
    id: 'zoom',
    number: 1,
    badge: 'GESTURE 01 · SCALE THE COSMOS',
    title: 'Two-Hand Middle-Finger Pinch',
    gestureName: 'Both Hands: Thumb + Middle Finger',
    whatToMake:
      'Touch your thumb and middle finger together on BOTH hands at the same time (one-hand middle pinch is disabled).',
    howItProceeds:
      'A golden zoom beam links both hands in your room. Spread your hands apart to expand the Solar System to room-scale, or bring them closer to shrink it onto a tabletop.',
    desktopHint: 'Desktop: Scroll mouse wheel (or press + / −) to test zooming.',
    actionPrompt: 'Try zooming in or out to continue — or tap Next / Skip.',
    accentHex: '#f4b860',
    gestureType: 'two_hand_middle_pinch',
  },
  {
    id: 'throw',
    number: 2,
    badge: 'GESTURE 02 · INSPECT ANY WORLD',
    title: 'Grab a Planet & Throw It Away',
    gestureName: 'Thumb + Index Pinch → Steady Lift → Throw',
    whatToMake:
      'Pinch any planet or its glowing polar axis handles with your thumb and index finger, hold it steadily (no rotation), and gently throw it away.',
    howItProceeds:
      'The planet glides out and sticks cleanly on your LEFT side while its curved 3D NASA Observatory Panel unfurls dynamically on your RIGHT with zero overlap. Poking only selects a planet.',
    desktopHint: 'Desktop: Drag & flick any planet (or click Throw → below).',
    actionPrompt: 'Throw any planet to open its NASA panel — or tap Next / Skip.',
    accentHex: '#7cc6ff',
    gestureType: 'grab_and_throw',
  },
  {
    id: 'raycast',
    number: 3,
    badge: 'GESTURE 03 · FAR-DISTANCE CONTROL',
    title: 'Point & Pinch From Far Away',
    gestureName: 'Point Hand at Panel → Pinch Thumb + Index',
    whatToMake:
      'Aim either hand toward the floating 3D NASA Info Panel or the 3D Control Dock from anywhere in your room, then pinch thumb + index to click.',
    howItProceeds:
      'A laser pointer and glowing reticle appear on the glass up to 8m away, turning solar gold over buttons. Aim at ✕ CLOSE, SCIENCE, PHOTO, or RETURN and pinch to interact from afar.',
    desktopHint: 'Desktop: Click SCIENCE, PHOTO, or ✕ CLOSE directly on the 3D panel.',
    actionPrompt: 'Point & click any button on the 3D NASA panel — or tap Next / Skip.',
    accentHex: '#8ce3c4',
    gestureType: 'raycast_point_pinch',
  },
  {
    id: 'lock_pause',
    number: 4,
    badge: 'GESTURE 04 · ROOM LOCK & PLANET SIZING',
    title: 'Lock Room Area & Pause to Resize',
    gestureName: 'Dock Buttons: LOCK / UNLOCK & PAUSE → SIZE +',
    whatToMake:
      'Tap LOCK / UNLOCK to freeze or reposition the Solar System in your room. Tap PAUSE, poke any planet to select it, then tap SIZE + / SIZE −.',
    howItProceeds:
      'While orbits are playing, grabbing automatically locks your room area (golden perimeter) so the system stays anchored. While paused, every planet keeps its own custom size independently.',
    desktopHint: 'Desktop: Try clicking Pause or Lock in the top control capsule.',
    actionPrompt: 'You are ready for Mixed Reality exploration!',
    accentHex: '#f4b860',
    gestureType: 'lock_and_resize',
  },
];

export function hasCompletedTutorialBefore() {
  try {
    return window.localStorage.getItem(TUTORIAL_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markTutorialCompleted() {
  try {
    window.localStorage.setItem(TUTORIAL_STORAGE_KEY, '1');
  } catch {
    // Ignore storage restriction
  }
}

/**
 * Generates clean, expressive animated SVG hand-gesture illustrations for the 2D Tutorial UI
 * so users immediately see the exact finger posture and Mixed Reality flow.
 */
export function getGestureSvgMarkup(gestureType) {
  if (gestureType === 'two_hand_middle_pinch') {
    return `
      <svg class="gesture-svg" viewBox="0 0 360 156" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="beamG" x1="92" y1="78" x2="268" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f4b860"/>
            <stop offset="50%" stop-color="#ffe7b8"/>
            <stop offset="100%" stop-color="#f4b860"/>
          </linearGradient>
        </defs>
        <!-- Subtle scale aura ring in center -->
        <circle cx="180" cy="78" r="24" stroke="#7cc6ff" stroke-opacity="0.28" stroke-width="1.5" stroke-dasharray="4 4" class="svg-pulse-ring"/>
        <circle cx="180" cy="78" r="10" fill="#f4b860" fill-opacity="0.28" stroke="#f4b860" stroke-width="1.5"/>
        <!-- Zoom beam between both middle pinches -->
        <line x1="96" y1="78" x2="264" y2="78" stroke="url(#beamG)" stroke-width="2.2" stroke-dasharray="6 4"/>
        <!-- Spread outward arrows -->
        <path d="M138 52 L116 52 M123 46 L116 52 L123 58" stroke="#ffe5b4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-arrow-left"/>
        <path d="M222 52 L244 52 M237 46 L244 52 L237 58" stroke="#ffe5b4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-arrow-right"/>
        <text x="180" y="34" text-anchor="middle" fill="#ffe5b4" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" letter-spacing="1.2">ZOOM 1.85×</text>
        <!-- LEFT HAND silhouette (thumb + middle pinched) -->
        <g class="svg-hand-left">
          <path d="M44 126 C40 104 42 84 52 72 L62 46 C64 41 71 42 71 48 L67 74 L84 68 C90 66 95 72 91 78 L80 86 L92 84 C96 84 96 91 91 93 L72 99 L66 126 Z" fill="rgba(124,198,255,0.14)" stroke="#8ecaff" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Active middle-pinch glowing ring -->
          <circle cx="92" cy="78" r="10" fill="rgba(244,184,96,0.25)" stroke="#f4b860" stroke-width="2.2"/>
          <circle cx="92" cy="78" r="3.5" fill="#fff2d6"/>
        </g>
        <!-- RIGHT HAND silhouette (mirrored, thumb + middle pinched) -->
        <g class="svg-hand-right">
          <path d="M316 126 C320 104 318 84 308 72 L298 46 C296 41 289 42 289 48 L293 74 L276 68 C270 66 265 72 269 78 L280 86 L268 84 C264 84 264 91 269 93 L288 99 L294 126 Z" fill="rgba(124,198,255,0.14)" stroke="#8ecaff" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="268" cy="78" r="10" fill="rgba(244,184,96,0.25)" stroke="#f4b860" stroke-width="2.2"/>
          <circle cx="268" cy="78" r="3.5" fill="#fff2d6"/>
        </g>
        <text x="72" y="146" text-anchor="middle" fill="rgba(206,222,245,0.75)" font-family="JetBrains Mono, monospace" font-size="9.5">LEFT MID PINCH</text>
        <text x="288" y="146" text-anchor="middle" fill="rgba(206,222,245,0.75)" font-family="JetBrains Mono, monospace" font-size="9.5">RIGHT MID PINCH</text>
      </svg>
    `;
  }

  if (gestureType === 'grab_and_throw') {
    return `
      <svg class="gesture-svg" viewBox="0 0 360 156" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Step A: Grab & Throw arc -->
        <path d="M56 106 Q92 60 132 76" stroke="#f4b860" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>
        <path d="M126 68 L134 77 L123 80" stroke="#f4b860" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Hand pinching planet -->
        <circle cx="52" cy="108" r="12" fill="rgba(244,184,96,0.2)" stroke="#f4b860" stroke-width="1.6"/>
        <line x1="52" y1="90" x2="52" y2="126" stroke="#a6d6ff" stroke-width="1.4"/>
        <text x="54" y="144" text-anchor="middle" fill="rgba(206,222,245,0.75)" font-family="JetBrains Mono, monospace" font-size="9.5">GRAB &amp; THROW</text>

        <!-- Step B: Planet STICKS on LEFT -->
        <g class="svg-float-planet">
          <line x1="158" y1="42" x2="158" y2="112" stroke="#8ecaff" stroke-width="1.5" stroke-opacity="0.7"/>
          <ellipse cx="158" cy="77" rx="31" ry="9" stroke="#ebd4a2" stroke-width="2" transform="rotate(-14 158 77)"/>
          <circle cx="158" cy="77" r="17" fill="#d9b77c" fill-opacity="0.34" stroke="#f4d89e" stroke-width="2"/>
          <circle cx="158" cy="77" r="24" stroke="#7cc6ff" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="3 3"/>
        </g>
        <text x="158" y="144" text-anchor="middle" fill="#ffe5b4" font-family="JetBrains Mono, monospace" font-size="9.5">STICKS LEFT</text>

        <!-- Clean non-overlapping horizontal tether -->
        <line x1="186" y1="77" x2="214" y2="77" stroke="#7cc6ff" stroke-width="1.6" stroke-dasharray="3 3"/>

        <!-- Step C: Curved NASA Panel opens cleanly on RIGHT -->
        <rect x="216" y="34" width="122" height="86" rx="10" fill="rgba(10,18,32,0.9)" stroke="#7cc6ff" stroke-width="1.8"/>
        <rect x="226" y="54" width="44" height="44" rx="6" fill="rgba(244,184,96,0.2)" stroke="rgba(244,184,96,0.55)" stroke-width="1.2"/>
        <circle cx="248" cy="76" r="12" fill="#f4b860" fill-opacity="0.6"/>
        <rect x="278" y="54" width="50" height="7" rx="3" fill="rgba(255,255,255,0.65)"/>
        <rect x="278" y="67" width="42" height="5" rx="2.5" fill="rgba(180,210,245,0.4)"/>
        <rect x="278" y="78" width="46" height="5" rx="2.5" fill="rgba(180,210,245,0.35)"/>
        <rect x="306" y="40" width="24" height="10" rx="4" fill="rgba(242,108,86,0.35)" stroke="#f28b74" stroke-width="1"/>
        <text x="277" y="144" text-anchor="middle" fill="#7cc6ff" font-family="JetBrains Mono, monospace" font-size="9.5">PANEL ON RIGHT</text>
      </svg>
    `;
  }

  if (gestureType === 'raycast_point_pinch') {
    return `
      <svg class="gesture-svg" viewBox="0 0 360 156" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Far-away hand emitting ray -->
        <path d="M36 122 C34 102 38 86 50 78 L86 64 C92 62 96 68 90 73 L68 85 L84 86 C89 87 89 93 83 94 L64 98 L58 122 Z" fill="rgba(124,198,255,0.14)" stroke="#8ecaff" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="88" cy="68" r="6" fill="rgba(244,184,96,0.3)" stroke="#f4b860" stroke-width="1.8"/>
        <!-- Luminous laser ray spanning across room -->
        <line x1="94" y1="67" x2="296" y2="52" stroke="#f4b860" stroke-width="2.2" class="svg-ray-beam"/>
        <line x1="94" y1="67" x2="296" y2="52" stroke="#fff3d6" stroke-width="0.9" stroke-opacity="0.8"/>

        <!-- Distant curved 3D NASA panel -->
        <rect x="192" y="28" width="136" height="92" rx="11" fill="rgba(10,18,32,0.88)" stroke="rgba(124,198,255,0.75)" stroke-width="1.8"/>
        <rect x="204" y="48" width="46" height="44" rx="6" fill="rgba(124,198,255,0.14)" stroke="rgba(124,198,255,0.35)"/>
        <rect x="258" y="64" width="58" height="6" rx="3" fill="rgba(255,255,255,0.35)"/>
        <rect x="258" y="76" width="44" height="5" rx="2.5" fill="rgba(255,255,255,0.22)"/>
        <!-- Highlighted ✕ CLOSE button being targeted from afar -->
        <rect x="276" y="38" width="42" height="20" rx="6" fill="rgba(242,108,86,0.38)" stroke="#ffaa96" stroke-width="1.8"/>
        <text x="297" y="51" text-anchor="middle" fill="#fff" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">✕ CLOSE</text>
        <!-- Glowing golden cursor reticle right on CLOSE button -->
        <circle cx="296" cy="52" r="9" stroke="#ffe19e" stroke-width="2" class="svg-pulse-ring"/>
        <circle cx="296" cy="52" r="3" fill="#ffffff"/>

        <text x="72" y="144" text-anchor="middle" fill="rgba(206,222,245,0.75)" font-family="JetBrains Mono, monospace" font-size="9.5">POINT + PINCH</text>
        <text x="260" y="144" text-anchor="middle" fill="#8ce3c4" font-family="JetBrains Mono, monospace" font-size="9.5">CLICK FROM UP TO 8M AWAY</text>
      </svg>
    `;
  }

  // lock_and_resize
  return `
    <svg class="gesture-svg" viewBox="0 0 360 156" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Left half: Solar System Area Lock golden ring -->
      <ellipse cx="96" cy="76" rx="60" ry="26" stroke="#f4b860" stroke-width="2" stroke-dasharray="6 4"/>
      <circle cx="96" cy="76" r="11" fill="#ff9f43" fill-opacity="0.8"/>
      <circle cx="62" cy="70" r="4.5" fill="#7cc6ff"/>
      <circle cx="132" cy="82" r="6" fill="#ebd4a2"/>
      <!-- Lock badge -->
      <rect x="66" y="24" width="60" height="20" rx="6" fill="rgba(244,184,96,0.22)" stroke="#f4b860" stroke-width="1.5"/>
      <text x="96" y="37" text-anchor="middle" fill="#ffe5b4" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">LOCKED</text>
      <text x="96" y="144" text-anchor="middle" fill="rgba(206,222,245,0.75)" font-family="JetBrains Mono, monospace" font-size="9.5">FREEZE ROOM AREA</text>

      <!-- Divider -->
      <line x1="180" y1="26" x2="180" y2="124" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>

      <!-- Right half: Pause -> Select Planet -> Increase Size -->
      <rect x="214" y="24" width="112" height="20" rx="6" fill="rgba(124,198,255,0.18)" stroke="#7cc6ff" stroke-width="1.4"/>
      <text x="270" y="37" text-anchor="middle" fill="#e5f4ff" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">PAUSE → SIZE +</text>
      <circle cx="270" cy="84" r="14" stroke="rgba(124,198,255,0.35)" stroke-width="1.2" stroke-dasharray="3 3"/>
      <circle cx="270" cy="84" r="26" fill="rgba(90,180,255,0.24)" stroke="#7cc6ff" stroke-width="2" class="svg-pulse-ring"/>
      <text x="270" y="88" text-anchor="middle" fill="#fff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">2.2×</text>
      <text x="270" y="144" text-anchor="middle" fill="#f4b860" font-family="JetBrains Mono, monospace" font-size="9.5">PER-PLANET SIZE</text>
    </svg>
  `;
}
