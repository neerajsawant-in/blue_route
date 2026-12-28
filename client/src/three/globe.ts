/**
 * Home hero globe (Three.js): dotted land, fresnel rim, atmosphere and
 * animated freight routes out of Mumbai. Loaded as its own chunk.
 */
import * as THREE from 'three';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection, MultiPolygon, Polygon, Position } from 'geojson';
import landTopo from 'world-atlas/land-110m.json';
import { reduceMotion } from '../lib/motion';

type LatLon = readonly [lat: number, lon: number];

const R = 1;
const HUB: LatLon = [19.07, 72.87]; // Mumbai
const DESTINATIONS: LatLon[] = [
  [28.61, 77.21], [22.57, 88.36], [13.08, 80.27], [12.97, 77.59], [23.02, 72.57], [26.91, 75.79], [17.38, 78.48],
  [25.2, 55.27], [1.35, 103.82], [31.23, 121.47], [51.92, 4.48], [53.55, 9.99], [51.5, -0.12], [40.71, -74.0],
  [-33.86, 151.2], [22.3, 114.17], [6.93, 79.85], [-26.2, 28.04], [35.68, 139.69],
];

const toVec = ([lat, lon]: LatLon, r = R): THREE.Vector3 => {
  const phi = ((90 - lat) * Math.PI) / 180;
  const th = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
};

