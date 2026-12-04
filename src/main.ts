/**
 * Blueroute Logistics — app entry.
 * Vite + TypeScript · GSAP (ScrollTrigger, MotionPath) · Lenis · Three.js
 */
import './styles/main.css';
import { onReady } from './lib/motion';
import { $ } from './lib/dom';
import { mountVehicles } from './vehicles/truck';
import { initPreloader, initPageTransitions } from './components/preloader';
import { initHeader } from './components/header';
import { initMagnetic } from './components/magnetic';
import { initReveals } from './components/reveals';
import { initFaq } from './components/faq';
import { initGallery } from './components/gallery';
import { initForms, initSegmented } from './components/forms';
import { initTruckScene, initHeroTruck, initRoad } from './scenes/truck';
import { initShip } from './scenes/ship';
import { initPlane, initRouteHeroes } from './scenes/plane';
import { initModes, initMapLines, initFooter } from './scenes/misc';

mountVehicles();
initHeader();
initMagnetic();
initFaq();
initGallery();
initForms();
initSegmented();
initPageTransitions();

// Three.js is only downloaded on pages that have the globe.
const globeHost = $('[data-globe]');
if (globeHost) void import('./scenes/globe').then(({ initGlobe }) => initGlobe(globeHost));

onReady(() => {
  initReveals();
  initTruckScene();
  initHeroTruck();
  initRoad();
  initShip();
  initPlane();
  initRouteHeroes();
  initModes();
  initMapLines();
  initFooter();
});

initPreloader();
