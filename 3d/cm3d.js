// Chef Magic interactive 3D, Troopod sample for Wonderchef.
// Everything is built procedurally from Wonderchef's product photos. Units: centimetres.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const CSS = `
.c3{position:absolute;inset:0;overflow:hidden;touch-action:none;font-family:Roboto,system-ui,sans-serif;color:#222;background:radial-gradient(120% 90% at 50% 36%,#fff 0%,#f3f3f1 60%,#e8e7e3 100%)}
.c3 canvas{position:absolute;inset:0;width:100%;height:100%;display:block;outline:none}
.c3-ctrl{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:8px;z-index:6}
.c3-ctrl button{width:44px;height:44px;border-radius:12px;border:1px solid rgba(0,0,0,.08);background:rgba(255,255,255,.9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:grid;place-items:center;cursor:pointer;color:#222;box-shadow:0 2px 8px rgba(0,0,0,.06);padding:0}
.c3-ctrl svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.c3-hint{position:absolute;left:12px;right:64px;text-align:center;font-size:12px;color:#555;z-index:4;pointer-events:none;transition:opacity .35s;bottom:118px}
.c3-hs{position:absolute;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;border:0;background:transparent;padding:0;cursor:pointer;z-index:5;display:grid;place-items:center}
.c3-hs i{width:16px;height:16px;border-radius:50%;background:#BE2C3F;border:2.5px solid #fff;display:block;box-shadow:0 2px 6px rgba(0,0,0,.25);animation:c3p 2.2s infinite}
.c3-hs.act i{background:#fff;border-color:#BE2C3F}
@keyframes c3p{0%{box-shadow:0 0 0 0 rgba(190,44,63,.5),0 2px 6px rgba(0,0,0,.25)}70%{box-shadow:0 0 0 12px rgba(190,44,63,0),0 2px 6px rgba(0,0,0,.25)}100%{box-shadow:0 0 0 0 rgba(190,44,63,0),0 2px 6px rgba(0,0,0,.25)}}
.c3-lbl{position:absolute;left:0;top:0;transform:translate(-50%,-50%);z-index:4;pointer-events:none;font-size:11px;font-weight:700;color:#fff;background:#222;border:2px solid #fff;border-radius:999px;min-width:22px;height:22px;display:grid;place-items:center;padding:0 5px;box-shadow:0 2px 6px rgba(0,0,0,.2)}
.c3-lbl.hi{background:#BE2C3F}
.c3-dim{position:absolute;left:0;top:0;transform:translate(-50%,-50%);z-index:4;pointer-events:none;font-size:12.5px;font-weight:700;color:#BE2C3F;background:#fff;border:1.5px solid #BE2C3F;border-radius:6px;padding:3px 7px;white-space:nowrap}
.c3-card{position:absolute;left:10px;right:10px;bottom:112px;z-index:8;background:rgba(255,255,255,.86);backdrop-filter:blur(16px) saturate(1.3);-webkit-backdrop-filter:blur(16px) saturate(1.3);border:1px solid rgba(255,255,255,.9);border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.14);padding:12px 14px 8px;transform:translateY(12px);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .25s,transform .25s,visibility .25s;max-width:430px;margin:0 auto}
.c3-card.on{opacity:1;transform:none;pointer-events:auto;visibility:visible}
.c3-card .k{font-size:11px;font-weight:700;letter-spacing:.06em;color:#BE2C3F;text-transform:uppercase;display:flex;gap:8px;align-items:center}
.c3-card .k em{font-style:normal;color:#666;background:#efefef;border-radius:5px;padding:1px 6px;letter-spacing:0;text-transform:none;font-weight:500}
.c3-card h4{margin:3px 44px 4px 0;font-size:15.5px;line-height:1.25}
.c3-card p{margin:0;font-size:13.2px;line-height:1.45;color:#333}
.c3-card .x{position:absolute;right:4px;top:4px;width:44px;height:44px;border:0;background:transparent;font-size:24px;line-height:1;color:#444;cursor:pointer}
.c3-card .nav{display:flex;justify-content:space-between;align-items:center;margin-top:4px}
.c3-card .nav button{width:44px;height:44px;border-radius:12px;border:1px solid #e3e3e3;background:#fff;cursor:pointer;font-size:18px;color:#222}
.c3-card .nav span{font-size:12px;color:#777}
.c3-card.compact .nav{display:none}.c3-card.compact{padding-bottom:12px}
.c3-chips{position:absolute;left:0;right:0;bottom:56px;height:54px;z-index:7;display:flex;gap:6px;overflow-x:auto;padding:5px 10px;align-items:center;scrollbar-width:none;background:linear-gradient(to top,rgba(255,255,255,.97),rgba(255,255,255,.75))}
.c3-chips::-webkit-scrollbar{display:none}
.c3-chips button{flex:none;height:44px;border-radius:999px;border:1px solid #e1e1e1;background:#fff;font-size:13px;font-weight:500;padding:0 13px 0 6px;display:flex;align-items:center;gap:7px;cursor:pointer;color:#222;font-family:inherit}
.c3-chips button b{width:30px;height:30px;border-radius:50%;background:#f2f2f2;display:grid;place-items:center;font-size:11px;color:#222}
.c3-chips button b svg{width:17px;height:17px;stroke:#222;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.c3-chips button.on{background:#222;color:#fff;border-color:#222}
.c3-chips button.on b{background:#BE2C3F;color:#fff}.c3-chips button.on b svg{stroke:#fff}
.c3-tabs{position:absolute;left:0;right:0;bottom:0;height:56px;z-index:7;display:flex;gap:6px;padding:6px 8px;background:rgba(255,255,255,.95);border-top:1px solid #e6e6e6}
.c3-tabs button{flex:1;min-width:0;height:44px;border-radius:11px;border:1px solid #e3e3e3;background:#fff;font-size:12.8px;font-weight:500;color:#333;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 4px;font-family:inherit}
.c3-tabs button.on{background:#222;border-color:#222;color:#fff}
.c3-note{position:absolute;left:12px;right:64px;bottom:64px;z-index:6;font-size:11.5px;color:#666;display:none}
.c3-load{position:absolute;inset:0;display:grid;place-items:center;font-size:13px;color:#777;z-index:1}
@media (min-width:900px){.c3-card{left:16px;right:auto;width:380px;margin:0}}
@media (prefers-reduced-motion:reduce){.c3-hs i{animation:none}}
`;

const ICON = {
  lid:'<path d="M4 13h16"/><path d="M6 13a6 6 0 0 1 12 0"/><path d="M12 4v3"/><path d="M15 18l3-3"/>',
  weigh:'<rect x="4" y="13" width="16" height="6" rx="2"/><path d="M8 13l1-6h6l1 6"/><path d="M12 16h.01"/>',
  chop:'<path d="M12 12l7-4"/><path d="M12 12l-7 4"/><path d="M12 12l4 7"/><path d="M12 12l-4-7"/><circle cx="12" cy="12" r="1.5"/>',
  saute:'<path d="M3 14h14a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M17 15l4-1"/><path d="M8 10c0-2 2-2 2-4"/><path d="M12 10c0-2 2-2 2-4"/>',
  knead:'<circle cx="12" cy="13" r="6"/><path d="M9 12c1 1 2 1 3 0s2-1 3 0"/>',
  steam:'<path d="M4 16h16l-2 4H6z"/><path d="M8 12c0-2 2-2 2-4s-2-2-2-4"/><path d="M14 12c0-2 2-2 2-4s-2-2-2-4"/>',
  clean:'<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/><path d="M10 14a2 2 0 0 0 2 2"/>',
};

export function initChefMagic3D(host, opts = {}) {
  if (!document.getElementById('c3-css')) { const s = document.createElement('style'); s.id = 'c3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  host.innerHTML = `<div class="c3"><div class="c3-load">Loading 3D</div><canvas aria-label="Interactive 3D model of Chef Magic"></canvas>
  <div class="c3-ctrl">
    <button data-a="zin" aria-label="Zoom in"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
    <button data-a="zout" aria-label="Zoom out"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>
    <button data-a="reset" aria-label="Reset view"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg></button>
    <button data-a="spin" aria-label="Pause spin"><svg viewBox="0 0 24 24" class="c3-spi"><path d="M9 6v12M15 6v12"/></svg></button>
  </div>
  <div class="c3-hint"></div><div class="c3-layer"></div><div class="c3-note">Sizes as stated by Wonderchef. Net weight 7.5 kg.</div>
  <div class="c3-card" role="dialog" aria-live="polite"><button class="x" aria-label="Close">&times;</button><div class="k"></div><h4></h4><p></p><div class="nav"><button class="pv" aria-label="Previous">&#8249;</button><span></span><button class="nx" aria-label="Next">&#8250;</button></div></div>
  <div class="c3-chips"></div>
  <div class="c3-tabs"><button class="on" data-t="explore">Explore</button><button data-t="work">How it works</button><button data-t="box">In the box</button><button data-t="size">Size</button></div>
  </div>`;
  const root3 = host.querySelector('.c3');
  const $ = s => root3.querySelector(s);
  const canvas = $('canvas'), layer = $('.c3-layer'), hint = $('.c3-hint'), card = $('.c3-card'), chips = $('.c3-chips'), note = $('.c3-note');

  // ---------------- renderer
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true, preserveDrawingBuffer:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), .04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 3000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = .08; controls.enablePan = false;
  controls.minDistance = 35; controls.maxDistance = 300; controls.minPolarAngle = .15; controls.maxPolarAngle = Math.PI * .56;
  controls.autoRotate = !reduce; controls.autoRotateSpeed = .9;
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d5ce, 1.0));
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(50, 110, 90); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, .8); rim.position.set(-90, 60, -80); scene.add(rim);

  // ---------------- textures
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  const scrCanvas = cv(1024, 620), sg = scrCanvas.getContext('2d');
  const scrTex = new THREE.CanvasTexture(scrCanvas); scrTex.colorSpace = THREE.SRGBColorSpace; scrTex.anisotropy = 4;
  const TILES = [
    {t:'History', c:['#ff7a6b','#f2545b'], x:0, y:0, w:1, ic:'clock'}, {t:'My Favourites', c:['#3fd1b5','#22b39a'], x:1, y:0, w:1, ic:'heart'}, {t:'Simple Chef', c:['#c5a9ff','#9a7cf0'], x:2, y:0, w:1.45, ic:'hat'},
    {t:'DIY', c:['#ffcc3d','#ff9f1c'], x:0, y:1, w:1, ic:'x'}, {t:'Cloud Recipes', c:['#59b6ff','#2f86f0'], x:1, y:1, w:1.45, ic:'cloud'}, {t:'My Creation', c:['#d58cf5','#a35ee6'], x:2.45, y:1, w:1, ic:'pen'}];
  function drawHome() {
    const g = sg; g.fillStyle = '#f7f8fa'; g.fillRect(0, 0, 1024, 620);
    g.fillStyle = '#9aa0a8'; g.font = '500 24px Roboto,sans-serif'; g.textAlign = 'center'; g.fillText('Home', 512, 40); g.textAlign = 'left';
    g.strokeStyle = '#9aa0a8'; g.lineWidth = 3; g.beginPath(); g.arc(940, 34, 9, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); g.beginPath(); g.arc(980, 34, 9, 0, Math.PI * 2); g.stroke();
    const U = 226, H = 220, ox = 40, oy = 70, gap = 18;
    for (const t of TILES) {
      const x = ox + t.x * (U + gap), y = oy + t.y * (H + gap), w = t.w * U + (t.w > 1 ? gap * .45 : 0);
      const gr = g.createLinearGradient(x, y, x + w, y + H); gr.addColorStop(0, t.c[0]); gr.addColorStop(1, t.c[1]);
      g.fillStyle = gr; rr(g, x, y, w, H, 18); g.fill();
      g.fillStyle = '#fff'; g.font = '600 30px Roboto,sans-serif'; g.fillText(t.t, x + 20, y + 46);
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 6; const cx = x + w - 70, cy = y + H - 70;
      g.beginPath(); if (t.ic === 'clock') { g.arc(cx, cy, 42, 0, 7); g.moveTo(cx, cy); g.lineTo(cx, cy - 26); g.moveTo(cx, cy); g.lineTo(cx + 20, cy + 8); }
      else if (t.ic === 'heart') { g.moveTo(cx, cy + 30); g.bezierCurveTo(cx - 60, cy - 10, cx - 20, cy - 50, cx, cy - 18); g.bezierCurveTo(cx + 20, cy - 50, cx + 60, cy - 10, cx, cy + 30); }
      else if (t.ic === 'cloud') { g.arc(cx - 20, cy + 6, 24, Math.PI * .5, Math.PI * 1.5); g.arc(cx + 8, cy - 12, 30, Math.PI, Math.PI * 2); g.arc(cx + 38, cy + 8, 22, Math.PI * 1.5, Math.PI * .5); g.closePath(); }
      else if (t.ic === 'x') { g.moveTo(cx - 34, cy - 34); g.lineTo(cx + 34, cy + 34); g.moveTo(cx + 34, cy - 34); g.lineTo(cx - 34, cy + 34); }
      else if (t.ic === 'pen') { g.rect(cx - 36, cy - 30, 60, 60); g.moveTo(cx + 34, cy - 40); g.lineTo(cx - 6, cy); }
      else { g.arc(cx, cy, 36, Math.PI, 0); g.rect(cx - 30, cy, 60, 26); }
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '500 22px Roboto,sans-serif';
    }
    g.fillStyle = '#c3c7cd'; for (let i = 0; i < 5; i++) { rr(g, 120 + i * 190, 576, 30, 26, 6); g.fill(); }
    g.fillStyle = '#2f86f0'; rr(g, 120, 576, 30, 26, 6); g.fill();
    scrTex.needsUpdate = true;
  }
  function drawRun(title, big, sub, prog, col) {
    const g = sg; g.fillStyle = '#f7f8fa'; g.fillRect(0, 0, 1024, 620);
    g.fillStyle = '#5f6670'; g.font = '500 26px Roboto,sans-serif'; g.fillText('‹  ' + title, 36, 52);
    g.fillStyle = '#fff'; rr(g, 36, 86, 952, 400, 26); g.fill();
    g.strokeStyle = '#e6e8ec'; g.lineWidth = 22; g.beginPath(); g.arc(260, 286, 150, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = col || '#2f86f0'; g.lineCap = 'round'; g.beginPath(); g.arc(260, 286, 150, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(.01, prog)); g.stroke(); g.lineCap = 'butt';
    g.fillStyle = '#1d2230'; g.font = '700 74px Roboto,sans-serif'; g.textAlign = 'center'; g.fillText(big, 260, 312); g.textAlign = 'left';
    g.fillStyle = '#1d2230'; g.font = '700 46px Roboto,sans-serif'; g.fillText(title, 470, 230);
    g.fillStyle = '#6b7280'; g.font = '400 32px Roboto,sans-serif'; (sub || '').split('|').forEach((l, i) => g.fillText(l, 470, 290 + i * 46));
    g.fillStyle = col || '#2f86f0'; rr(g, 36, 520, 952, 70, 18); g.fill();
    g.fillStyle = '#fff'; g.font = '600 30px Roboto,sans-serif'; g.textAlign = 'center'; g.fillText(prog >= 1 ? 'Done. Next step' : 'Running', 512, 566); g.textAlign = 'left';
    scrTex.needsUpdate = true;
  }
  drawHome();
  function logoTex() {
    const c = cv(512, 96), g = c.getContext('2d'); g.fillStyle = '#fff'; g.font = '700 52px Roboto,sans-serif'; g.textBaseline = 'middle';
    // star
    g.save(); g.translate(46, 48); g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 16 : 34, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.restore();
    g.fillText('WONDERCHEF', 92, 52); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function holesTex(n, ring) {
    const c = cv(512, 512), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512); g.fillStyle = '#000';
    for (let r = 40; r < 250; r += ring) { const k = Math.floor(2 * Math.PI * r / n); for (let i = 0; i < k; i++) { const a = i / k * Math.PI * 2; g.beginPath(); g.ellipse(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, 5, 13, a, 0, 7); g.fill(); } }
    return new THREE.CanvasTexture(c);
  }
  function softTex(rgb) { const c = cv(128, 128), g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 2, 64, 64, 62); r.addColorStop(0, `rgba(${rgb},.9)`); r.addColorStop(.5, `rgba(${rgb},.35)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }

  // ---------------- materials
  const M = {
    gloss: new THREE.MeshPhysicalMaterial({color:0x0c0c0e, roughness:.28, clearcoat:.8, clearcoatRoughness:.18, envMapIntensity:.45}),
    plinth: new THREE.MeshStandardMaterial({color:0x111113, roughness:.7, envMapIntensity:.3}),
    matte: new THREE.MeshStandardMaterial({color:0x1a1b1e, roughness:.55, envMapIntensity:.45}),
    charcoal: new THREE.MeshStandardMaterial({color:0x2b2c30, roughness:.6, envMapIntensity:.5, side:THREE.DoubleSide}),
    steel: new THREE.MeshPhysicalMaterial({color:0xd3d6da, metalness:1, roughness:.2, transparent:false, opacity:1, side:THREE.FrontSide}),
    steelIn: new THREE.MeshStandardMaterial({color:0xbfc3c8, metalness:1, roughness:.38, side:THREE.BackSide, transparent:false, opacity:1}),
    blade: new THREE.MeshStandardMaterial({color:0xe6e8eb, metalness:1, roughness:.18}),
    lidGrey: new THREE.MeshPhysicalMaterial({color:0xc3c6c9, roughness:.35, clearcoat:.4, side:THREE.DoubleSide, transparent:false, opacity:1}),
    cup: new THREE.MeshStandardMaterial({color:0x6d7075, roughness:.45}),
    rubber: new THREE.MeshStandardMaterial({color:0x050505, roughness:.9}),
    knob: new THREE.MeshStandardMaterial({color:0x17181a, roughness:.35, metalness:.4}),
    coil: new THREE.MeshStandardMaterial({color:0xb86b2c, metalness:.9, roughness:.35, emissive:0xff5a10, emissiveIntensity:0}),
    silicone: new THREE.MeshStandardMaterial({color:0x8d9095, roughness:.75}),
  };
  const ACC = 0xBE2C3F;
  const root = new THREE.Group(); scene.add(root);
  const P = {}; // parts
  const JZ = 1.5, JY = 15.8; // jar centre z, jar floor y

  // ---------------- base: side profile (z,y) extruded across the width, with a rear tower
  const prof = new THREE.Shape();
  prof.moveTo(13.6, 1.6); prof.lineTo(13.0, 12.8); prof.quadraticCurveTo(12.8, 14.6, 11.0, 14.8);
  prof.lineTo(-5.0, 15.4); prof.quadraticCurveTo(-6.4, 15.6, -7.0, 16.6); prof.lineTo(-10.2, 22.6); prof.quadraticCurveTo(-10.8, 23.6, -12.2, 23.6);
  prof.lineTo(-14.2, 23.6); prof.quadraticCurveTo(-15, 23.6, -15, 22.6); prof.lineTo(-15, 1.6); prof.lineTo(13.6, 1.6);
  const bg = new THREE.ExtrudeGeometry(prof, {depth:21, bevelEnabled:true, bevelThickness:1.1, bevelSize:1.1, bevelSegments:5, curveSegments:10});
  bg.rotateY(-Math.PI / 2); bg.translate(10.5, 0, 0);
  const body = new THREE.Group();
  const base = new THREE.Mesh(bg, M.gloss); body.add(base);
  const plinth = new THREE.Mesh(new RoundedBox(21.6, 2.0, 27.6, .8), M.plinth); plinth.position.set(0, 1.0, -.6); body.add(plinth);
  for (const [x, z] of [[-8.5, 9.5], [8.5, 9.5], [-8.5, -11.5], [8.5, -11.5]]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, .5, 20), M.rubber); f.position.set(x, .25, z); body.add(f); }
  // front panel tilt
  const tilt = Math.atan2(13.6 - 13.0, 12.8 - 1.6);
  const nF = new THREE.Vector3(0, Math.sin(tilt), Math.cos(tilt));
  const fz = y => 13.6 + 1.1 - (y - 1.6) * Math.tan(tilt); // front surface z at height y (with bevel)
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(13.2, 8.0), new THREE.MeshBasicMaterial({map:scrTex, toneMapped:false}));
  scr.position.set(-1.6, 8.6, fz(8.6) + .06); scr.rotation.x = -tilt; body.add(scr); P.screen = scr;
  const bez = new THREE.Mesh(new THREE.PlaneGeometry(14.2, 9.0), new THREE.MeshPhysicalMaterial({color:0x020203, roughness:.08, clearcoat:1}));
  bez.position.copy(scr.position).addScaledVector(nF, -.03); bez.rotation.x = -tilt; body.add(bez);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(5.2, .98), new THREE.MeshBasicMaterial({map:logoTex(), transparent:true, toneMapped:false}));
  logo.position.set(-1.6, 3.15, fz(3.15) + .06); logo.rotation.x = -tilt; body.add(logo);
  const knob = new THREE.Group();
  const kb = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.55, 1.9, 40), M.knob); kb.rotation.x = Math.PI / 2; knob.add(kb);
  for (let i = 0; i < 24; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.12, .16, 1.6), M.matte); const a = i / 24 * Math.PI * 2; r.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0); r.rotation.z = a; knob.add(r); }
  const kc = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, .1, 40), new THREE.MeshStandardMaterial({color:0x2a2b2e, metalness:.8, roughness:.3})); kc.rotation.x = Math.PI / 2; kc.position.z = .96; knob.add(kc);
  knob.position.set(8.0, 9.4, fz(9.4) + .9); knob.rotation.x = -tilt; body.add(knob);
  // jar seat ring
  const seat = new THREE.Mesh(new THREE.TorusGeometry(9.3, .7, 16, 80), M.gloss); seat.rotation.x = Math.PI / 2; seat.position.set(0, 16.0, JZ); body.add(seat);
  const seatIn = new THREE.Mesh(new THREE.CylinderGeometry(9.0, 9.0, 1.2, 64), M.matte); seatIn.position.set(0, 15.8, JZ); body.add(seatIn);
  // induction coil (shown when heating)
  const coil = new THREE.Group();
  for (let i = 0; i < 9; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(8.0 - i * .05, .16, 8, 72), M.coil); t.rotation.x = Math.PI / 2; t.position.y = JY + 1.2 + i * .75; coil.add(t); }
  coil.position.z = JZ; coil.visible = false; body.add(coil);
  root.add(body); P.body = body;

  // ---------------- jar
  const jarG = new THREE.Group();
  const jp = [[6.4, 0], [7.2, .15], [7.5, .9], [7.7, 2.4], [8.05, 5], [8.45, 9], [8.7, 13], [8.85, 16.4], [9.0, 17.6], [9.35, 18.0]].map(p => new THREE.Vector2(p[0], p[1]));
  const jar = new THREE.Mesh(new THREE.LatheGeometry(jp, 96), M.steel); jarG.add(jar);
  const jarIn = new THREE.Mesh(new THREE.LatheGeometry(jp.map(p => new THREE.Vector2(p.x - .3, p.y)), 96), M.steelIn); jarG.add(jarIn);
  const jarFloor = new THREE.Mesh(new THREE.CircleGeometry(7.2, 48), new THREE.MeshStandardMaterial({color:0xb5b9be, metalness:1, roughness:.35, transparent:true})); jarFloor.rotation.x = -Math.PI / 2; jarFloor.position.y = 1.0; jarG.add(jarFloor);
  const jarFoot = new THREE.Mesh(new THREE.CylinderGeometry(7.0, 6.6, 1.0, 64), M.matte); jarFoot.position.y = .1; jarG.add(jarFoot);
  const rimT = new THREE.Mesh(new THREE.TorusGeometry(9.3, .18, 10, 96), M.blade); rimT.rotation.x = Math.PI / 2; rimT.position.y = 18; jarG.add(rimT);
  // embossed long ovals
  const ovalMat = M.steel;
  [-55, 55, 125, -125].forEach(deg => { const a = deg * Math.PI / 180; const o = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), ovalMat); o.scale.set(.95, 6.2, .35); const r = 8.45; o.position.set(Math.sin(a) * r, 9.6, Math.cos(a) * r); o.rotation.y = a; jarG.add(o); });
  // handle: C-shape with a slot, facing front-right
  const hs = new THREE.Shape(); hs.moveTo(0, 17.6); hs.lineTo(2.6, 18.3); hs.quadraticCurveTo(4.6, 18.2, 4.6, 16.2); hs.lineTo(4.4, 4.6); hs.quadraticCurveTo(4.2, 2.8, 2.4, 2.6); hs.lineTo(0, 3.4); hs.lineTo(0, 17.6);
  const hole = new THREE.Path(); hole.moveTo(1.4, 15.2); hole.lineTo(2.9, 15.2); hole.lineTo(2.8, 5.6); hole.lineTo(1.3, 6.2); hole.lineTo(1.4, 15.2); hs.holes.push(hole);
  const hg = new THREE.ExtrudeGeometry(hs, {depth:2.8, bevelEnabled:true, bevelSize:.35, bevelThickness:.35, bevelSegments:3}); hg.translate(0, 0, -1.4);
  const handle = new THREE.Mesh(hg, M.matte); const ha = 62 * Math.PI / 180; handle.rotation.y = -Math.PI / 2 + ha; handle.position.set(Math.sin(ha) * 7.9, 0, Math.cos(ha) * 7.9); jarG.add(handle);
  jarG.position.set(0, JY, JZ); root.add(jarG); P.jar = jarG;

  // ---------------- blades (inside jar)
  const bladeAxis = new THREE.Group(); bladeAxis.position.set(0, JY + 1.0, JZ); root.add(bladeAxis);
  function multiBlade() { const g = new THREE.Group(); const hub = new THREE.Mesh(new THREE.CylinderGeometry(.6, .85, 3.4, 24), M.blade); hub.position.y = 1.7; g.add(hub);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(.6, 16, 10), M.blade); cap.position.y = 3.4; g.add(cap);
    [[0, .6, .5], [Math.PI / 2, 1.4, -.45], [Math.PI, 2.2, .5], [Math.PI * 1.5, 1.0, -.6]].forEach(([a, y, tz]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(5.2, .14, 1.0), M.blade); b.geometry.translate(2.6, 0, 0); b.position.y = y; b.rotation.set(0, a, tz); g.add(b); });
    return g; }
  function kneadBlade() { const g = new THREE.Group(); const hub = new THREE.Mesh(new THREE.CylinderGeometry(.8, .9, 3.6, 24), M.blade); hub.position.y = 1.8; g.add(hub);
    for (const s of [0, Math.PI]) { const p = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.0, .3), M.blade); p.geometry.translate(2.4, 0, 0); p.position.y = 1.8; p.rotation.set(0, s, .25); g.add(p); } return g; }
  function sauteBlade() { const g = new THREE.Group(); const hub = new THREE.Mesh(new THREE.CylinderGeometry(.7, .9, 3.8, 24), M.blade); hub.position.y = 1.9; g.add(hub);
    for (const s of [0, Math.PI]) { const p = new THREE.Mesh(new THREE.BoxGeometry(5.0, .26, 2.4), M.blade); p.geometry.translate(2.6, 0, 0); p.position.y = .9; p.rotation.set(0, s, -.22); g.add(p); } return g; }
  function whisk() { const g = new THREE.Group(); const hub = new THREE.Mesh(new THREE.CylinderGeometry(.55, .75, 3.8, 20), M.cup); hub.position.y = 1.9; g.add(hub); const r = new THREE.Mesh(new THREE.TorusGeometry(4.0, .3, 8, 48), M.cup); r.rotation.x = Math.PI / 2; r.position.y = 1.0; g.add(r); for (let i = 0; i < 4; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(4, .25, .4), M.cup); sp.geometry.translate(2, 0, 0); sp.position.y = 1.0; sp.rotation.y = i * Math.PI / 2; g.add(sp); } return g; }
  const blades = {multi: multiBlade(), knead: kneadBlade(), saute: sauteBlade()};
  for (const k in blades) { blades[k].visible = k === 'multi'; bladeAxis.add(blades[k]); }
  const blur = new THREE.Mesh(new THREE.CircleGeometry(6.2, 48), new THREE.MeshBasicMaterial({color:0xdfe3e8, transparent:true, opacity:0, depthWrite:false, side:THREE.DoubleSide}));
  blur.rotation.x = -Math.PI / 2; blur.position.y = 1.5; bladeAxis.add(blur);

  // ---------------- jar lid with wings + measuring cup
  const lidG = new THREE.Group();
  const col = new THREE.Mesh(new THREE.CylinderGeometry(10.0, 10.2, 2.8, 80), M.gloss); col.position.y = 1.4; lidG.add(col);
  const ws = new THREE.Shape(); ws.moveTo(-14.2, -2.6); ws.lineTo(14.2, -2.6); ws.quadraticCurveTo(15.4, -2.6, 15.4, -1.2); ws.lineTo(15.4, 1.2); ws.quadraticCurveTo(15.4, 2.6, 14.2, 2.6); ws.lineTo(-14.2, 2.6); ws.quadraticCurveTo(-15.4, 2.6, -15.4, 1.2); ws.lineTo(-15.4, -1.2); ws.quadraticCurveTo(-15.4, -2.6, -14.2, -2.6);
  const wg = new THREE.ExtrudeGeometry(ws, {depth:1.6, bevelEnabled:true, bevelSize:.35, bevelThickness:.35, bevelSegments:3}); wg.rotateX(Math.PI / 2); wg.translate(0, 2.6, 0);
  const wings = new THREE.Mesh(wg, M.gloss); lidG.add(wings);
  const ltop = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 10.0, .7, 80), M.matte); ltop.position.y = 3.05; lidG.add(ltop);
  lidG.position.set(0, JY + 17.4, JZ); root.add(lidG); P.lid = lidG;
  const cup = new THREE.Group(); const cupB = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.4, 3.2, 40), M.cup); cupB.position.y = 1.0; cup.add(cupB); const cupT = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.0, .3, 40), M.cup); cupT.position.y = 2.5; cup.add(cupT);
  cup.position.set(0, JY + 18.6, JZ); root.add(cup); P.cup = cup;

  // ---------------- steamer base (deep bowl), tray, lid
  const SY = JY + 20.8;
  const sp = [[9.4, 0], [10.0, .2], [10.6, .8], [12.6, 1.7], [15.2, 2.9], [17.6, 4.4], [19.2, 5.9], [20.0, 7.2], [20.3, 8.2], [20.9, 8.5], [21.2, 8.9], [21.2, 9.3]].map(p => new THREE.Vector2(p[0], p[1]));
  const steamer = new THREE.Group();
  steamer.add(new THREE.Mesh(new THREE.LatheGeometry(sp, 96), M.charcoal));
  const sFloor = new THREE.Mesh(new THREE.CircleGeometry(9.6, 64), new THREE.MeshStandardMaterial({color:0x232428, roughness:.6, alphaMap:holesTex(26, 34), alphaTest:.5, side:THREE.DoubleSide}));
  sFloor.rotation.x = -Math.PI / 2; sFloor.position.y = .5; steamer.add(sFloor);
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new RoundedBox(2.6, 1.0, 7.6, .4), M.charcoal); h.position.set(s * 21.9, 8.6, 0); steamer.add(h); }
  steamer.position.set(0, SY, JZ); root.add(steamer); P.steamer = steamer;
  const tray = new THREE.Group();
  const trP = [[0, 0], [16.6, 0], [17.4, .4], [18.8, 2.4], [19.6, 2.6]].map(p => new THREE.Vector2(p[0], p[1]));
  tray.add(new THREE.Mesh(new THREE.LatheGeometry(trP, 80), new THREE.MeshStandardMaterial({color:0x26272b, roughness:.55, side:THREE.DoubleSide, alphaMap:holesTex(30, 30), alphaTest:.5})));
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new RoundedBox(2.2, .7, 5.6, .3), M.charcoal); h.position.set(s * 20.4, 2.4, 0); tray.add(h); }
  tray.position.set(0, SY + 6.3, JZ); root.add(tray); P.tray = tray;
  const lp = []; for (let i = 0; i <= 18; i++) { const t = i / 18; lp.push(new THREE.Vector2(21.4 - 21.4 * Math.pow(t, 1.25), 2.6 * Math.sin(t * Math.PI / 2) + (t < .08 ? 0 : .2))); }
  const slid = new THREE.Group();
  slid.add(new THREE.Mesh(new THREE.LatheGeometry(lp, 96), M.lidGrey));
  const slRim = new THREE.Mesh(new THREE.TorusGeometry(21.3, .4, 10, 96), M.lidGrey); slRim.rotation.x = Math.PI / 2; slid.add(slRim);
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new RoundedBox(4.0, .8, 8.4, .35), M.lidGrey); h.position.set(s * 22.4, .3, 0); slid.add(h); }
  const vents = []; for (let i = 0; i < 6; i++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .3, 12), M.matte); const a = (-.3 + i * .12); v.position.set(Math.sin(a) * 17, 1.35, Math.cos(a) * 17); slid.add(v); vents.push(v); }
  slid.position.set(0, SY + 9.3, JZ); root.add(slid); P.slid = slid;
  const momos = new THREE.Group(); const momoM = new THREE.MeshStandardMaterial({color:0xf4efe6, roughness:.7});
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, r = i ? 8.5 : 0; const m = new THREE.Mesh(new THREE.SphereGeometry(2.1, 18, 12), momoM); m.scale.set(1, .75, 1); m.position.set(Math.cos(a) * r, 2.0, Math.sin(a) * r); const tip = new THREE.Mesh(new THREE.ConeGeometry(.7, 1.1, 10), momoM); tip.position.set(m.position.x, 3.4, m.position.z); momos.add(m, tip); }
  momos.visible = false; steamer.add(momos);

  // ---------------- accessories (In the box)
  const acc = new THREE.Group(); acc.visible = false; root.add(acc);
  function basket() { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({color:0x232428, roughness:.5, alphaMap:holesTex(18, 22), alphaTest:.5, side:THREE.DoubleSide}); const c = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 6.0, 7.6, 48, 1, true), new THREE.MeshStandardMaterial({color:0x232428, roughness:.5, side:THREE.DoubleSide})); c.position.y = 3.8; g.add(c); const b = new THREE.Mesh(new THREE.CircleGeometry(6, 40), m); b.rotation.x = -Math.PI / 2; b.position.y = .1; g.add(b); const r = new THREE.Mesh(new THREE.TorusGeometry(6.7, .35, 8, 48), M.matte); r.rotation.x = Math.PI / 2; r.position.y = 7.6; g.add(r); return g; }
  function spatula() { const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.CylinderGeometry(.55, .7, 13, 16), M.silicone); h.position.y = 6.5; g.add(h); const bl = new THREE.Mesh(new RoundedBox(3.6, 5.2, .45, .2), M.silicone); bl.position.y = 15.4; g.add(bl); g.rotation.z = -.35; return g; }
  function scrubber() { const g = new THREE.Group(); const hub = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 4, 16), M.matte); hub.position.y = 3; g.add(hub); const arm = new THREE.Mesh(new RoundedBox(9, .8, 1.6, .3), M.matte); arm.position.y = 1.4; g.add(arm); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.TorusKnotGeometry(1.2, .45, 64, 8, 3, 5), new THREE.MeshStandardMaterial({color:0xc9ccd0, metalness:1, roughness:.45})); w.position.set(s * 4.4, .6, 0); w.rotation.y = Math.PI / 2; g.add(w); } return g; }
  const ACCD = [['knead', kneadBlade(), [-22, 1, 16]], ['saute', sauteBlade(), [-27, 1, -1]], ['whisk', whisk(), [-21, 1, -18]], ['basket', basket(), [22, 0, -14]], ['spatula', spatula(), [26, 0, 4]], ['scrub', scrubber(), [20, 0, 18]]];
  for (const [n, o, p] of ACCD) { o.position.set(p[0], p[1], p[2] + JZ); acc.add(o); P[n] = o; }

  // ---------------- contents (food), steam, water
  const food = new THREE.Group(); food.position.set(0, JY + 1.0, JZ); root.add(food);
  const FC = {tomato:0xd8402c, onion:0xf1e6dc, chilli:0x3f9a32, ginger:0xd9b36a, brown:0xa25a22, dough:0xe9cf9a};
  const fm = c => new THREE.MeshStandardMaterial({color:c, roughness:.55});
  const pieces = [];
  function clearFood() { while (food.children.length) food.remove(food.children[0]); pieces.length = 0; }
  function addPiece(color, size, shape) {
    const g = shape === 'cyl' ? new THREE.CylinderGeometry(size * .45, size * .45, size * 1.8, 10) : shape === 'sph' ? new THREE.SphereGeometry(size * .7, 12, 8) : new THREE.BoxGeometry(size, size * .8, size * .9);
    const m = new THREE.Mesh(g, fm(color)); food.add(m);
    const p = {m, r: 1.5 + Math.random() * 5, a: Math.random() * Math.PI * 2, y: .6 + Math.random() * 3, vy: 0, s: size, spin: Math.random() * 3, phase: Math.random() * 6};
    m.position.set(Math.cos(p.a) * p.r, p.y, Math.sin(p.a) * p.r); pieces.push(p); return p;
  }
  const water = new THREE.Mesh(new THREE.CylinderGeometry(7.6, 7.3, 4, 48), new THREE.MeshPhysicalMaterial({color:0x9fd3ff, transparent:true, opacity:.45, roughness:.1})); water.position.y = 2.2; water.visible = false; food.add; root.add(water); water.position.set(0, JY + 3.2, JZ);
  const steamTex = softTex('150,160,176'), heatTex = softTex('255,120,40');
  const puffs = []; const puffG = new THREE.Group(); root.add(puffG);
  function puff(x, y, z, big) { const s = new THREE.Sprite(new THREE.SpriteMaterial({map:steamTex, transparent:true, opacity:0, depthWrite:false})); s.position.set(x, y, z); s.scale.setScalar(big ? 6 : 3.5); puffG.add(s); puffs.push({s, life:0, max:2.2 + Math.random(), vx:(Math.random() - .5) * 1.2, vz:(Math.random() - .5) * 1.2, g:big ? 5 : 3}); }
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({map:heatTex, transparent:true, opacity:0, depthWrite:false, blending:THREE.AdditiveBlending})); glow.scale.set(26, 12, 1); glow.position.set(0, JY + 3, JZ); root.add(glow);

  // shadow
  const shC = cv(256, 256), shg = shC.getContext('2d'); const rg = shg.createRadialGradient(128, 128, 6, 128, 128, 128); rg.addColorStop(0, 'rgba(0,0,0,.45)'); rg.addColorStop(.55, 'rgba(0,0,0,.14)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); shg.fillStyle = rg; shg.fillRect(0, 0, 256, 256);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(62, 62), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shC), transparent:true, depthWrite:false})); shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, .05, 0); root.add(shadow);

  // size view
  const sizeG = new THREE.Group(); sizeG.visible = false; root.add(sizeG);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(120, 4, 64), new THREE.MeshStandardMaterial({color:0xe8e3da, roughness:.55})); slab.position.set(0, -2.05, 4); sizeG.add(slab);
  const lineMat = new THREE.LineBasicMaterial({color:ACC});
  const DIMS = [{t:'46 cm tall', a:[-26, 0, 14], b:[-26, 46, 14], k:[1.2, 0, 0]}, {t:'42 cm across', a:[-21.2, 50, JZ], b:[21.2, 50, JZ], k:[0, 1.2, 0]}, {t:'23 cm wide', a:[-11.5, .3, 18.5], b:[11.5, .3, 18.5], k:[0, 0, 1.2]}, {t:'43 cm deep', a:[16, .3, JZ - 21.5], b:[16, .3, JZ + 21.5], k:[1.2, 0, 0]}];
  for (const d of DIMS) { const a = new THREE.Vector3(...d.a), b = new THREE.Vector3(...d.b), k = new THREE.Vector3(...d.k); const g = new THREE.BufferGeometry().setFromPoints([a, b, a.clone().add(k), a.clone().sub(k), b.clone().add(k), b.clone().sub(k)]); sizeG.add(new THREE.LineSegments(g, lineMat)); d.mid = a.add(b).multiplyScalar(.5); }

  root.position.y = -24;

  // ---------------- positions: assembled, exploded (box), lid open
  const KEYS = ['jar', 'lid', 'cup', 'steamer', 'tray', 'slid'];
  const P0 = {}; KEYS.forEach(k => P0[k] = P[k].position.clone()); P0.blade = bladeAxis.position.clone();
  const PX = {jar:[0, JY + 4, JZ], blade:[0, JY + 26, JZ], lid:[0, JY + 31, JZ], cup:[0, JY + 38, JZ], steamer:[0, JY + 43, JZ], tray:[0, JY + 56, JZ], slid:[0, JY + 62, JZ]};
  // lid open: steamer stack lifts and parks on the counter to the left, jar lid parks to the right
  const PO = {steamer:[-40, 0, -4], tray:[-40, 6.3, -4], slid:[-40, 9.3, -4], lid:[30, 0, 6], cup:[30, 1.2, 6]};

  // ---------------- content: hotspots, actions, box parts
  const HS = [
    {k:'Smart screen', t:'7-inch digital touchscreen', p:'Swipe, tap and set meals in seconds. It guides you through each step with instructions, ingredient lists, timings, speed and temperature, and beeps when a step is done.', a:[4.2, 11.6, 14.6], n:[0, .1, 1], d:44, act:'screen'},
    {k:'Cooking jar', t:'4.7 L jar in 304-grade stainless steel', p:'A large jar for meals that serve a family of 4, with a handle to lift it. It cooks by induction, so it gets hot outside: hold it by the handle.', a:[-6.4, JY + 9, JZ + 5.6], n:[-.72, .05, .7], d:52},
    {k:'Blades', t:'Four blades, easily changed', p:'Multi-function blade, dough kneading blade, stirring blade for bhuna and a butterfly whisk, in surgical-grade steel. Tap How it works to see them run.', a:[0, JY + 22.2, JZ], n:[0, 1, .2], d:54, act:'chop'},
    {k:'Weighing scale', t:'A scale built into the jar itself', p:'Weigh each ingredient as you add it, for precise cooking, with no separate bowls and no pauses.', a:[9.3, JY + .8, JZ], n:[.9, .35, .2], d:50, act:'weigh'},
    {k:'Induction heat', t:'Heat that surrounds the jar', p:'360° induction technology for faster, even cooking, up to 180°C for Indian cooking like tadka, browning or bhuna.', a:[-8.6, JY + 2.2, JZ + 3], n:[-.8, .2, .55], d:50, act:'saute'},
    {k:'Steamer', t:'Steam. Stack. Serve.', p:'The large 2-layer steamer cooks veggies, momos, idlis and fish all in one go, and a steaming basket fits inside the jar.', a:[-20.6, SY + 7.6, JZ + 2], n:[-.88, .35, .3], d:66, act:'steam'},
    {k:'Motor', t:'1800W, power without the noise', p:'The high-torque motor delivers both low-speed stirring and high-speed grinding. Backed by a 2-year doorstep warranty.', a:[11.6, 7, -6], n:[1, .1, 0], d:52},
  ];
  const ACT = [
    {id:'lid', n:'Open lid', ic:'lid', t:'Lift off the steamer and the lid', p:'Tap the lid any time to open or close it. The gasket inside the lid can be removed and washed.'},
    {id:'weigh', n:'Weigh', ic:'weigh', t:'Weigh as you add', p:'Add ingredients straight into the jar and the built-in scale weighs them on the screen. No separate bowls.', ill:true},
    {id:'chop', n:'Chop', ic:'chop', t:'Chop, grind and blend', p:'The multi-function blade runs at high speed. Just peel and cut large vegetables into smaller pieces; Chef Magic does the rest.', ill:true},
    {id:'saute', n:'Sauté', ic:'saute', t:'Bhuna, stirred for you', p:'The stirring blade turns slowly while 360° induction heats the jar, so the 15 to 30 minute bhuna happens without sticking.', ill:true},
    {id:'knead', n:'Knead', ic:'knead', t:'Knead the dough', p:'The dough kneading blade works atta, and millet flours like jowar and bajra.', ill:true},
    {id:'steam', n:'Steam', ic:'steam', t:'Steam on top, in one go', p:'Water heats in the jar and steam rises through the 2-layer steamer to cook veggies, momos or idlis.', ill:true},
    {id:'clean', n:'Clean', ic:'clean', t:'Auto clean', p:'The auto-clean program cleans the jar with a water rinse and the automatic scrubber attachment.', ill:true},
  ];
  const BOX = [
    {n:'Steamer lid', a:[0, JY + 67, JZ], txt:'Light grey lid with steam vents, closes the steamer.'}, {n:'Steamer tray', a:[19.4, JY + 59, JZ], txt:'The second, shallow layer of the 2-layer steamer.'}, {n:'Steamer base', a:[21.4, JY + 52, JZ], txt:'The deep perforated bowl that sits on the jar lid.'},
    {n:'Measuring cup', a:[0, JY + 42, JZ], txt:'Sits in the jar lid.'}, {n:'Jar lid', a:[15, JY + 33.6, JZ], txt:'Locks onto the jar. The gasket inside can be removed and washed.'}, {n:'Multi-function blade', a:[4.8, JY + 28.5, JZ], txt:'Surgical-grade steel blade for chopping, grinding and blending.'},
    {n:'4.7 L steel jar', a:[9.5, JY + 14, JZ], txt:'304-grade stainless steel with the weighing scale built in.'}, {n:'Main body', a:[-11.5, 10, JZ + 10], txt:'1800W motor, 7-inch touchscreen, Wi-Fi and 360° induction.'},
    {n:'Kneading blade', a:[-19, 6, JZ + 16], txt:'For atta and millet flours.'}, {n:'Sauté blade', a:[-25, 5, JZ - 1], txt:'Stirring blade for bhuna, so nothing sticks.'}, {n:'Butterfly whisk', a:[-19, 5, JZ - 18], txt:'For whipping cream or cake batter.'},
    {n:'Strainer basket', a:[22, 10, JZ - 14], txt:'Strainer or steaming basket that goes inside the jar.'}, {n:'Spatula', a:[24, 19, JZ + 4], txt:'Silicone spatula.'}, {n:'Automatic scrubber', a:[20, 5, JZ + 18], txt:'For the auto-clean program.'},
  ];

  // DOM overlays
  HS.forEach((h, i) => { h.av = new THREE.Vector3(...h.a); h.nv = new THREE.Vector3(...h.n).normalize(); const b = document.createElement('button'); b.className = 'c3-hs'; b.setAttribute('aria-label', h.k); b.innerHTML = '<i></i>'; b.onclick = e => { e.stopPropagation(); openHS(i); }; layer.appendChild(b); h.el = b; });
  BOX.forEach((b, i) => { b.av = new THREE.Vector3(...b.a); const el = document.createElement('div'); el.className = 'c3-lbl'; el.textContent = i + 1; el.style.display = 'none'; layer.appendChild(el); b.el = el; });
  const dimEls = DIMS.map(d => { const el = document.createElement('div'); el.className = 'c3-dim'; el.textContent = d.t; el.style.display = 'none'; layer.appendChild(el); return el; });

  // ---------------- state
  const S = {st:0, sto:0, mode:'explore', cur:-1, lid:0, lidT:0, ex:0, exT:0, xr:0, xrT:0, act:null, t0:0, spin:0, spinT:0, heat:0, heatT:0, grams:0};
  let tw = null;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function fly(pos, tgt, ms = 850) { tw = {p0:camera.position.clone(), t0:controls.target.clone(), p1:pos.clone(), t1:tgt.clone(), s:performance.now(), ms:reduce ? 1 : ms}; }
  const W = v => v.clone().add(root.position);
  const VIEWS = {
    explore:{p:[66, 34, 122], t:[0, 0, 0]}, box:{p:[96, 62, 196], t:[0, 12, 0]}, size:{p:[100, 46, 146], t:[0, 2, 0]},
    work:{p:[50, 30, 104], t:[0, -10, 0]}, inside:{p:[26, 26, 74], t:[0, -15, 3]}, open:{p:[30, 40, 84], t:[0, -14, 2]}, weigh:{p:[18, 26, 92], t:[0, -18, 6]}, steam:{p:[54, 40, 112], t:[0, -6, 0]}, screen:{p:[16, -6, 52], t:[-1, -15, 12]},
  };
  function view(v, ms) { const V = VIEWS[v]; fly(new THREE.Vector3(...V.p), new THREE.Vector3(...V.t), ms); }
  camera.position.set(...VIEWS.explore.p); controls.target.set(...VIEWS.explore.t);

  const cK = card.querySelector('.k'), cT = card.querySelector('h4'), cP = card.querySelector('p'), cN = card.querySelector('.nav span');
  function showCard(k, t, p, n, ill) { card.classList.toggle('compact', S.mode === 'work'); cK.innerHTML = ''; cK.append(k); if (ill) { const em = document.createElement('em'); em.textContent = 'Illustration'; cK.append(em); } cT.textContent = t; cP.textContent = p; cN.textContent = n; card.classList.add('on'); }
  function closeCard() { card.classList.remove('on'); S.cur = -1; HS.forEach(x => x.el.classList.remove('act')); BOX.forEach(x => x.el.classList.remove('hi')); chips.querySelectorAll('button').forEach(b => b.classList.remove('on')); }
  function stopSpin() { if (controls.autoRotate) { controls.autoRotate = false; spinIcon(); } hint.style.opacity = 0; }
  function openHS(i) {
    stopSpin(); S.cur = i; const h = HS[i]; HS.forEach((x, j) => x.el.classList.toggle('act', j === i));
    showCard(h.k, h.t, h.p, `${i + 1} of ${HS.length}`);
    if (h.act === 'screen') { view('screen'); return; }
    const w = W(h.av); fly(w.clone().addScaledVector(h.nv, h.d).add(new THREE.Vector3(0, 6, 0)), w);
  }
  function focusBox(i) {
    stopSpin(); S.cur = i; const b = BOX[i]; BOX.forEach((x, j) => x.el.classList.toggle('hi', j === i));
    chips.querySelectorAll('button').forEach((x, j) => x.classList.toggle('on', j === i)); chips.children[i]?.scrollIntoView({block:'nearest', inline:'center', behavior:reduce ? 'auto' : 'smooth'});
    showCard('In the box', b.n, b.txt, `${i + 1} of ${BOX.length}`);
    const w = W(b.av); const dir = camera.position.clone().sub(controls.target).normalize(); fly(w.clone().addScaledVector(dir, 72), w);
  }

  // ---------------- actions
  function setBlade(k) { for (const b in blades) blades[b].visible = b === k; }
  function runAct(id) {
    stopSpin(); const a = ACT.find(x => x.id === id); const i = ACT.indexOf(a);
    chips.querySelectorAll('button').forEach((x, j) => x.classList.toggle('on', j === i));
    showCard(a.n, a.t, a.p, `${i + 1} of ${ACT.length}`, a.ill); S.cur = i;
    if (id === 'lid') { const open = S.lidT < .5; endAct(); S.lidT = open ? 1 : 0; chips.children[0].querySelector('span').textContent = open ? 'Close lid' : 'Open lid'; view(open ? 'open' : 'work'); return; }
    endAct(); S.act = id; S.t0 = performance.now(); clearFood();
    S.xrT = id === 'weigh' ? 0 : 1; S.lidT = id === 'weigh' ? 1 : 0; chips.children[0].querySelector('span').textContent = S.lidT ? 'Close lid' : 'Open lid';
    if (id === 'weigh') { setBlade('multi'); S.grams = 0; view('weigh'); }
    if (id === 'chop') { setBlade('multi'); [FC.tomato, FC.tomato, FC.onion, FC.onion, FC.ginger].forEach(c => addPiece(c, 3.2, 'box')); addPiece(FC.chilli, 1.6, 'cyl'); addPiece(FC.chilli, 1.6, 'cyl'); view('inside'); }
    if (id === 'saute') { setBlade('saute'); for (let k = 0; k < 46; k++) addPiece([FC.tomato, FC.onion, FC.brown, FC.chilli][k % 4], .9 + Math.random() * .5, 'box'); view('inside'); }
    if (id === 'knead') { setBlade('knead'); const p = addPiece(FC.dough, 5.6, 'sph'); p.r = 2.4; p.y = 3.2; p.dough = true; for (let k = 0; k < 10; k++) addPiece(0xf3e6c7, .5, 'sph'); view('inside'); }
    if (id === 'steam') { setBlade('multi'); water.visible = true; S.heatT = 1; S.st = 1; view('steam'); }
    if (id === 'clean') { setBlade('multi'); water.visible = true; view('inside'); }
  }
  function endAct() { S.st = 0; S.act = null; S.spinT = 0; S.heatT = 0; S.xrT = 0; water.visible = false; clearFood(); setBlade('multi'); drawHome(); scrubIn.visible = false; }
  const scrubIn = scrubber(); scrubIn.visible = false; scrubIn.scale.setScalar(.8); bladeAxis.add(scrubIn); scrubIn.position.y = .4;

  // chips
  function setChips(kind) {
    chips.innerHTML = ''; chips.style.display = kind ? 'flex' : 'none';
    if (kind === 'work') ACT.forEach(a => { const b = document.createElement('button'); b.innerHTML = `<b><svg viewBox="0 0 24 24">${ICON[a.ic]}</svg></b><span>${a.id === 'lid' && S.lidT ? 'Close lid' : a.n}</span>`; b.onclick = () => runAct(a.id); chips.appendChild(b); });
    if (kind === 'box') BOX.forEach((p, i) => { const b = document.createElement('button'); b.innerHTML = `<b>${i + 1}</b><span>${p.n}</span>`; b.onclick = () => focusBox(i); chips.appendChild(b); });
  }
  const HINT = {explore:'Drag to turn · tap the lid to open it · tap a red dot', work:'Pick a function to see it run inside the jar', box:'Tap a part to look closer', size:''};
  function setMode(m) {
    S.mode = m; closeCard(); endAct();
    root3.querySelectorAll('.c3-tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === m));
    S.exT = m === 'box' ? 1 : 0; S.lidT = 0; acc.visible = m === 'box'; sizeG.visible = m === 'size'; shadow.visible = m !== 'size';
    setChips(m === 'work' ? 'work' : m === 'box' ? 'box' : null);
    note.style.display = m === 'size' ? 'block' : 'none';
    hint.textContent = HINT[m]; hint.style.opacity = HINT[m] ? 1 : 0; hint.style.bottom = (m === 'explore' || m === 'size') ? '66px' : '118px';
    controls.maxDistance = m === 'explore' ? 300 : 380;
    view(m);
    if (m === 'work') setTimeout(() => { if (S.mode === 'work' && !S.act) runAct('chop'); }, reduce ? 0 : 500);
  }
  root3.querySelectorAll('.c3-tabs button').forEach(b => b.onclick = () => setMode(b.dataset.t));
  card.querySelector('.x').onclick = () => { closeCard(); if (S.mode === 'work') { endAct(); } view(S.mode === 'work' ? 'work' : S.mode); };
  card.querySelector('.nx').onclick = () => { if (S.mode === 'explore') openHS((S.cur + 1) % HS.length); else if (S.mode === 'box') focusBox((S.cur + 1) % BOX.length); else if (S.mode === 'work') runAct(ACT[(S.cur + 1) % ACT.length].id); };
  card.querySelector('.pv').onclick = () => { if (S.mode === 'explore') openHS((S.cur - 1 + HS.length) % HS.length); else if (S.mode === 'box') focusBox((S.cur - 1 + BOX.length) % BOX.length); else if (S.mode === 'work') runAct(ACT[(S.cur - 1 + ACT.length) % ACT.length].id); };
  const ctrl = root3.querySelector('.c3-ctrl');
  ctrl.querySelector('[data-a=zin]').onclick = () => { stopSpin(); const d = camera.position.clone().sub(controls.target).multiplyScalar(.8); if (d.length() < controls.minDistance) d.setLength(controls.minDistance); fly(controls.target.clone().add(d), controls.target.clone(), 300); };
  ctrl.querySelector('[data-a=zout]').onclick = () => { stopSpin(); const d = camera.position.clone().sub(controls.target).multiplyScalar(1.25); if (d.length() > controls.maxDistance) d.setLength(controls.maxDistance); fly(controls.target.clone().add(d), controls.target.clone(), 300); };
  ctrl.querySelector('[data-a=reset]').onclick = () => { closeCard(); if (S.mode === 'work') endAct(); S.lidT = 0; view(S.mode === 'work' ? 'work' : S.mode); if (S.mode === 'work') setChips('work'); };
  const spinBtn = ctrl.querySelector('[data-a=spin]');
  function spinIcon() { root3.querySelector('.c3-spi').innerHTML = controls.autoRotate ? '<path d="M9 6v12M15 6v12"/>' : '<path d="M8 5l11 7-11 7z"/>'; spinBtn.setAttribute('aria-label', controls.autoRotate ? 'Pause spin' : 'Play spin'); }
  spinBtn.onclick = () => { controls.autoRotate = !controls.autoRotate; spinIcon(); }; if (reduce) spinIcon();

  // click on the model: lid toggles, screen opens its card
  const ray = new THREE.Raycaster(), mv = new THREE.Vector2(); let down = null;
  canvas.addEventListener('pointerdown', e => { down = {x:e.clientX, y:e.clientY}; stopSpin(); tw = null; });
  canvas.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return; down = null;
    const r = canvas.getBoundingClientRect(); mv.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(mv, camera);
    const hit = ray.intersectObjects([P.lid, P.cup, P.steamer, P.slid, P.screen, P.jar], true)[0]; if (!hit) return;
    let o = hit.object; while (o && ![P.lid, P.cup, P.steamer, P.slid, P.screen, P.jar].includes(o)) o = o.parent;
    if (S.mode === 'box' || S.mode === 'size') return;
    if (o === P.screen) { if (S.mode === 'explore') openHS(0); return; }
    if (o === P.jar) { if (S.mode === 'explore') openHS(1); return; }
    if (S.mode === 'explore') { S.lidT = S.lidT > .5 ? 0 : 1; closeCard(); view(S.lidT ? 'open' : 'explore'); hint.textContent = S.lidT ? 'Tap the lid again to close it' : HINT.explore; hint.style.opacity = 1; }
    else if (S.mode === 'work') runAct('lid');
  });

  // ---------------- loop
  function resize() { const w = root3.clientWidth, h = root3.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < 520 ? 34 : 29; camera.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(root3); resize();
  const v3 = new THREE.Vector3(), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  function proj(p, el, w, h, center) { v3.copy(p).add(root.position).project(camera); const x = (v3.x * .5 + .5) * w, y = (-v3.y * .5 + .5) * h; if (center) { el.style.left = x + 'px'; el.style.top = y + 'px'; } else el.style.transform = `translate(${x}px,${y}px)`; }
  const lerpTo = (cur, tgt, k) => cur + (tgt - cur) * (reduce ? 1 : k);
  let last = performance.now(); let lastScr = 0;
  root3.querySelector('.c3-load').remove();
  function tick(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (tw) { const t = Math.min(1, (now - tw.s) / tw.ms), k = ease(t); camera.position.lerpVectors(tw.p0, tw.p1, k); controls.target.lerpVectors(tw.t0, tw.t1, k); if (t >= 1) tw = null; }
    S.ex = lerpTo(S.ex, S.exT, .07); S.lid = lerpTo(S.lid, S.lidT, .055); S.xr = lerpTo(S.xr, S.xrT, .08); S.heat = lerpTo(S.heat, S.heatT, .04);
    const ex = ease(Math.min(1, Math.max(0, S.ex))), lo = Math.min(1, Math.max(0, S.lid));
    // positions: exploded wins, else lid-open path (lift, then travel, then set down)
    for (const k of KEYS) {
      const p0 = P0[k], pos = P[k].position;
      if (PO[k] && lo > 0) {
        const up = k === 'lid' || k === 'cup' ? 9 : 14; const ph1 = Math.min(1, lo / .35), ph2 = Math.min(1, Math.max(0, (lo - .35) / .65));
        const o = PO[k]; const tgt = tmp2.set(o[0], o[1] + (k === 'tray' || k === 'slid' ? 0 : 0), o[2] + JZ);
        if (k === 'tray' || k === 'slid' || k === 'steamer') tgt.y = o[1] + (k === 'steamer' ? 0 : 0);
        tmp.copy(p0); tmp.y += up * ease(ph1); tmp.lerp(tgt, ease(ph2)); if (ph2 > 0 && ph2 < 1) tmp.y += Math.sin(ph2 * Math.PI) * 4;
        pos.copy(tmp);
      } else pos.copy(p0);
      if (ex > 0 && PX[k]) pos.lerp(tmp.set(...PX[k]), ex);
    }
    P.lid.rotation.z = -.35 * Math.sin(Math.min(1, lo) * Math.PI) * 0; P.steamer.rotation.y = 0;
    bladeAxis.position.copy(P0.blade); if (ex > 0) bladeAxis.position.lerp(tmp.set(...PX.blade), ex);
    P.tray.visible = ex > .02 || lo > .02; acc.scale.setScalar(Math.max(.001, ex));
    // x-ray: see-through jar while a function runs
    const xo = 1 - .76 * S.xr; const tr = xo < .99; if (M.steel.transparent !== tr) { M.steel.transparent = M.steelIn.transparent = tr; M.steel.needsUpdate = M.steelIn.needsUpdate = true; } M.steel.opacity = xo; M.steelIn.opacity = xo; M.steel.depthWrite = !tr; M.steelIn.depthWrite = !tr;
    S.sto = lerpTo(S.sto, S.st, .06); momos.visible = S.sto > .05; const so = 1 - .62 * S.sto; const stT = so < .99;
    for (const mm of [M.charcoal, M.lidGrey]) { if (mm.transparent !== stT) { mm.transparent = stT; mm.needsUpdate = true; } mm.opacity = so; mm.depthWrite = !stT; }
    coil.visible = S.heat > .02; M.coil.emissiveIntensity = 1.6 * S.heat; glow.material.opacity = .55 * S.heat * (S.xr > .2 ? 1 : .5);
    // functions
    const el = (now - S.t0) / 1000;
    let target = 0;
    if (S.act === 'chop') {
      target = el < .6 ? 0 : el < 5.4 ? 38 : 0;
      if (el > 1.2 && el < 5.2 && pieces.length < 120 && Math.random() < .6) { const big = pieces.find(p => p.s > 1.2); if (big) { big.s *= .8; big.m.scale.setScalar(big.s / 3.2); for (let k = 0; k < 2; k++) addPiece(big.m.material.color.getHex(), big.s * .45, 'box'); } }
      if (now - lastScr > 120) { lastScr = now; drawRun('Chop', `0:0${Math.min(5, Math.floor(el))}`, 'Multi-function blade|High speed', Math.min(1, el / 5.4), '#2f86f0'); }
    } else if (S.act === 'saute') {
      target = 2.2; S.heatT = 1;
      if (Math.random() < .25) puff((Math.random() - .5) * 3, JY + 21.5, JZ, false);
      if (now - lastScr > 200) { lastScr = now; const tc = Math.min(180, Math.round(30 + el * 25)); drawRun('Sauté', `${tc}°C`, 'Stirring blade, slow|Up to 180°C', Math.min(1, el / 8), '#f2545b'); }
    } else if (S.act === 'knead') {
      target = 5.5;
      if (now - lastScr > 200) { lastScr = now; drawRun('Knead', `0:${String(Math.min(59, Math.floor(el * 4))).padStart(2, '0')}`, 'Dough kneading blade|Atta, jowar, bajra', Math.min(1, el / 10), '#ff9f1c'); }
    } else if (S.act === 'steam') {
      target = .4; water.position.y = JY + 3.2 + Math.sin(now / 200) * .08;
      if (S.heat > .5 && Math.random() < .55) { const a = (-.3 + Math.floor(Math.random() * 6) * .12); puff(Math.sin(a) * 17, SY + 11, Math.cos(a) * 17 + JZ, true); }
      if (S.heat > .4 && Math.random() < .4) puff((Math.random() - .5) * 10, SY + 11.5, JZ + (Math.random() - .5) * 10, false);
      if (now - lastScr > 200) { lastScr = now; drawRun('Steam', `${Math.min(100, Math.round(40 + el * 12))}°C`, 'Steamer on top|Veggies, momos, idlis', Math.min(1, el / 10), '#22b39a'); }
    } else if (S.act === 'weigh') {
      if (el > .9 && el < 5 && Math.random() < .35 && pieces.length < 40) { const p = addPiece([FC.onion, FC.tomato, FC.ginger][pieces.length % 3], 1.6, 'box'); p.y = 26; p.vy = 0; p.drop = true; }
      const tg = Math.min(302, pieces.filter(p => p.landed).length * 13);
      S.grams += (tg - S.grams) * .15;
      if (now - lastScr > 100) { lastScr = now; drawRun('Weighing', `${Math.round(S.grams)} g`, 'Add 300 g onion|Scale built into the jar', Math.min(1, S.grams / 302), '#2f86f0'); }
    } else if (S.act === 'clean') {
      target = 14; scrubIn.visible = true; setBlade('none'); water.position.y = JY + 3.2;
      if (Math.random() < .3) puff((Math.random() - .5) * 8, JY + 5, JZ + (Math.random() - .5) * 8, false);
      if (now - lastScr > 200) { lastScr = now; drawRun('Auto clean', `0:${String(Math.min(59, Math.floor(el * 3))).padStart(2, '0')}`, 'Water rinse|Scrubber attachment', Math.min(1, el / 9), '#59b6ff'); }
    }
    S.spin += (target - S.spin) * (reduce ? 1 : .05);
    bladeAxis.rotation.y += S.spin * dt * (S.act === 'saute' ? -1 : 1);
    blur.material.opacity = Math.min(.55, Math.max(0, (S.spin - 12) / 40));
    // food motion
    for (const p of pieces) {
      if (p.drop) { p.vy -= 60 * dt; p.y += p.vy * dt; if (p.y < .8 + Math.random() * .2) { p.y = .8; p.drop = false; p.landed = true; } p.m.position.set(Math.cos(p.a) * p.r * .6, p.y, Math.sin(p.a) * p.r * .6); continue; }
      if (p.dough) { const t = now / 1000; p.m.position.set(Math.cos(t * 2) * 1.6, 3.0 + Math.sin(t * 5) * .4, Math.sin(t * 2) * 1.6); p.m.scale.set(1 + Math.sin(t * 6) * .12, 1 - Math.sin(t * 6) * .12, 1 + Math.cos(t * 6) * .1); p.m.rotation.y += dt * 2; continue; }
      const sp = S.spin; p.a += dt * (sp * .12 + (S.act === 'saute' ? -.3 : 0)) * (S.act === 'saute' ? -1 : 1);
      const lift = S.act === 'chop' ? Math.min(8, sp * .18) * (.4 + .6 * Math.abs(Math.sin(now / 300 + p.phase))) : S.act === 'saute' ? .6 + Math.abs(Math.sin(now / 500 + p.phase)) * 1.4 : 0;
      const rr2 = Math.min(6.4, p.r + (S.act === 'chop' ? sp * .02 : 0));
      p.m.position.set(Math.cos(p.a) * rr2, p.y * .4 + .4 + lift, Math.sin(p.a) * rr2); p.m.rotation.x += dt * p.spin * (sp > 5 ? 3 : .5); p.m.rotation.z += dt * p.spin;
      if (S.act === 'saute') p.m.material.color.lerp(tmp.set(.55, .3, .12), dt * .02);
    }
    // steam puffs
    for (let i = puffs.length - 1; i >= 0; i--) { const q = puffs[i]; q.life += dt; const t = q.life / q.max; q.s.position.x += q.vx * dt; q.s.position.z += q.vz * dt; q.s.position.y += q.g * dt; q.s.scale.setScalar((q.g > 4 ? 6 : 3.5) * (1 + t * 1.6)); q.s.material.opacity = Math.sin(Math.min(1, t) * Math.PI) * .75; if (t >= 1) { puffG.remove(q.s); q.s.material.dispose(); puffs.splice(i, 1); } }
    controls.update();
    renderer.render(scene, camera);
    // overlays
    const w = root3.clientWidth, h = root3.clientHeight; const cp = camera.position;
    HS.forEach(hh => { const show = S.mode === 'explore' && S.lid < .05; if (!show) { hh.el.style.display = 'none'; return; } const wp = W(hh.av); const f = hh.nv.dot(tmp.copy(cp).sub(wp).normalize()); hh.el.style.display = f > .12 ? 'grid' : 'none'; proj(hh.av, hh.el, w, h); });
    BOX.forEach(b => { const show = S.mode === 'box' && S.ex > .95; b.el.style.display = show ? 'grid' : 'none'; if (show) proj(b.av, b.el, w, h, true); });
    DIMS.forEach((d, i) => { const show = S.mode === 'size'; dimEls[i].style.display = show ? 'block' : 'none'; if (show) proj(d.mid, dimEls[i], w, h, true); });
    requestAnimationFrame(tick);
  }
  setMode('explore'); controls.autoRotate = !reduce; spinIcon(); hint.style.opacity = 1;
  requestAnimationFrame(tick);
  return {setMode, runAct, pause(p){ controls.autoRotate = !p && !reduce; spinIcon(); }};
}

// small rounded box helper
class RoundedBox extends THREE.BufferGeometry {
  constructor(w, h, d, r) {
    super();
    const s = new THREE.Shape(); const x = -w / 2, y = -h / 2; r = Math.min(r, w / 2 - .01, h / 2 - .01);
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    const g = new THREE.ExtrudeGeometry(s, {depth:Math.max(.01, d - 2 * Math.min(r, d / 2 - .01)), bevelEnabled:true, bevelThickness:Math.min(r, d / 2 - .01), bevelSize:0, bevelSegments:3});
    g.translate(0, 0, -(d - 2 * Math.min(r, d / 2 - .01)) / 2); this.copy(g);
  }
}