/** Rasterise land polygons to an equirectangular mask for dot placement. */
function buildLandMask(): (lat: number, lon: number) => boolean {
  const topo = landTopo as unknown as Topology<{ land: GeometryCollection }>;
  const land = feature(topo, topo.objects.land) as FeatureCollection<Polygon | MultiPolygon>;
  const W = 1440, H = 720;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return () => Math.random() < 0.3;
  const px = (p: Position): [number, number] => [(((p[0] ?? 0) + 180) / 360) * W, ((90 - (p[1] ?? 0)) / 180) * H];
  ctx.beginPath();
  for (const f of land.features) {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const poly of polys) for (const ring of poly) {
      ring.forEach((c, i) => {
        const [x, y] = px(c);
        const prev = ring[i - 1];
        if (i === 0 || (prev && Math.abs(x - px(prev)[0]) > W / 2)) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
    }
  }
  ctx.fillStyle = '#fff';
  ctx.fill('evenodd');
  const data = ctx.getImageData(0, 0, W, H).data;
  return (lat, lon) => {
    const x = Math.min(W - 1, Math.max(0, Math.floor(((lon + 180) / 360) * W)));
    const y = Math.min(H - 1, Math.max(0, Math.floor(((90 - lat) / 180) * H)));
    return (data[(y * W + x) * 4 + 3] ?? 0) > 128;
  };
}

const fresnelVertex = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`;
export function initGlobe(host: HTMLElement): () => void {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  // Antialiasing costs a lot on high-density screens, where it is barely visible anyway.
  const renderer = new THREE.WebGLRenderer({ antialias: dpr < 1.5, alpha: true, powerPreference: 'default' });
  renderer.setPixelRatio(dpr);
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 4.2);
  const outer = new THREE.Group();
  const spin = new THREE.Group();
  // Holds the visitor's own rotation, between the fixed tilt (outer) and the slow drift (spin).
  const turn = new THREE.Group();
  outer.add(turn);
  turn.add(spin);
  scene.add(outer);

  // core sphere with rim light
  spin.add(new THREE.Mesh(
    new THREE.SphereGeometry(R, 96, 96),
    new THREE.ShaderMaterial({
      uniforms: { cA: { value: new THREE.Color('#050b22') }, cRim: { value: new THREE.Color('#2f7bff') }, cRim2: { value: new THREE.Color('#7ccff2') } },
      vertexShader: fresnelVertex,
      fragmentShader: /* glsl */ `uniform vec3 cA; uniform vec3 cRim; uniform vec3 cRim2; varying vec3 vN; varying vec3 vV;
        void main(){ float f = pow(1. - max(dot(vN, vV), 0.), 2.6); gl_FragColor = vec4(mix(cA, cRim, f*.9) + cRim2*pow(f,6.)*.9, 1.); }`,
    }),
  ));

  // atmosphere
  outer.add(new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.18, 64, 64),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      uniforms: { c: { value: new THREE.Color('#2f6bff') } },
      vertexShader: fresnelVertex,
      fragmentShader: /* glsl */ `uniform vec3 c; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 3.0); gl_FragColor = vec4(c, 1.0) * f * 1.35; }`,
    }),
  ));

  // graticule
  const grat = new THREE.LineBasicMaterial({ color: 0x2f7bff, transparent: true, opacity: 0.07 });
  for (let lat = -60; lat <= 60; lat += 30) {
    const pts: THREE.Vector3[] = [];
    for (let lon = -180; lon <= 180; lon += 4) pts.push(toVec([lat, lon], R * 1.001));
    spin.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), grat));
  }
  for (let lon = -180; lon < 180; lon += 30) {
    const pts: THREE.Vector3[] = [];
    for (let lat = -90; lat <= 90; lat += 4) pts.push(toVec([lat, lon], R * 1.001));
    spin.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), grat));
  }

  // land dots on a fibonacci lattice
  {
    const isLand = buildLandMask();
    const N = 60000, golden = Math.PI * (3 - Math.sqrt(5));
    const pos: number[] = [], sizes: number[] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = golden * i;
      const lat = (Math.asin(y) * 180) / Math.PI;
      let lon = (Math.atan2(Math.sin(th) * rad, -Math.cos(th) * rad) * 180) / Math.PI - 180;
      if (lon < -180) lon += 360;
      if (!isLand(lat, lon)) continue;
      const v = toVec([lat, lon], R * 1.004);
      pos.push(v.x, v.y, v.z);
      sizes.push(0.85 + Math.random() * 0.4);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
    spin.add(new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uPx: { value: renderer.getPixelRatio() }, uCol: { value: new THREE.Color('#9fdcff') }, uCol2: { value: new THREE.Color('#2f7bff') } },
      vertexShader: /* glsl */ `attribute float aSize; uniform float uPx; varying float vF;
        void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vec3 n = normalize(normalMatrix*normalize(position)); vF = dot(n, normalize(-mv.xyz));
          gl_PointSize = aSize * 2.4 * uPx * (3.6 / -mv.z); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: /* glsl */ `uniform vec3 uCol; uniform vec3 uCol2; varying float vF;
        void main(){ if(length(gl_PointCoord-.5)>.5) discard; gl_FragColor = vec4(mix(uCol2, uCol, smoothstep(.1,.8,vF))*1.15, smoothstep(-.05,.35,vF)); }`,
    })));
  }

  // routes
  interface Arc { mat: THREE.ShaderMaterial; ring: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>; delay: number; dur: number }
  const arcs: Arc[] = [];
  const hub = toVec(HUB);
  const facing = (m: THREE.Object3D, at: THREE.Vector3): void => m.lookAt(at.clone().multiplyScalar(2));

  DESTINATIONS.forEach((dest, i) => {
    const end = toVec(dest);
    const dist = hub.distanceTo(end);
    const mid = hub.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(R + dist * 0.38);
    const curve = new THREE.QuadraticBezierCurve3(hub.clone().multiplyScalar(1.005), mid, end.clone().multiplyScalar(1.005));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uT: { value: 0 }, uHead: { value: 0 }, uC: { value: new THREE.Color('#7ccff2') }, uC2: { value: new THREE.Color('#2f7bff') } },
      vertexShader: /* glsl */ `varying float vT; void main(){ vT = uv.x; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: /* glsl */ `uniform float uT; uniform float uHead; uniform vec3 uC; uniform vec3 uC2; varying float vT;
        void main(){ if (vT > uT) discard; float head = smoothstep(uHead-.18, uHead, vT) * step(vT, uHead); gl_FragColor = vec4(mix(uC2, uC, head), .55 + head*.45); }`,
    });
    spin.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 96, 0.0032, 6, false), mat));

    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.008, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    dot.position.copy(end.clone().multiplyScalar(1.006));
    facing(dot, end);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.012, 0.016, 32), new THREE.MeshBasicMaterial({ color: 0x7ccff2, transparent: true }));
    ring.position.copy(dot.position);
    facing(ring, end);
    spin.add(dot, ring);
    arcs.push({ mat, ring, delay: i * 0.35, dur: 2.2 + dist * 0.6 });
  });

  const hubDot = new THREE.Mesh(new THREE.CircleGeometry(0.018, 24), new THREE.MeshBasicMaterial({ color: 0x7ccff2 }));
  hubDot.position.copy(hub.clone().multiplyScalar(1.007));
  facing(hubDot, hub);
  spin.add(hubDot);
  const hubRings = [0, 1, 2].map(() => {
    const r = new THREE.Mesh(new THREE.RingGeometry(0.022, 0.026, 48), new THREE.MeshBasicMaterial({ color: 0x7ccff2, transparent: true }));
    r.position.copy(hubDot.position);
    facing(r, hub);
    spin.add(r);
    return r;
  });

  // orientation: India toward camera
  const face = toVec([16, 76]);
  const baseY = Math.atan2(-face.x, face.z);
  outer.rotation.set(0.32, 0, -0.12);

  const isMobile = (): boolean => host.clientWidth < 900;
  const layout = (): void => {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    outer.position.x = isMobile() ? 0 : 0.95;
  };
  layout();
  const ro = new ResizeObserver(layout);
  ro.observe(host);

  // Drag to turn the globe any way. Listeners sit on the hero, because its text lies over the canvas.
  const area = host.parentElement ?? host;
  let touched = false; // after the first drag the globe stays where it was put (no mouse tilt)
  let dragId: number | null = null;
  let lastX = 0, lastY = 0, lastMove = 0;
  const glide = { x: 0, y: 0 };
  const axis = new THREE.Vector3(), tilt = new THREE.Quaternion(), step = new THREE.Quaternion(), centre = new THREE.Vector3();

  /** Globe radius on screen, in CSS pixels. */
  const radiusPx = (): number =>
    (outer.scale.x * R * host.clientHeight) / 2 / (camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  const overGlobe = (e: PointerEvent): boolean => {
    if (e.target instanceof Element && e.target.closest('a, button, .ticker')) return false;
    const box = host.getBoundingClientRect();
    centre.copy(outer.position).project(camera);
    const x = box.left + ((centre.x + 1) / 2) * box.width;
    const y = box.top + ((1 - centre.y) / 2) * box.height;
    return Math.hypot(e.clientX - x, e.clientY - y) < radiusPx() * 1.08;
  };
  /** Turn by a screen distance, so the surface follows the pointer. */
  const turnBy = (dx: number, dy: number): void => {
    const len = Math.hypot(dx, dy);
    if (!len) return;
    axis.set(dy / len, dx / len, 0).applyQuaternion(tilt.copy(outer.quaternion).invert());
    turn.quaternion.premultiply(step.setFromAxisAngle(axis, len / radiusPx())).normalize();
  };
  const onDown = (e: PointerEvent): void => {
    if (dragId !== null || e.button !== 0 || !overGlobe(e)) return;
    dragId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    lastMove = e.timeStamp;
    glide.x = glide.y = 0;
    area.setPointerCapture(e.pointerId);
    area.style.cursor = 'grabbing';
  };
  const onDrag = (e: PointerEvent): void => {
    if (dragId === null) {
      if (e.pointerType === 'mouse') area.style.cursor = overGlobe(e) ? 'grab' : '';
      return;
    }
    if (e.pointerId !== dragId) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    if (!dx && !dy) return;
    touched = true;
    lastX = e.clientX;
    lastY = e.clientY;
    // Speed in px per 60 fps frame, smoothed, for the glide after release.
    const frames = Math.max(1, (e.timeStamp - lastMove) / 16.7);
    lastMove = e.timeStamp;
    glide.x = glide.x * 0.6 + (dx / frames) * 0.4;
    glide.y = glide.y * 0.6 + (dy / frames) * 0.4;
    // A hard flick glides about a sixth of a turn at most.
    const over = Math.hypot(glide.x, glide.y) / 25;
    if (over > 1) {
      glide.x /= over;
      glide.y /= over;
    }
    turnBy(dx, dy);
  };
  const onUp = (e: PointerEvent): void => {
    if (e.pointerId !== dragId) return;
    dragId = null;
    area.style.cursor = '';
    // Held still before letting go, scrolled instead (cancel) or prefers less motion: no glide.
    if (reduceMotion || e.type === 'pointercancel' || e.timeStamp - lastMove > 80) glide.x = glide.y = 0;
  };
  const onSelect = (e: Event): void => {
    if (dragId !== null) e.preventDefault();
  };
  area.addEventListener('pointerdown', onDown);
  area.addEventListener('pointermove', onDrag);
  area.addEventListener('pointerup', onUp);
  area.addEventListener('pointercancel', onUp);
  area.addEventListener('selectstart', onSelect);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e: MouseEvent): void => {
    if (touched) return;
    mouse.tx = e.clientX / window.innerWidth - 0.5;
    mouse.ty = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener('mousemove', onMove, { passive: true });

  let intro = reduceMotion ? 1 : 0.0001;
  let visible = true;
  const io = new IntersectionObserver(([entry]) => void (visible = entry?.isIntersecting ?? true));
  io.observe(host);
  const clock = new THREE.Clock();

  // Phones redraw at ~30 fps: the globe moves slowly, and it halves the battery and CPU cost.
  const minFrameGap = isMobile() ? 1 / 31 : 0;
  let lastFrame = -1;
  renderer.setAnimationLoop(() => {
    if (!visible || document.hidden) return;
    const t = clock.getElapsedTime();
    const gliding = Math.abs(glide.x) + Math.abs(glide.y) > 0.05;
    if (minFrameGap && dragId === null && !gliding && t - lastFrame < minFrameGap) return;
    const frames = Math.min(4, Math.max(0, t - lastFrame) * 60);
    lastFrame = t;
    if (dragId === null && gliding) {
      turnBy(glide.x * frames, glide.y * frames);
      const slow = Math.pow(0.95, frames);
      glide.x *= slow;
      glide.y *= slow;
    }
    if (intro < 1) intro = Math.min(1, intro + 0.012);
    const ease = 1 - Math.pow(1 - intro, 3);
    const scrollP = Math.min(1, window.scrollY / window.innerHeight);

    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    spin.rotation.y = baseY - 0.42 + Math.sin(t * 0.08) * 0.2 + mouse.x * 0.25 - (1 - ease) * 1.4;
    outer.rotation.x = 0.32 + mouse.y * 0.15;
    outer.scale.setScalar((isMobile() ? 0.95 : 1.28) * (0.75 + ease * 0.25) * (1 + scrollP * 0.25));
    outer.position.y = (isMobile() ? -0.55 : 0.05) - scrollP * 0.45;
    renderer.domElement.style.opacity = String(ease * (1 - scrollP * 0.5));

    for (const a of arcs) {
      const cycle = a.dur + 2.4;
      const local = (((t - a.delay) % cycle) + cycle) % cycle;
      const p = Math.min(1, local / a.dur);
      const fade = local > a.dur + 1.6 ? 1 - (local - a.dur - 1.6) / 0.8 : 1;
      const u = a.mat.uniforms;
      if (u.uT) u.uT.value = t < a.delay ? 0 : p * fade;
      if (u.uHead) u.uHead.value = p;
      const rp = p >= 1 ? ((local - a.dur) % 1.2) / 1.2 : 0;
      a.ring.scale.setScalar(1 + rp * 2);
      a.ring.material.opacity = p >= 1 ? (1 - rp) * fade : 0;
    }
    hubRings.forEach((r, i) => {
      const k = (t * 0.5 + i / 3) % 1;
      r.scale.setScalar(1 + k * 2.2);
      r.material.opacity = 1 - k;
    });
    renderer.render(scene, camera);
  });

  // Called when the React component unmounts (route change / StrictMode).
  return () => {
    renderer.setAnimationLoop(null);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener('mousemove', onMove);
    area.removeEventListener('pointerdown', onDown);
    area.removeEventListener('pointermove', onDrag);
    area.removeEventListener('pointerup', onUp);
    area.removeEventListener('pointercancel', onUp);
    area.removeEventListener('selectstart', onSelect);
    area.style.cursor = '';
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Line) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m: THREE.Material) => m.dispose());
      }
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}
