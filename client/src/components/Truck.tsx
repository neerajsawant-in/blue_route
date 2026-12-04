import truckSide from '../assets/img/truck-side.webp';
import wheel0 from '../assets/img/truck-wheel-0.webp';
import wheel1 from '../assets/img/truck-wheel-1.webp';
import wheel2 from '../assets/img/truck-wheel-2.webp';
import wheel3 from '../assets/img/truck-wheel-3.webp';
import wheel4 from '../assets/img/truck-wheel-4.webp';

/**
 * Photographic side view of the tractor-trailer. Each wheel's rim is a
 * separate circular cut-out laid exactly over the photo, so it can rotate in
 * place while the truck drives (see `rollWheels`). Geometry is in source-image
 * pixels and converted to percentages so the truck scales with its container.
 */
const PHOTO_W = 1916;
const PHOTO_H = 447;
/** Tyre radius in source pixels: sets how fast the wheels turn for a given distance. */
export const TYRE_R = 62;
const RIM_R = 44;
const WHEELS = [
  { src: wheel0, cx: 354, cy: 382 },
  { src: wheel1, cx: 502, cy: 382 },
  { src: wheel2, cx: 651, cy: 382 },
  { src: wheel3, cx: 1299, cy: 382 },
  { src: wheel4, cx: 1737, cy: 382 },
];
const pct = (v: number, of: number): string => `${(v / of) * 100}%`;

export function TruckSide() {
  return (
    <div className="truck-photo" style={{ aspectRatio: `${PHOTO_W} / ${PHOTO_H}` }} aria-hidden="true">
      <img className="truck-photo__body" src={truckSide} alt="" draggable={false} decoding="async" />
      {WHEELS.map((w) => (
        <img
          key={w.cx}
          className="wheel-spin"
          src={w.src}
          alt=""
          draggable={false}
          style={{
            left: pct(w.cx - RIM_R, PHOTO_W),
            top: pct(w.cy - RIM_R, PHOTO_H),
            width: pct(RIM_R * 2, PHOTO_W),
          }}
        />
      ))}
    </div>
  );
}


/**
 * Rolls the wheels of a truck that has travelled `distancePx` on screen.
 * Rolling without slipping: angle = distance / radius. Moving right (scroll
 * down) turns them clockwise; moving back (scroll up) turns them anticlockwise.
 */
export function rollWheels(truck: HTMLElement, wheels: HTMLElement[], distancePx: number): void {
  const scale = truck.getBoundingClientRect().width / PHOTO_W || 1;
  const deg = ((distancePx / (TYRE_R * scale)) * 180) / Math.PI;
  const t = `rotate(${deg.toFixed(2)}deg)`;
  for (const w of wheels) w.style.transform = t;
}
