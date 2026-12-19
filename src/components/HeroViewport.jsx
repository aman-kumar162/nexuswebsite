import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import * as THREE from 'three';
import { PORTFOLIO_PROJECTS } from '../data/studioData';

const site = (id) => PORTFOLIO_PROJECTS.find((p) => p.id === id);
const SITES = ['krisaw-india', 'dashing-loots', 'palace-junga', 'marvel-adventures'].map(site);

// Order matches the rotating headline words in HomePage.
const MODES = [
  { id: 'krisaw-india', front: 0 },
  { id: 'dashing-loots', front: 1 },
  { id: 'palace-junga', front: 2 },
  { id: 'marvel-adventures', front: 3 },
  { meta: 'REAL-TIME 3D', stat: '4K PBR PIPELINE' },
  { meta: 'UNITY XR', stat: 'HDRP // 90 FPS' },
  { meta: 'MULTIPLAYER GAMES', stat: '15+ TITLES' }
].map((m) => (m.id ? { ...m, meta: site(m.id).title, stat: site(m.id).domain } : m));

const VIOLET = 0x7c6cff, CYAN = 0x22d3ee, PINK = 0xec4899, DARK = 0x141a3a;
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, metalness: 0.5, roughness: 0.3, ...o });
const glow = (color) => mat(color, { emissive: color, emissiveIntensity: 0.9, metalness: 0.1 });
const mesh = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); return o; };
const flat = (color) => new THREE.MeshBasicMaterial({ color });

// ---- real client sites on floating 3D browser windows ----
const W = 3.0, H = 1.9;
const loader = new THREE.TextureLoader();
function shot(url) {
  const m = new THREE.MeshBasicMaterial({ color: 0xffffff });
  loader.load(url, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    // "cover" crop anchored to the top of the page, like a browser view
    const ia = tex.image.width / tex.image.height, pa = W / H;
    if (ia < pa) { tex.repeat.y = ia / pa; tex.offset.y = 1 - tex.repeat.y; }
    else { tex.repeat.x = pa / ia; }
    m.map = tex; m.needsUpdate = true;
  });
  return m;
}

function buildBrowser(s, { x = 0, y = 0, z = 0, ry = 0, dim = false } = {}) {
  const g = new THREE.Group();
  const box = (w, h, d, m, px = 0, py = 0, pz = 0) => mesh(new THREE.BoxGeometry(w, h, d), m, px, py, pz);
  g.add(box(W + 0.16, H + 0.42, 0.1, mat(DARK, { metalness: 0.6 })));
  g.add(box(W + 0.16, 0.06, 0.12, flat(dim ? VIOLET : CYAN), 0, H / 2 + 0.2, 0));
  [PINK, 0xfacc15, CYAN].forEach((c, i) => g.add(mesh(new THREE.SphereGeometry(0.045, 12, 12), flat(c), -W / 2 + 0.1 + i * 0.13, H / 2 + 0.03, 0.07)));
  g.add(box(1.5, 0.11, 0.02, flat(0x27315a), 0.2, H / 2 + 0.03, 0.06));
  g.add(mesh(new THREE.PlaneGeometry(W, H), shot(s.image), 0, -0.1, 0.06));
  if (dim) g.traverse((o) => { if (o.material?.color) o.material.color.multiplyScalar(0.45); });
  g.position.set(x, y, z);
  g.rotation.y = ry;
  return g;
}

function buildSites(front) {
  const g = new THREE.Group();
  g.add(buildBrowser(SITES[front]));
  g.add(buildBrowser(SITES[(front + 1) % 4], { x: 1.5, y: 0.45, z: -1.5, ry: -0.35, dim: true }));
  g.add(buildBrowser(SITES[(front + 2) % 4], { x: -1.6, y: -0.3, z: -1.8, ry: 0.35, dim: true }));
  return g;
}

// ---- 3D / XR / game models ----
function build3D() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.TorusKnotGeometry(0.75, 0.26, 180, 24), mat(VIOLET, { metalness: 0.85, roughness: 0.15 })));
  const shell = mesh(new THREE.IcosahedronGeometry(1.45, 1), new THREE.MeshBasicMaterial({ color: CYAN, wireframe: true, transparent: true, opacity: 0.35 }));
  shell.name = 'spin';
  g.add(shell);
  return g;
}

function buildXR() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(2.1, 1, 0.9), mat(0x4552a8, { roughness: 0.4 })));
  g.add(mesh(new THREE.BoxGeometry(2.0, 0.85, 0.06), mat(0x05070f, { metalness: 0.9, roughness: 0.1 }), 0, 0, 0.47));
  [-0.5, 0.5].forEach((x) => {
    const lens = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 32), glow(CYAN), x, 0, 0.51);
    lens.rotation.x = Math.PI / 2;
    g.add(lens);
  });
  g.add(mesh(new THREE.BoxGeometry(2.1, 0.06, 0.05), glow(VIOLET), 0, 0.5, 0.2));
  const strap = mesh(new THREE.TorusGeometry(1.0, 0.07, 12, 48), mat(0x0f1430));
  strap.rotation.y = Math.PI / 2; strap.scale.set(1, 0.8, 1.15); strap.position.z = -0.55;
  g.add(strap);
  g.rotation.x = 0.15;
  return g;
}

