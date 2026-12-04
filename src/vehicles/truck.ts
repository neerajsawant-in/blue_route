/**
 * Vector trucks drawn for Blueroute.
 * Side view: white cab-over tractor + 40ft blue container on a 3-axle trailer.
 * Wheels are `<g class="wheel-spin">` groups centred on (0,0) so they can be
 * rotated in place; see `rollWheels`.
 */

export const TRUCK_VIEWBOX_W = 1200;
export const WHEEL_R = 40;

const wheel = (cx: number, cy: number, r = WHEEL_R): string => `
  <g transform="translate(${cx} ${cy})">
    <circle r="${r}" fill="#121419"/>
    <circle r="${r - 4}" fill="none" stroke="#2b2f37" stroke-width="3" stroke-dasharray="4 5"/>
    <g class="wheel-spin">
      <circle r="${r * 0.64}" fill="url(#tkRim)"/>
      <circle r="${r * 0.64}" fill="none" stroke="#6d7684" stroke-width="2"/>
      <circle r="${r * 0.5}" fill="none" stroke="#9aa3b1" stroke-width="1.5"/>
      ${[45, 135, 225, 315].map((a) => `<ellipse cx="0" cy="${-r * 0.4}" rx="${r * 0.1}" ry="${r * 0.07}" fill="#3a404b" transform="rotate(${a})"/>`).join('')}
      <circle r="${r * 0.26}" fill="#3a414c"/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<circle cx="0" cy="${-r * 0.17}" r="1.9" fill="#d5dbe4" transform="rotate(${a})"/>`).join('')}
      <rect x="-1.5" y="${-r * 0.62}" width="3" height="${r * 0.12}" rx="1" fill="#e8463c"/>
    </g>
  </g>`;

const fender = (cx: number): string =>
  `<path d="M${cx - 52} 250 A52 52 0 0 1 ${cx + 52} 250" fill="none" stroke="#16191e" stroke-width="9"/>`;

const TRAILER_WHEELS = [120, 212, 304];
const DRIVE_WHEEL = 744;
const FRONT_WHEEL = 1088;
const WHEEL_Y = 282;

export const truckSide = (): string => `
<svg viewBox="0 0 ${TRUCK_VIEWBOX_W} 330" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="tkBox" x1="0" y1="22" x2="0" y2="222" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#4ea6ee"/><stop offset=".12" stop-color="#2f88de"/>
      <stop offset=".6" stop-color="#2377cf"/><stop offset="1" stop-color="#195eaf"/>
    </linearGradient>
    <pattern id="tkRibs" width="15" height="10" patternUnits="userSpaceOnUse">
      <rect width="6" height="10" fill="#ffffff" opacity=".10"/>
      <rect x="11" width="2" height="10" fill="#0b2c5e" opacity=".22"/>
    </pattern>
    <linearGradient id="tkCab" x1="0" y1="16" x2="0" y2="268" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f0f3f7"/><stop offset="1" stop-color="#d4dae3"/>
    </linearGradient>
    <linearGradient id="tkCabSide" x1="862" y1="0" x2="1158" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#000" stop-opacity=".08"/><stop offset=".25" stop-color="#000" stop-opacity="0"/>
      <stop offset=".92" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/>
    </linearGradient>
    <linearGradient id="tkGlass" x1="0" y1="66" x2="0" y2="152" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#4a5a74"/><stop offset=".4" stop-color="#202a3b"/><stop offset="1" stop-color="#111722"/>
    </linearGradient>
    <linearGradient id="tkChrome" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f4f6fa"/><stop offset=".5" stop-color="#a7b0be"/><stop offset="1" stop-color="#e1e6ed"/>
    </linearGradient>
    <radialGradient id="tkRim" cx=".4" cy=".35" r=".8">
      <stop offset="0" stop-color="#f2f5f9"/><stop offset=".7" stop-color="#b6bfcc"/><stop offset="1" stop-color="#8b95a4"/>
    </radialGradient>
    <radialGradient id="tkBeam" cx="0" cy=".5" r="1">
      <stop offset="0" stop-color="#fff7d6" stop-opacity=".8"/><stop offset="1" stop-color="#fff7d6" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <ellipse cx="600" cy="322" rx="590" ry="9" fill="#000" opacity=".16"/>
  <path d="M1166 216 L1420 180 L1420 270 Z" fill="url(#tkBeam)" opacity=".45"/>

  <!-- trailer chassis, guards, landing gear -->
  <rect x="30" y="222" width="800" height="16" fill="#23272f"/>
  <rect x="26" y="236" width="24" height="26" rx="2" fill="#1b1e24"/>
  <rect x="22" y="240" width="8" height="12" rx="1" fill="#e8463c"/>
  <rect x="380" y="246" width="320" height="10" rx="2" fill="#a2abb6"/>
  <rect x="380" y="256" width="320" height="3" fill="#6f7884"/>
  <rect x="528" y="238" width="10" height="50" fill="#3a3f48"/><rect x="516" y="286" width="34" height="8" rx="2" fill="#2a2e35"/>
  ${TRAILER_WHEELS.map(fender).join('')}${fender(DRIVE_WHEEL)}

  <!-- container -->
  <rect x="30" y="22" width="800" height="200" fill="url(#tkBox)"/>
  <rect x="30" y="22" width="800" height="200" fill="url(#tkRibs)"/>
  <rect x="30" y="22" width="800" height="8" fill="#1d5ea8"/>
  <rect x="30" y="214" width="800" height="8" fill="#164f90"/>
  <rect x="30" y="22" width="14" height="14" fill="#123f74"/><rect x="816" y="22" width="14" height="14" fill="#123f74"/>
  <rect x="30" y="208" width="14" height="14" fill="#123f74"/><rect x="816" y="208" width="14" height="14" fill="#123f74"/>
  <path d="M52 34 V210 M70 34 V210" stroke="#14549c" stroke-width="3"/>
  <rect x="46" y="118" width="30" height="7" rx="2" fill="#14549c"/>
  <g transform="translate(450 0)" text-anchor="middle" opacity=".96">
    <path d="M-46 84 Q0 52 46 84" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M-30 90 Q0 70 30 90" stroke="#bfe6ff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <text y="148" font-family="Saira, 'Helvetica Neue', Arial, sans-serif" font-weight="800" font-size="66" letter-spacing="3" fill="#ffffff">BLUEROUTE</text>
    <text y="178" font-family="'Helvetica Neue', Arial, sans-serif" font-weight="500" font-size="17" letter-spacing="5" fill="#dceeff">LOGISTICS INDIA PVT. LTD.</text>
  </g>

  <!-- tractor chassis, fuel tank, steps -->
  <rect x="780" y="236" width="380" height="14" fill="#23272f"/>
  <rect x="862" y="238" width="176" height="30" fill="#2a2f38"/>
  <rect x="884" y="240" width="96" height="28" rx="12" fill="url(#tkChrome)" stroke="#8c96a5"/>
  <rect x="994" y="244" width="40" height="8" rx="2" fill="#15181d"/><rect x="994" y="258" width="40" height="8" rx="2" fill="#15181d"/>

  <!-- cab -->
  <rect x="846" y="34" width="20" height="200" rx="4" fill="#20242b"/>
  <path d="M862 250 L862 42 Q864 18 892 16 L1108 16 Q1132 18 1137 42 L1150 150 Q1158 162 1158 184 L1158 268 L1038 268 L1038 238 L862 238 Z" fill="url(#tkCab)" stroke="#c6cdd7" stroke-width="2"/>
  <path d="M862 250 L862 42 Q864 18 892 16 L1108 16 Q1132 18 1137 42 L1150 150 Q1158 162 1158 184 L1158 268 L1038 268 L1038 238 L862 238 Z" fill="url(#tkCabSide)"/>
  <path d="M870 30 H1120" stroke="#ffffff" stroke-width="4" opacity=".9"/>
  <path d="M1048 66 L1124 66 Q1130 66 1131 72 L1140 150 L1048 150 Z" fill="url(#tkGlass)"/>
  <path d="M1056 72 L1090 72 L1064 112 Z" fill="#ffffff" opacity=".14"/>
  <path d="M1040 60 V236" stroke="#c2c9d3" stroke-width="2"/>
  <rect x="1050" y="166" width="22" height="5" rx="2" fill="#8f98a6"/>
  <text x="950" y="200" text-anchor="middle" font-family="Saira, Arial, sans-serif" font-weight="800" font-size="20" letter-spacing="2" fill="#1f63d6">BLUEROUTE</text>
  <path d="M884 212 H1020" stroke="#1f63d6" stroke-width="3" stroke-linecap="round"/>
  <!-- front: arch, bumper, lights, mirror -->
  <path d="M1034 268 A56 56 0 0 1 1146 268 Z" fill="#16191e"/>
  <rect x="1140" y="196" width="26" height="80" rx="5" fill="#1a1d23"/>
  <rect x="1150" y="206" width="16" height="12" rx="3" fill="#f3f6fb"/>
  <rect x="1152" y="224" width="14" height="5" rx="2" fill="#ffb02e"/>
  <path d="M1138 92 L1158 84" stroke="#1a1d23" stroke-width="4"/>
  <rect x="1154" y="64" width="11" height="66" rx="4" fill="#1a1d23"/>

  ${TRAILER_WHEELS.map((x) => wheel(x, WHEEL_Y)).join('')}
  ${wheel(DRIVE_WHEEL, WHEEL_Y)}${wheel(FRONT_WHEEL, WHEEL_Y)}
