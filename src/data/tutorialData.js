import tutZoomImg from '../assets/tutorial/tut_zoom.jpg';
import tutThrowImg from '../assets/tutorial/tut_throw.jpg';
import tutRaycastImg from '../assets/tutorial/tut_raycast.jpg';
import tutWristMenuImg from '../assets/tutorial/tut_wrist_menu.jpg';

/**
 * Simple, high-clarity visual tutorial steps.
 * Each step is just: Big Image + Short Clear Instruction + Back / Next / Skip.
 * Covers both Meta Quest 3 Hand Tracking and Touch Plus Controllers (side grip + trigger).
 */
export const TUTORIAL_STORAGE_KEY = 'newmix_mr_tutorial_completed_v1';

export const TUTORIAL_STEPS = [
  {
    id: 'zoom',
    number: 1,
    title: 'Zoom In & Out',
    image: tutZoomImg,
    instruction:
      'Hands: pinch thumb + middle finger on BOTH hands and spread apart to zoom. Controllers: hold BOTH side grip buttons and spread apart (or use thumbstick).',
    accentHex: '#f4b860',
  },
  {
    id: 'throw',
    number: 2,
    title: 'Grab & Throw a Planet',
    image: tutThrowImg,
    instruction:
      'Hands: pinch any planet (or its axis) and throw it away. Controllers: hold the side grip button and throw. It sticks on the left and opens the NASA panel on the right.',
    accentHex: '#7cc6ff',
  },
  {
    id: 'raycast',
    number: 3,
    title: 'Point & Click From Far Away',
    image: tutRaycastImg,
    instruction:
      'Aim your hand or controller at any floating panel or dock button from across the room, then pinch or pull the trigger to click or close.',
    accentHex: '#8ce3c4',
  },
  {
    id: 'lock_pause',
    number: 4,
    title: 'Quick Menu: Left Wrist & Controller',
    image: tutWristMenuImg,
    instruction:
      'Hands: tap the glowing MENU button on your left wrist to open the Quick Controls card right above your hand (it hides automatically when your hand leaves view). Controllers: press A, B, X, or Y.',
    accentHex: '#f4b860',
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