function buildGame() {
  const g = new THREE.Group();
  const body = mat(0x4552a8, { roughness: 0.35 });
  g.add(mesh(new THREE.BoxGeometry(1.9, 0.7, 0.45), body));
  [-1, 1].forEach((s) => {
    const grip = mesh(new THREE.SphereGeometry(0.5, 32, 24), body, s * 0.95, -0.2, 0);
    grip.scale.set(0.8, 1.3, 0.5);
    grip.rotation.z = s * 0.25;
    g.add(grip);
  });
  [-0.55, 0.45].forEach((x, i) => {
    const stick = mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.18, 24), mat(0x05070f), x, i ? -0.1 : 0.05, 0.3);
    stick.rotation.x = Math.PI / 2;
    g.add(stick);
  });
  [[0.8, 0.22, CYAN], [0.98, 0.05, PINK], [0.62, 0.05, VIOLET], [0.8, -0.12, 0xfacc15]].forEach(([x, y, c]) => g.add(mesh(new THREE.SphereGeometry(0.075, 16, 16), glow(c), x, y + 0.15, 0.25)));
  g.add(mesh(new THREE.BoxGeometry(0.34, 0.09, 0.07), mat(0x05070f), -0.8, 0.2, 0.25));
  g.add(mesh(new THREE.BoxGeometry(0.09, 0.34, 0.07), mat(0x05070f), -0.8, 0.2, 0.25));
  g.add(mesh(new THREE.BoxGeometry(1.4, 0.04, 0.05), glow(VIOLET), 0, 0.37, 0.1));
  g.rotation.x = 0.2;
  return g;
}

export default function HeroViewport({ mode = 0, onOpenPortfolio, onOpenLibrary }) {
  const hostRef = useRef(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const m = MODES[mode] || MODES[0];

  useEffect(() => {
    const host = hostRef.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.set(0, 0.2, 8.2);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);
    const p1 = new THREE.PointLight(VIOLET, 60, 14); p1.position.set(-3, 1, 3); scene.add(p1);
    const p2 = new THREE.PointLight(CYAN, 60, 14); p2.position.set(3, -1, 2); scene.add(p2);

    const ring = mesh(new THREE.RingGeometry(2.4, 2.47, 96), new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.5, side: THREE.DoubleSide }), 0, -1.7, 0);
    ring.rotation.x = -Math.PI / 2; scene.add(ring);

    const pts = new Float32Array(240 * 3).map(() => (Math.random() - 0.5) * 11);
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xa9b3d6, size: 0.03, transparent: true, opacity: 0.7 }));
    scene.add(dust);

    // other models are ~2 units wide; sites need to be scaled down to fit the same frame
    const sites = [0, 1, 2, 3].map(buildSites);
    const models = [...sites, build3D(), buildXR(), buildGame()];
    const base = models.map((o) => (sites.includes(o) ? 0.95 : 1));
    const stage = new THREE.Group();
    models.forEach((o) => { o.scale.setScalar(0.0001); stage.add(o); });
    scene.add(stage);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(host); resize();

    const ptr = { x: 0, y: 0 };
    const move = (e) => {
      const r = host.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ptr.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const leave = () => { ptr.x = 0; ptr.y = 0; };
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf, t = 0, spin = 0;
    const loop = () => {
      t += 0.016; spin += reduced ? 0 : 0.008;
      const active = modeRef.current;
      models.forEach((o, i) => {
        const target = i === active ? base[i] : 0;
        const s = o.scale.x + (target - o.scale.x) * 0.1;
        o.scale.setScalar(Math.max(s, 0.0001));
        o.visible = s >= 0.005;
        const sh = o.getObjectByName('spin');
        if (sh) { sh.rotation.y = spin * 1.5; sh.rotation.x = spin; }
      });
      // websites sway (stay readable); 3D / XR / game models spin fully
      const isSite = sites.includes(models[active]);
      stage.rotation.y = (isSite ? (reduced ? 0 : Math.sin(t * 0.6) * 0.3) : spin) + ptr.x * 0.5;
      stage.rotation.x = ptr.y * 0.25;
      stage.position.y = Math.sin(t * 1.4) * 0.08;
      dust.rotation.y = t * 0.03;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    // render only while the hero is on screen and the tab is visible
    let onScreen = true;
    const sync = () => {
      const run = onScreen && !document.hidden;
      if (run && !raf) loop();
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); });
    io.observe(host);
    document.addEventListener('visibilitychange', sync);
    loop();

    return () => {
      cancelAnimationFrame(raf); raf = 0; ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose?.(); });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);

  const goto = () => (m.id ? onOpenPortfolio(m.id) : onOpenLibrary());

  return (
    <div className="nf-stage">
      <div ref={hostRef} style={{ position: 'absolute', inset: 0 }} />
      <div className="nf-stage-caption">
        <div>
          <div className="nf-mono" style={{ fontSize: '0.66rem', color: 'var(--nf-muted-dark)' }}>0{mode + 1} // {m.stat}</div>
          <strong>{m.meta}</strong>
        </div>
        <button type="button" className="nf-mono" onClick={goto}>
          {m.id ? 'VIEW CASE STUDY' : 'OPEN 3D LIBRARY'} <ArrowUpRight size={13} />
        </button>
      </div>
    </div>
  );
}