</svg>`;

export const truckTop = (): string => {
  let ribs = '';
  for (let y = 30; y < 446; y += 20) ribs += `M17 ${y}H153`;
  return `
<svg viewBox="0 0 170 660" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="ttBox" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b62b3"/><stop offset=".5" stop-color="#4ea6ee"/><stop offset="1" stop-color="#1b62b3"/></linearGradient>
    <linearGradient id="ttCab" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd6df"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd6df"/></linearGradient>
    <linearGradient id="ttBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient>
  </defs>
  <path d="M30 640 L-10 660 L180 660 L140 640 Z" fill="url(#ttBeam)"/>
  <rect x="15" y="8" width="140" height="440" rx="4" fill="url(#ttBox)" stroke="#164f90" stroke-width="2"/>
  <path d="${ribs}" stroke="#0b2c5e" stroke-opacity=".25" stroke-width="2"/>
  <text x="85" y="228" transform="rotate(90 85 228)" text-anchor="middle" dominant-baseline="middle" font-family="Saira, Arial, sans-serif" font-weight="800" font-size="40" letter-spacing="3" fill="#ffffff">BLUEROUTE</text>
  <rect x="68" y="448" width="34" height="26" fill="#1a1f2e"/>
  <rect x="22" y="470" width="126" height="160" rx="20" fill="url(#ttCab)" stroke="#aab3c2"/>
  <rect x="30" y="476" width="110" height="36" rx="12" fill="#e3e8ee"/>
  <path d="M30 592 Q85 576 140 592 L136 618 Q85 610 34 618 Z" fill="#141b28"/>
  <rect x="4" y="566" width="18" height="10" rx="3" fill="#1a1f2e"/><rect x="148" y="566" width="18" height="10" rx="3" fill="#1a1f2e"/>
  <ellipse cx="40" cy="628" rx="9" ry="4" fill="#fff6c8"/><ellipse cx="130" cy="628" rx="9" ry="4" fill="#fff6c8"/>
</svg>`;
};

/**
 * Rolls the wheels for a truck that has travelled `distancePx` on screen.
 * Rolling without slipping: angle = distance / radius. Moving right (scroll
 * down) turns the wheels clockwise; moving back (scroll up) turns them
 * anticlockwise.
 */
export function rollWheels(svg: SVGSVGElement, wheels: SVGGElement[], distancePx: number): void {
  const scale = svg.getBoundingClientRect().width / TRUCK_VIEWBOX_W || 1;
  const deg = ((distancePx / scale / WHEEL_R) * 180) / Math.PI;
  const t = `rotate(${deg.toFixed(2)})`;
  for (const w of wheels) w.setAttribute('transform', t);
}

export function mountVehicles(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-vehicle]').forEach((el) => {
    const kind = el.dataset.vehicle;
    if (kind === 'truck-side') el.innerHTML = truckSide();
    else if (kind === 'truck-top') el.innerHTML = truckTop();
  });
}
