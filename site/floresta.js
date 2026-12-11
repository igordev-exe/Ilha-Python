// Ilha da trilha: ilha 3D no mar que a jiboia explora; cada lição dissipa a névoa e monta o acampamento do mundo.
// Dois modos: 'mini' (miniatura no topo da página inicial) e 'cheia' (tela própria, com a jiboia controlável).
// Modelos: KayKit Forest Nature Pack (CC0, Kay Lousberg) em modelos.js; Stylized Tropical Island Nature Pack (amostra grátis,
// Zenthrall Games) em 3d/tropical; acampamento e bichos em 3d/camp; jiboia em img/cobra.webp.
// Visual: sombreado em faixas (MeshToonMaterial) + contorno escuro (OutlineEffect), para combinar com o traço da jiboia.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OutlineEffect } from 'three/addons/effects/OutlineEffect.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { Pass } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { HorizontalTiltShiftShader } from 'three/addons/shaders/HorizontalTiltShiftShader.js';
import { VerticalTiltShiftShader } from 'three/addons/shaders/VerticalTiltShiftShader.js';
import MODELOS from './modelos.js';

// K: escala da ilha (1.25 = 25% maior que a versão original, para a mata respirar e caber o acampamento)
const K = 1.25;
const ESTACOES = [[-6.5, 6], [-1.6, 6.6], [3.6, 5.4], [6.6, 1.6], [2.4, 0.6], [-2.6, 1.2], [-6.6, -1.8], [-4, -5.8], [1, -4.6], [6.2, -6.2], [5.4, -2.2], [-2.2, -2.6]].map(([x, z]) => [x * K, z * K]);
const ESPECIES = ['Tree_1_A', 'Tree_2_A', 'Tree_3_A', 'Tree_4_A', 'Tree_1_B', 'Tree_2_C', 'Tree_3_B', 'Tree_4_B', 'Tree_1_C', 'Tree_3_A'];
const VISTO = 'trilha-floresta-vista', TOPO = 0.5, FUNDO = -2.2, LAGO = [-1.2 * K, -8.2 * K, 2.3 * 1.15, 1.45 * 1.15];
const MEIA = 17 * K; // meia largura do terreno
const FRENTE = 0;
const DEITADO = new Set(['Canoe', 'Fallen_Log']); // ALTURA vale o comprimento, não a altura // giro extra para os bichos (GLB) olharem para onde andam
// altura alvo de cada modelo (unidades da cena; a jiboia tem ~1,1)
const ALTURA = n => /^Rock_[123]/.test(n) ? 0.55 : /^Grass/.test(n) ? 0.42 : /^Bush_[124]/.test(n) ? 0.5 : /^Tree_[1-4]|^Tree_Bare/.test(n) ? 2.3
  : ({ Tree_Palm_Tall_Curved_01: 3.6, Tree_Broadleaf_Round_01: 2.7, Tree_Sapling_Palm_01: 1.2, Plant_Banana_01: 1.25, Flower_Hibiscus_01: 0.45, Fern_Arching_01: 0.38,
    Bush_Round_01: 0.75, Grass_Clump_Medium_02: 0.35, BeachGrass_Clump_01: 0.45, Coral_Brain_02: 0.45, Driftwood_Log_01: 0.3, Shell_Conch_01: 0.14,
    Rock_Boulder_Grey_Round_01: 1.1, Rock_Mossy_01: 0.6, Rock_Small_Round_01: 0.25,
    Tent_Dome: 1.05, Tent_Ridge: 0.95, Campfire: 0.36, Lantern: 0.62, Log_Bench: 0.42, Backpack: 0.42, Firewood_Stack: 0.5, Cooking_Tripod: 0.85,
    Deer: 1.25, Fox: 0.5, Duck: 0.3, Canoe: 1.9, Mushrooms: 0.28, Fallen_Log: 1.1 })[n] || 1;
const TROPICAL = new Set(['Tree_Palm_Tall_Curved_01', 'Tree_Broadleaf_Round_01', 'Tree_Sapling_Palm_01', 'Plant_Banana_01', 'Flower_Hibiscus_01', 'Fern_Arching_01', 'Bush_Round_01', 'Grass_Clump_Medium_02', 'BeachGrass_Clump_01', 'Coral_Brain_02', 'Driftwood_Log_01', 'Shell_Conch_01', 'Rock_Boulder_Grey_Round_01', 'Rock_Mossy_01', 'Rock_Small_Round_01']);
// Low-Poly Lakeside Campsite Kit (CC0, Code-Built Props) + bússola do JellySquish Forest Pack (livre, sem atribuição) em 3d/camp
const CAMP = new Set(['Tent_Dome', 'Tent_Ridge', 'Campfire', 'Lantern', 'Log_Bench', 'Backpack', 'Firewood_Stack', 'Cooking_Tripod', 'Deer', 'Fox', 'Duck', 'Canoe', 'Mushrooms', 'Fallen_Log']);

// ---------- relevo ----------
const RAIO = a => 10.8 * K * (1 + 0.05 * Math.sin(3 * a + 0.6) + 0.035 * Math.sin(5 * a + 2.1) + 0.02 * Math.sin(7 * a));
function hash(x, z) { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
function ruido(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = hash(ix, iz), b = hash(ix + 1, iz), c = hash(ix, iz + 1), d = hash(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}
const fbm = (x, z) => (ruido(x, z) - 0.5) + 0.5 * (ruido(x * 2.1, z * 2.1) - 0.5);
const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, f) => a + (b - a) * f;
const perto = (x, z) => ESTACOES.reduce((m, [a, b]) => Math.min(m, Math.hypot(a - x, b - z)), 99);
function alt(x, z) {
  const r = Math.hypot(x, z), n = r / RAIO(Math.atan2(z, x));
  const topo = TOPO + 0.12 * fbm(x * 0.32, z * 0.32) * suave(1.2, 2.6, perto(x, z));
  let h = n < 0.8 ? topo : n < 1 ? mix(topo, -0.04, suave(0.8, 1, n)) : Math.max(FUNDO, -0.04 - (n - 1) * 7.5);
  const lx = (x - LAGO[0]) / LAGO[2], lz = (z - LAGO[1]) / LAGO[3], ld = lx * lx + lz * lz;
  if (ld < 1.3) h -= 0.34 * suave(1.3, 0.55, ld);
  return h;
}
const raioN = (x, z) => Math.hypot(x, z) / RAIO(Math.atan2(z, x));
const noLago = (x, z, m = 1) => ((x - LAGO[0]) / LAGO[2]) ** 2 + ((z - LAGO[1]) / LAGO[3]) ** 2 < m;
// píer de madeira apontando para o mar aberto
const PIER = (() => { const a = Math.atan2(-25, -29), R = RAIO(a); return { a, dx: Math.cos(a), dz: Math.sin(a), ini: R * 0.84, fim: R * 1.3, larg: 0.62, y: 0.34 }; })();
const noPier = (x, z, folga = 0) => { const u = x * PIER.dx + z * PIER.dz, v = -x * PIER.dz + z * PIER.dx; return u > PIER.ini - folga && u < PIER.fim + folga && Math.abs(v) < PIER.larg + folga; };
const chaoJ = (x, z) => noPier(x, z) && raioN(x, z) > 0.86 ? Math.max(alt(x, z), PIER.y) : alt(x, z) + (ESTACOES.some(([a, b]) => Math.hypot(a - x, b - z) < 1.02) ? 0.23 : 0);
const andavel = (x, z) => (raioN(x, z) < 0.965 && !noLago(x, z, 1.15)) || noPier(x, z, -0.12);

// ---------- luz por horário ----------
const FASES = {
  noite:  { nome: 'Noite com vagalumes', ceu: 0x4a62a0, chao: 0x14262c, hemi: 1.0, sol: 0x9db8ff, solI: 1.1, exp: 1.0, raso: 0x1f6a8a, fundoMar: 0x0b2c4a, lago: 0x2a5d8a, ceuFundo: 0x0e1a30, noite: 1, fundo: ['#123552', '#0c243b', '#081626'] },
  aurora: { nome: 'Amanhecer na ilha', ceu: 0xffc8b0, chao: 0x40504a, hemi: 1.05, sol: 0xffb27a, solI: 2.2, exp: 1.05, raso: 0x5cc9c4, fundoMar: 0x2a7aa6, lago: 0x6fb6d6, ceuFundo: 0xf2c4a6, noite: 0.25, fundo: ['#46788c', '#2c4f60', '#14303a'] },
  dia:    { nome: 'Dia de sol', ceu: 0xcfeaff, chao: 0x2c5a3a, hemi: 1.25, sol: 0xffe0b0, solI: 2.9, exp: 1.08, raso: 0x3fd3c6, fundoMar: 0x1673a6, lago: 0x4fb3d9, ceuFundo: 0x9fd6ef, noite: 0, fundo: ['#1f6f78', '#144a52', '#0d3030'] },
  poente: { nome: 'Pôr do sol', ceu: 0xffcfb0, chao: 0x5a3a2a, hemi: 1.2, sol: 0xff9a4d, solI: 3.0, exp: 1.12, raso: 0x58bfc0, fundoMar: 0x2c6c9c, lago: 0x7fa9c9, ceuFundo: 0xf0a47c, noite: 0.12, fundo: ['#8a5a3c', '#4a3a40', '#1b2a30'] },
  lusco:  { nome: 'Anoitecer', ceu: 0x8a7ab8, chao: 0x2a2030, hemi: 0.7, sol: 0xd77ab0, solI: 0.8, exp: 0.95, raso: 0x3a7f9c, fundoMar: 0x1d3f6a, lago: 0x3d6a9a, ceuFundo: 0x4e4f80, noite: 0.7, fundo: ['#3a3f6a', '#232a4a', '#101a2a'] }
};
const ROTEIRO = [[0, 'noite'], [5, 'noite'], [6.3, 'aurora'], [8, 'dia'], [16.5, 'dia'], [18, 'poente'], [19.3, 'lusco'], [20.5, 'noite'], [24, 'noite']];
function horaAgora() {
  const q = window.HORA_ILHA !== undefined ? (window.HORA_ILHA === 'auto' ? null : window.HORA_ILHA) : new URLSearchParams(location.search).get('hora');
  if (q != null && q !== '' && !isNaN(+q)) return ((+q % 24) + 24) % 24;
  const d = new Date(); return d.getHours() + d.getMinutes() / 60;
}
function chuvaDoDia() {
  const q = window.CHUVA_ILHA !== undefined ? window.CHUVA_ILHA : new URLSearchParams(location.search).get('chuva');
  if (q === true || q === '1') return true; if (q === false || q === '0') return false;
  const d = new Date(), h = Math.sin((d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) * 12.9898) * 43758.5453;
  return h - Math.floor(h) < 0.22; // ~1 dia em cada 4 ou 5
}
function luzDaHora(h) {
  let i = 0; while (i < ROTEIRO.length - 2 && h >= ROTEIRO[i + 1][0]) i++;
  const [h0, n0] = ROTEIRO[i], [h1, n1] = ROTEIRO[i + 1], f = h1 > h0 ? Math.min(1, Math.max(0, (h - h0) / (h1 - h0))) : 0;
  const A = FASES[n0], B = FASES[n1], c = k => new THREE.Color(A[k]).lerp(new THREE.Color(B[k]), f);
  const fundo = A.fundo.map((x, j) => '#' + new THREE.Color(x).lerp(new THREE.Color(B.fundo[j]), f).getHexString());
  const L = { nome: (f < 0.5 ? A : B).nome, fundo };
  ['ceu', 'chao', 'sol', 'raso', 'fundoMar', 'lago', 'ceuFundo'].forEach(k => { L[k] = c(k); });
  ['hemi', 'solI', 'exp', 'noite'].forEach(k => { L[k] = mix(A[k], B[k], f); });
  return L;
}

// ---------- visual em faixas ----------
const GRAD = (() => { const t = new THREE.DataTexture(new Uint8Array([105, 185, 255]), 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
function toon(m) {
  if (!m || m.isMeshToonMaterial) return m;
  const t = new THREE.MeshToonMaterial({ color: m.color ? m.color.clone() : 0xffffff, map: m.map || null, vertexColors: !!m.vertexColors, transparent: !!m.transparent,
    opacity: m.opacity ?? 1, alphaTest: m.alphaTest || 0, side: m.side ?? THREE.FrontSide, gradientMap: GRAD,
    emissive: m.emissive ? m.emissive.clone() : 0x000000, emissiveMap: m.emissiveMap || null, emissiveIntensity: m.emissiveIntensity ?? 1 });
  t.name = m.name; return t;
}
const semContorno = (...ms) => ms.forEach(m => [].concat(m).forEach(x => { x.userData.outlineParameters = { visible: false }; }));
const SEM_CONTORNO = /Coral|Shell|Grass|BeachGrass/;

// ---------- modelos ----------
const cache = {}, loader = new GLTFLoader();
const preparar = cena => {
  cena.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.material = Array.isArray(o.material) ? o.material.map(toon) : toon(o.material); } });
  const b = new THREE.Box3().setFromObject(cena); cena.userData.h = Math.max(0.01, b.max.y - b.min.y); cena.userData.base = b.min.y;
  cena.userData.w = Math.max(0.01, b.max.x - b.min.x, b.max.z - b.min.z); return cena;
};
const carregar = nome => cache[nome] || (cache[nome] = (TROPICAL.has(nome) || CAMP.has(nome)
  ? loader.loadAsync(`3d/${CAMP.has(nome) ? 'camp' : 'tropical'}/${nome}.glb`)
  : loader.parseAsync(Uint8Array.from(atob(MODELOS[nome]), c => c.charCodeAt(0)).buffer, '3d/')).then(g => { const c = preparar(g.scene); if (SEM_CONTORNO.test(nome)) c.traverse(o => { if (o.isMesh) semContorno(o.material); }); return c; }));
function rng(seed) { let s = seed; return () => (s = s * 16807 % 2147483647) / 2147483647; }
const mola = t => 1 - Math.pow(2, -10 * t) * Math.cos(t * 6.4);
const saida = t => 1 - Math.pow(1 - t, 3);

function placaTextura(num, estado) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = estado === 'feito' ? '#f2b33d' : estado === 'atual' ? '#d97d24' : estado === 'desc' ? '#495a50' : '#8a5a34'; x.fillRect(0, 0, 256, 128);
  x.strokeStyle = '#00000040'; x.lineWidth = 10; x.strokeRect(5, 5, 246, 118);
  x.fillStyle = estado === 'bloq' || estado === 'desc' ? '#f3dfbf' : '#1d0e00'; x.font = '700 74px Fraunces, Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(estado === 'feito' ? num + ' ✓' : estado === 'desc' ? '?' : num, 128, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function bolinha(cor) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, '#ffffff'); r.addColorStop(0.25, cor + 'cc'); r.addColorStop(1, cor + '00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
// halo colorido e suave para luzes (sem miolo branco, que estourava em manchas)
function halo(cor) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, cor + 'ff'); r.addColorStop(0.18, cor + 'aa'); r.addColorStop(0.5, cor + '33'); r.addColorStop(1, cor + '00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// tufo de névoa: várias manchas radiais sobrepostas, bordas bem suaves
function nevoaTextura() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = rng(19);
  for (let i = 0; i < 7; i++) {
    const x = 34 + r() * 60, y = 44 + r() * 40, R = 22 + r() * 26, gr = g.createRadialGradient(x, y, 0, x, y, R);
    gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(0.55, 'rgba(255,255,255,.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------- folha da jiboia (img/cobra.webp: 6 colunas x 6 linhas, células 208x144) ----------
// linha 0: rastejando p/ direita · 1: p/ esquerda · 2: vindo p/ a câmera · 3: parada (dir, esq, frente, costas) · 4: efeitos (parar, levantar, esconder, virar, pular)
const ANIM = { dir: [0, 5], esq: [1, 5], frente: [2, 5], costas: [5, 6] };

function montar(el, dados, op) {
  if (typeof op === 'function') op = { aoClicar: op };
  op = op || {};
  const cheia = op.modo === 'cheia';
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: !cheia });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, cheia ? 2 : 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  el.appendChild(renderer.domElement);
  const contorno = new OutlineEffect(renderer, { defaultThickness: cheia ? 0.0042 : 0.0032, defaultColor: [0.16, 0.11, 0.07], defaultAlpha: 0.85 });
  const camadas = document.createElement('div'); camadas.className = 'm3-rotulos'; el.appendChild(camadas);
  let composer = null, bloom = null, grade = null, tiltH = null, tiltV = null;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cena = new THREE.Scene();
  const cam = cheia ? new THREE.PerspectiveCamera(38, 1, 0.1, 400) : new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 300);
  if (cheia) cena.fog = new THREE.Fog(0x9fd6ef, 55, 150);
  const hemi = new THREE.HemisphereLight(0xcfeaff, 0x2c5a3a, 1.25); cena.add(hemi);
  const sol = new THREE.DirectionalLight(0xffe0b0, 2.9);
  sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.03;
  Object.assign(sol.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 90 }); cena.add(sol);

  const ilha = new THREE.Group(); cena.add(ilha);
  // céu em degradê: horizonte claro, zênite profundo, halo do sol (ou da lua) e a névoa de distância na cor do horizonte
  const uCeu = { topo: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, solDir: { value: new THREE.Vector3(0, 1, 0) }, solCor: { value: new THREE.Color() } };
  let ceu = null;
  if (cheia) {
    ceu = new THREE.Mesh(new THREE.SphereGeometry(220, 32, 16), new THREE.ShaderMaterial({ uniforms: uCeu, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 topo; uniform vec3 hor; uniform vec3 solCor; uniform vec3 solDir; varying vec3 vD; void main(){ vec3 d = normalize(vD); float h = clamp(d.y, 0.0, 1.0); vec3 c = mix(hor, topo, pow(h, 0.5)); float s = max(dot(d, normalize(solDir)), 0.0); c += solCor * (smoothstep(0.9975, 0.999, s) * 1.6 + pow(s, 10.0) * 0.35); gl_FragColor = vec4(c, 1.0); }' }));
    ceu.renderOrder = -10; ceu.frustumCulled = false; cena.add(ceu); semContorno(ceu.material);
  }
  const descartar = [];
  const reg = x => { if (x) descartar.push(x); return x; };

  // terreno: relevo com cores por vértice (grama no alto, areia na praia, fundo de areia sob a água)
  const gTer = reg(new THREE.PlaneGeometry(MEIA * 2, MEIA * 2, 210, 210)); gTer.rotateX(-Math.PI / 2);
  { const p = gTer.attributes.position, cor = new Float32Array(p.count * 3), c = new THREE.Color();
    const GRAMA = new THREE.Color(0x5ba844), GRAMA2 = new THREE.Color(0x8ccf52), AREIA = new THREE.Color(0xf1dba2), MOLHADA = new THREE.Color(0xd8bd84), FUNDOA = new THREE.Color(0xe9d6a3), FUNDOB = new THREE.Color(0x6fa79a);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), h = alt(x, z), n = raioN(x, z); p.setY(i, h);
      if (h < -0.02) c.copy(FUNDOA).lerp(FUNDOB, suave(-0.1, -1.9, h));
      else {
        c.copy(GRAMA).lerp(GRAMA2, ruido(x * 0.6, z * 0.6));
        const praia = Math.max(suave(0.8, 0.86, n), noLago(x, z, 1.35) ? suave(1.35, 1.0, ((x - LAGO[0]) / LAGO[2]) ** 2 + ((z - LAGO[1]) / LAGO[3]) ** 2) : 0);
        c.lerp(AREIA, praia); if (h < 0.06) c.lerp(MOLHADA, suave(0.06, -0.02, h));
      }
      cor[i * 3] = c.r; cor[i * 3 + 1] = c.g; cor[i * 3 + 2] = c.b;
    }
    gTer.setAttribute('color', new THREE.BufferAttribute(cor, 3)); gTer.computeVertexNormals(); }
  const terreno = new THREE.Mesh(gTer, reg(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: GRAD })));
  terreno.receiveShadow = true; ilha.add(terreno); semContorno(terreno.material);
  const leito = new THREE.Mesh(reg(new THREE.PlaneGeometry(400, 400)), reg(new THREE.MeshStandardMaterial({ color: 0x135f80, roughness: 1 })));
  leito.rotation.x = -Math.PI / 2; leito.position.y = FUNDO - 0.05; leito.visible = cheia; cena.add(leito); semContorno(leito.material);

  // mar: transparente no raso (mostra a areia e os corais), opaco no fundo; ondas na GPU (vertex shader)
  const gMar = reg(new THREE.PlaneGeometry(cheia ? 300 : 90, cheia ? 300 : 90, 96, 96)); gMar.rotateX(-Math.PI / 2);
  const corMar = new Float32Array(gMar.attributes.position.count * 4), profMar = [];
  for (let i = 0; i < gMar.attributes.position.count; i++) {
    const x = gMar.attributes.position.getX(i), z = gMar.attributes.position.getZ(i);
    profMar.push([suave(-0.15, -1.8, Math.abs(x) < MEIA && Math.abs(z) < MEIA ? alt(x, z) : FUNDO), cheia ? 1 : 1 - suave(22, 40, Math.hypot(x, z))]);
  }
  gMar.setAttribute('color', new THREE.BufferAttribute(corMar, 4));
  const marU = { uTime: { value: 0 }, uChuva: { value: 0 }, uNoite: { value: 0 } };
  let chuvaAlvo = chuvaDoDia() ? 1 : 0, chuvaQ = chuvaAlvo;
  const profAttr = new Float32Array(profMar.length); profMar.forEach(([pp], i) => { profAttr[i] = pp; }); gMar.setAttribute('prof', new THREE.BufferAttribute(profAttr, 1));
  // faixas de espuma que correm para a praia, brilhos de sol piscando no fundo e anéis de gota quando chove
  const AGUA_FUNC = `uniform float uTime; uniform float uChuva; uniform float uNoite; varying float vProf; varying vec2 vW;
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
    float anel(vec2 w, float tam, float vel, float sem){ vec2 c = floor(w / tam), l = fract(w / tam) - 0.5; float h = h21(c + sem); l -= (vec2(h, fract(h * 7.3)) - 0.5) * 0.5; float t = fract(uTime * vel + h * 9.0); return smoothstep(0.045, 0.0, abs(length(l) - t * 0.42)) * (1.0 - t); }`;
  function aguaEstilizada(mat, comProf) {
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, marU);
      sh.vertexShader = 'uniform float uTime;\nvarying float vProf; varying vec2 vW;\n' + (comProf ? 'attribute float prof;\n' : '') + sh.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n' + (comProf ? 'transformed.y += 0.045 * sin(position.x * 0.5 + uTime * 1.2) + 0.035 * cos(position.z * 0.6 + uTime * 0.9);\nvProf = prof;' : 'vProf = 0.6;') + '\nvW = (modelMatrix * vec4(position, 1.0)).xz;');
      sh.fragmentShader = AGUA_FUNC + '\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        float ang = atan(vW.y, vW.x), RR = ${(10.8 * K).toFixed(3)} * (1.0 + 0.05 * sin(3.0 * ang + 0.6) + 0.035 * sin(5.0 * ang + 2.1) + 0.02 * sin(7.0 * ang));
        float dn = ${comProf ? 'length(vW) / RR - 1.0' : '1.0'};
        float ruid = vn(vW * 0.6 + uTime * 0.06);
        float on = sin(dn * 95.0 - uTime * 1.4 + ruid * 4.0);
        float faixa = smoothstep(0.9, 0.98, on) * smoothstep(0.2, 0.03, dn) * smoothstep(0.0, 0.025, dn) * 0.75;
        float rebent = smoothstep(0.035, 0.012, dn) * step(-0.01, dn) * (0.45 + 0.55 * vn(vW * 1.6 + vec2(uTime * 0.5, 0.0)));
        float linhaFundo = smoothstep(0.006, 0.0, abs(dn - 0.24 - 0.03 * ruid)) * 0.18;
        float esp = max(max(faixa, rebent * 0.85), linhaFundo);
        float gotas = (anel(vW, 1.3, 0.9, 0.0) + anel(vW + 0.65, 1.1, 1.13, 3.7)) * uChuva * 0.75;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), clamp(esp + gotas, 0.0, 1.0) * (1.0 - 0.45 * uNoite));
        diffuseColor.a = max(diffuseColor.a, esp * 0.95);
        vec2 cel = floor(vW / 1.5), lc = fract(vW / 1.5) - 0.5; float hc = h21(cel); lc -= (vec2(hc, fract(hc * 13.1)) - 0.5) * 0.6;
        float estrela = max(0.0, 1.0 - (abs(lc.x) * 30.0 + abs(lc.y) * 6.0)) + max(0.0, 1.0 - (abs(lc.y) * 30.0 + abs(lc.x) * 6.0));
        float brilhoAgua = estrela * pow(max(0.0, sin(uTime * 2.2 + hc * 50.0)), 14.0) * step(0.6, hc) * smoothstep(0.15, 0.55, vProf) * (1.0 - uChuva) * (1.0 - 0.6 * uNoite);
        diffuseColor.a = max(diffuseColor.a, brilhoAgua);`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vec3(1.0, 0.97, 0.85) * brilhoAgua * 1.2;');
    };
    mat.customProgramCacheKey = () => 'agua' + (comProf ? 1 : 0);
  }
  const matMar = reg(new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, roughness: 0.18, metalness: 0.05, flatShading: true, depthWrite: false }));
  aguaEstilizada(matMar, true);
  const mar = new THREE.Mesh(gMar, matMar);
  cena.add(mar); semContorno(mar.material);
  // espuma na linha da praia
  const gEsp = reg(new THREE.BufferGeometry()); { const v = [], ix = [], N = 160;
    for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, r = RAIO(a); [0.975, 1.035].forEach(k => v.push(Math.cos(a) * r * k, 0.035, Math.sin(a) * r * k)); if (i) { const b = (i - 1) * 2; ix.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); } }
    gEsp.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); gEsp.setIndex(ix); }
  const espuma = new THREE.Mesh(gEsp, reg(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }))); ilha.add(espuma); semContorno(espuma.material);

  // trilha de terra batida
  const est = ESTACOES.map(([x, z]) => new THREE.Vector3(x, 0, z));
  const ponta = (a, b) => { const d = a.clone().sub(b).normalize(); const p = a.clone(); for (let i = 0; i < 80 && raioN(p.x, p.z) < 0.84; i++) p.addScaledVector(d, 0.1); return p; };
  // a trilha sai da praia, passa pelas estações na ordem e termina na última (mundos 11 e 12 ficam no miolo da ilha)
  const curva = new THREE.CatmullRomCurve3([ponta(est[0], est[1]), ...est], false, 'catmullrom', 0.5);
  const amostras = curva.getSpacedPoints(400), pos = [], idx = [];
  amostras.forEach((p, i) => {
    const t = curva.getTangentAt(i / 400), n = new THREE.Vector3(-t.z, 0, t.x).normalize().multiplyScalar(0.62);
    pos.push(p.x + n.x, alt(p.x + n.x, p.z + n.z) + 0.05, p.z + n.z, p.x - n.x, alt(p.x - n.x, p.z - n.z) + 0.05, p.z - n.z);
    if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  });
  const gT = reg(new THREE.BufferGeometry()); gT.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); gT.setIndex(idx); gT.computeVertexNormals();
  const trilha = new THREE.Mesh(gT, reg(new THREE.MeshToonMaterial({ color: 0xdcae70, gradientMap: GRAD, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }))); trilha.receiveShadow = true; ilha.add(trilha); semContorno(trilha.material);
  const pertoTrilha = (x, z, d) => amostras.some(p => (p.x - x) ** 2 + (p.z - z) ** 2 < d * d);

  // lago de água doce
  const lago = new THREE.Mesh(reg(new THREE.CircleGeometry(1, 40)), reg(new THREE.MeshStandardMaterial({ color: 0x4fb3d9, roughness: 0.12, transparent: true, opacity: 0.88 }))); semContorno(lago.material);
  lago.rotation.x = -Math.PI / 2; lago.position.set(LAGO[0], TOPO - 0.1, LAGO[1]); lago.scale.set(LAGO[2] * 1.02, LAGO[3] * 1.02, 1); ilha.add(lago); aguaEstilizada(lago.material, false);

  // estações: base de pedra + placa de madeira com o número
  const clicaveis = [], madeira = reg(new THREE.MeshToonMaterial({ color: 0x7a4c28, gradientMap: GRAD }));
  const gPedra = reg(new THREE.CylinderGeometry(0.95, 1.05, 0.26, 28)), mPedra = reg(new THREE.MeshToonMaterial({ color: 0xcdbb95, gradientMap: GRAD }));
  const gAnel = reg(new THREE.RingGeometry(1.2, 1.42, 36)), gPoste = reg(new THREE.BoxGeometry(0.13, 1.85, 0.11)), gTab = reg(new THREE.BoxGeometry(1.5, 0.75, 0.12));
  const estacoes = ESTACOES.map(([x, z], k) => {
    const g = new THREE.Group(); g.position.set(x, alt(x, z), z); ilha.add(g);
    const pedra = new THREE.Mesh(gPedra, mPedra);
    pedra.position.y = 0.1; pedra.castShadow = pedra.receiveShadow = true; g.add(pedra);
    const anel = new THREE.Mesh(gAnel, reg(new THREE.MeshBasicMaterial({ color: 0xffc94d, transparent: true, opacity: 0, depthWrite: false }))); semContorno(anel.material);
    anel.rotation.x = -Math.PI / 2; anel.position.y = 0.06; g.add(anel);
    const placa = new THREE.Group(); placa.position.set(-0.75, 0, -0.75); g.add(placa);
    const poste = new THREE.Mesh(gPoste, madeira); poste.position.set(0, 0.925, -0.12); poste.castShadow = true; placa.add(poste);
    const face = reg(new THREE.MeshToonMaterial({ gradientMap: GRAD, emissive: 0xffffff, emissiveIntensity: 0 }));
    const tab = new THREE.Mesh(gTab, [madeira, madeira, madeira, madeira, face, madeira]); tab.position.y = 1.55; tab.castShadow = true; placa.add(tab);
    [pedra, tab, poste].forEach(o => { o.userData.k = k; clicaveis.push(o); });
    return { g, anel, tab, placa, est: '' };
  });

  // vagas das árvores de cada mundo + enfeites
  const ocupados = [[LAGO[0], LAGO[1], 2.8]];
  const livre = (x, z, r, nMax = 0.78) => raioN(x, z) < nMax && !noLago(x, z, 1.6) && !pertoTrilha(x, z, 0.95 + r * 0.3)
    && !ocupados.some(([a, b, rr]) => (a - x) ** 2 + (b - z) ** 2 < (r + rr) ** 2) && !ESTACOES.some(([a, b]) => (a - x) ** 2 + (b - z) ** 2 < 2.5 ** 2);
  const vagas = ESTACOES.map(([sx, sz], k) => {
    // bosque do mundo: 3 árvores ao lado da estação, longe da trilha e do acampamento
    const r = rng(101 + k * 7919);
    for (let i = 0; i < 26; i++) {
      const a0 = i * 0.2417 * 2 * Math.PI + k, pos = [];
      for (const [d, da] of [[2.9, -0.3], [2.9, 0.3], [3.7, 0]]) pos.push([sx + Math.cos(a0 + da) * d, sz + Math.sin(a0 + da) * d]);
      if (pos.every(([x, z]) => livre(x, z, 0.5) && !noPier(x, z, 0.6))) { const lista = pos.map(([x, z]) => [x, z, r() * Math.PI * 2, 0.85 + r() * 0.3]); pos.forEach(([x, z]) => ocupados.push([x, z, 0.5])); return lista; }
    }
    const lista = [];
    for (let t = 0; t < 600 && lista.length < 3; t++) {
      const a = r() * Math.PI * 2, d = 2.6 + r() * 2.2, x = sx + Math.cos(a) * d, z = sz + Math.sin(a) * d;
      if (livre(x, z, 0.75)) { lista.push([x, z, r() * Math.PI * 2, 0.85 + r() * 0.3]); ocupados.push([x, z, 0.75]); }
    }
    return lista;
  });
  const clonar = async (nome, x, z, rot, fator, y) => {
    const b = await carregar(nome), m = b.clone(), esc = ALTURA(nome) * fator / (DEITADO.has(nome) ? b.userData.w : b.userData.h);
    // assenta a base do modelo no ponto mais baixo do chão em volta; pedras ficam meio enterradas
    const raio = ALTURA(nome) * fator * 0.45, chao = y ?? Math.min(...[[0, 0], [raio, 0], [-raio, 0], [0, raio], [0, -raio]].map(([a, c]) => alt(x + a, z + c)));
    m.position.set(x, chao - b.userData.base * esc - (/Rock|Boulder|Coral/.test(nome) ? ALTURA(nome) * fator * 0.28 : 0.03), z); m.rotation.y = rot; m.scale.setScalar(esc); m.userData.topo = b.userData.base + b.userData.h; return m;
  };
  const enfeites = [], balancam = [];
  const vento = (o, amp) => { o.userData.vento = [amp, o.position.x * 0.37 + o.position.z * 0.23, o.rotation.x, o.rotation.z]; balancam.push(o); };
  { const r = rng(4242), por = (lista, nMin, nMax, qtd, raio, tent = 900) => {
      for (let t = 0, n = 0; t < tent && n < qtd; t++) {
        const a = r() * 6.283, nn = mix(nMin, nMax, r()), R = RAIO(a) * nn, x = Math.cos(a) * R, z = Math.sin(a) * R;
        if (nn < 0.8 ? livre(x, z, raio) : !ocupados.some(([p, q, rr]) => (p - x) ** 2 + (q - z) ** 2 < (raio + rr) ** 2)) {
          enfeites.push([lista[Math.floor(r() * lista.length)], x, z, r() * 6.3, 0.75 + r() * 0.5]); ocupados.push([x, z, raio]); n++;
        }
      }
    };
    // grupo: um item principal no centro e companheiros em volta (coqueiral, jardim, rochedo)
    const touceira = (lista, nMin, nMax, qtd, [m0, m1], raio, esp) => {
      for (let t = 0, n = 0; t < 3000 && n < qtd; t++) {
        const a = r() * 6.283, nn = mix(nMin, nMax, r()), R = RAIO(a) * nn, cx = Math.cos(a) * R, cz = Math.sin(a) * R;
        if (noPier(cx, cz, raio) || !(nn < 0.8 ? livre(cx, cz, raio) : !ocupados.some(([p, q, rr]) => (p - cx) ** 2 + (q - cz) ** 2 < (raio + rr) ** 2))) continue;
        ocupados.push([cx, cz, raio]); n++;
        const m = m0 + Math.floor(r() * (m1 - m0 + 1));
        for (let j = 0; j < m; j++) {
          const b = j * 2.4 + r(), d = j ? esp * (0.55 + r() * 0.5) : 0, x = cx + Math.cos(b) * d, z = cz + Math.sin(b) * d;
          if (j && (pertoTrilha(x, z, 0.85) || noLago(x, z, 1.3) || perto(x, z) < 1.5 || noPier(x, z, 0.3))) continue;
          const nome = j === 0 ? lista[0] : lista[1 + Math.floor(r() * (lista.length - 1))];
          enfeites.push([nome, x, z, r() * 6.3, (j ? 0.75 : 1) * (0.88 + r() * 0.25)]);
        }
      }
    };
    // o píer reserva o espaço dele
    for (let u = PIER.ini - 1; u < PIER.fim; u += 0.8) ocupados.push([PIER.dx * u, PIER.dz * u, 1.1]);
    touceira(['Tree_Palm_Tall_Curved_01', 'Tree_Palm_Tall_Curved_01', 'Tree_Sapling_Palm_01', 'BeachGrass_Clump_01', 'BeachGrass_Clump_01'], 0.81, 0.89, 8, [3, 5], 2.0, 1.3); // coqueirais
    touceira(['BeachGrass_Clump_01', 'BeachGrass_Clump_01', 'Shell_Conch_01'], 0.83, 0.92, 7, [2, 4], 0.8, 0.6);
    touceira(['Rock_Boulder_Grey_Round_01', 'Rock_Mossy_01', 'Rock_Small_Round_01'], 0.96, 1.03, 3, [2, 3], 1.4, 0.95);                    // pedras na arrebentação
    por(['Driftwood_Log_01', 'Shell_Conch_01', 'Shell_Conch_01'], 0.87, 0.95, 7, 0.45);
    por(['Coral_Brain_02'], 1.04, 1.13, 12, 0.5);                                                                                        // recife no raso
    touceira(['Plant_Banana_01', 'Fern_Arching_01', 'Flower_Hibiscus_01', 'Bush_Round_01', 'Fern_Arching_01'], 0.12, 0.76, 6, [3, 4], 1.5, 1.0); // jardins de bananeira
    touceira(['Bush_Round_01', 'Flower_Hibiscus_01', 'Flower_Hibiscus_01', 'Fern_Arching_01'], 0.12, 0.77, 7, [3, 4], 1.2, 0.8);              // moitas floridas
    touceira(['Bush_Round_01', 'Fern_Arching_01', 'Bush_Round_01', 'Grass_Clump_Medium_02'], 0.7, 0.8, 9, [2, 3], 1.0, 0.8);   // orla verde entre grama e areia
    touceira(['Rock_Mossy_01', 'Fern_Arching_01', 'Rock_Small_Round_01'], 0.15, 0.76, 3, [2, 3], 1.1, 0.7);                                  // rochedos com samambaia
    touceira(['Tree_Broadleaf_Round_01', 'Bush_Round_01', 'Fern_Arching_01', 'Plant_Banana_01'], 0.45, 0.78, 3, [2, 3], 1.8, 1.3);             // bosque
    por(['Fallen_Log', 'Mushrooms', 'Mushrooms'], 0.2, 0.76, 7, 0.5);                                                                   // troncos e cogumelos
    // canteiro de flores em cada estação, do lado oposto à placa
    ESTACOES.forEach(([sx, sz]) => { let n = 0;
      for (const a of [0.6, 1.0, 0.2, 1.4, -0.2, 1.8]) { if (n >= 2) break;
        const x = sx + Math.cos(a) * 1.4, z = sz + Math.sin(a) * 1.4;
        if (pertoTrilha(x, z, 0.8) || raioN(x, z) > 0.8 || noLago(x, z, 1.3)) continue;
        enfeites.push([n ? 'Fern_Arching_01' : 'Flower_Hibiscus_01', x, z, r() * 6.3, 1]); n++; } });
    // pedrinhas na beira da trilha
    for (let i = 4; i < amostras.length - 4; i += 9) {
      const p = amostras[i], q = amostras[i + 1], tx = q.x - p.x, tz = q.z - p.z, l = Math.hypot(tx, tz) || 1, lado = (i / 9) % 2 ? 1 : -1;
      const x = p.x - tz / l * 0.78 * lado, z = p.z + tx / l * 0.78 * lado;
      if (perto(x, z) < 1.35 || raioN(x, z) > 0.84) continue;
      enfeites.push(['Rock_Small_Round_01', x, z, r() * 6.3, 0.45 + r() * 0.2]);
    }
    enfeites.forEach(([n, x, z, rot, f]) => clonar(n, x, z, rot, f).then(m => { if (/Palm|Banana|Tree|Bush|Fern|Flower/.test(n)) vento(m, /Palm/.test(n) ? 0.03 : /Banana|Fern|Flower/.test(n) ? 0.05 : 0.022); ilha.add(m); }).catch(() => {}));
  }
  // obstáculos (círculos no chão) para a jiboia contornar em vez de atravessar
  const RAIO_SOLIDO = [[/Palm_Tall/, 0.32], [/Broadleaf/, 0.5], [/Banana/, 0.3], [/Bush_Round/, 0.45], [/Boulder/, 0.75], [/Rock_Mossy/, 0.5], [/Fallen_Log|Driftwood/, 0.35]];
  const solidos = [];
  enfeites.forEach(([n, x, z, , f]) => { const q = RAIO_SOLIDO.find(([re]) => re.test(n)); if (q) solidos.push([x, z, q[1] * f]); });
  vagas.forEach(lista => lista.forEach(([x, z, , f]) => solidos.push([x, z, 0.42 * f])));
  estacoes.forEach(s => { s.g.updateMatrixWorld(); const v = new THREE.Vector3(); s.placa.getWorldPosition(v); solidos.push([v.x, v.z, 0.15]); });
  const solidosCamp = new Map();
  const RJ = 0.32;
  function empurrar(x, z) {
    for (let it = 0; it < 2; it++) for (const lista of [solidos, solidosCamp.values()]) for (const [a, b, r] of lista) {
      const dx = x - a, dz = z - b, m = r + RJ, d2 = dx * dx + dz * dz;
      if (d2 < m * m) { const d = Math.sqrt(d2) || 1e-3; x = a + dx / d * m; z = b + dz / d * m; }
    }
    return [x, z];
  }
  // floresta completa desde o início (as árvores já compõem a ilha a ser explorada)
  const grupoMata = new THREE.Group(); ilha.add(grupoMata);
  vagas.forEach((lista, k) => lista.forEach(([x, z, rot, f]) => {
    clonar(ESPECIES[k], x, z, rot, f).then(o => { if (vivo) { vento(o, 0.018); grupoMata.add(o); } }).catch(() => {});
  }));

  // acampamentos progressivos, lampiões, névoa de exploração e segredos de campo
  const grupoExp = new THREE.Group(); ilha.add(grupoExp);
  const grupoNevoa = new THREE.Group(); ilha.add(grupoNevoa);
  const grupoSeg = new THREE.Group(); ilha.add(grupoSeg);
  const crescendo = [], chamas = [], segMeshes = [], clicaveisSeg = [];

  const gMastro = reg(new THREE.CylinderGeometry(0.03, 0.035, 1.35, 6));
  const gBandeira = reg(new THREE.BoxGeometry(0.5, 0.28, 0.03));
  const gChama = reg(new THREE.ConeGeometry(0.13, 0.36, 6));
  const gSegHit = reg(new THREE.SphereGeometry(0.5, 10, 8));
  const gSegAnel = reg(new THREE.RingGeometry(0.32, 0.48, 24));

  const mChama = reg(new THREE.MeshToonMaterial({ color: 0xff9b26, emissive: 0xff6218, emissiveIntensity: 1.2, gradientMap: GRAD }));
  const mBand = reg(new THREE.MeshToonMaterial({ color: 0xd97d24, gradientMap: GRAD }));
  const mBandOuro = reg(new THREE.MeshToonMaterial({ color: 0xf2b33d, emissive: 0xd97d24, emissiveIntensity: 0.25, gradientMap: GRAD }));
  const mHit = reg(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  // brilhos (sprites aditivos): luz dos lampiões, da fogueira e das notas de campo
  const mBrilho = reg(new THREE.SpriteMaterial({ map: reg(halo('#ffa640')), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.3 }));
  const mBrilhoSeg = reg(new THREE.SpriteMaterial({ map: reg(halo('#ffd56a')), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.7 }));
  const txNevoa = reg(nevoaTextura());
  // caderneta de explorador 3D (capa de couro, páginas, elástico, emblema dourado e fita marcadora)
  const gCapa = reg(new THREE.BoxGeometry(0.46, 0.08, 0.6)), gPag = reg(new THREE.BoxGeometry(0.43, 0.062, 0.56)), gElas = reg(new THREE.BoxGeometry(0.035, 0.09, 0.612));
  const gEmb = reg(new THREE.CylinderGeometry(0.075, 0.075, 0.014, 18)), gFita = reg(new THREE.BoxGeometry(0.035, 0.006, 0.2));
  const mCapa = reg(new THREE.MeshToonMaterial({ color: 0x8a5230, gradientMap: GRAD })), mPag = reg(new THREE.MeshToonMaterial({ color: 0xf6ead0, gradientMap: GRAD }));
  const mElas = reg(new THREE.MeshToonMaterial({ color: 0x3b2516, gradientMap: GRAD })), mEmb = reg(new THREE.MeshToonMaterial({ color: 0xf0c04a, gradientMap: GRAD, emissive: 0x6a4a08 })), mFita = reg(new THREE.MeshToonMaterial({ color: 0xc8402e, gradientMap: GRAD }));
  function caderneta() {
    const g = new THREE.Group(), cap = new THREE.Mesh(gCapa, mCapa), pag = new THREE.Mesh(gPag, mPag), el = new THREE.Mesh(gElas, mElas), em = new THREE.Mesh(gEmb, mEmb), fi = new THREE.Mesh(gFita, mFita);
    pag.position.x = 0.025; el.position.x = 0.14; em.position.set(-0.04, 0.045, -0.05); fi.position.set(-0.08, -0.03, 0.37); fi.rotation.x = 0.5;
    [cap, pag, el, fi].forEach(m => { m.castShadow = true; }); g.add(cap, pag, el, em, fi); g.rotation.x = -0.55; return g;
  }
  semContorno(mChama, mHit);

  // peça de modelo GLB num grupo já posicionado (o grupo pode crescer com mola antes de o modelo chegar)
  const peca = (nome, x, z, rot = 0, fator = 1, y) => {
    const g = new THREE.Group(); g.position.set(x, y ?? alt(x, z), z); g.rotation.y = rot;
    clonar(nome, x, z, 0, fator, y).then(m => { if (!vivo) return; m.position.x = 0; m.position.z = 0; m.position.y -= g.position.y; g.add(m); }).catch(() => {});
    return g;
  };
  const brilho = (mat, y, s) => { const b = new THREE.Sprite(mat); b.position.y = y; b.scale.setScalar(s); b.renderOrder = 5; return b; };

  function criarLampiao(x, z, rot) {
    const g = peca('Lantern', x, z, rot);
    g.add(brilho(mBrilho, 0.36, 0.7)); return g;
  }
  function criarBarraca(x, z, rot, k) { solidosCamp.set('t' + k, [x, z, 0.75]); return peca(k % 2 ? 'Tent_Ridge' : 'Tent_Dome', x, z, rot); }
  function criarFogueira(x, z) {
    const g = peca('Campfire', x, z, 0);
    const ch = new THREE.Mesh(gChama, mChama); ch.position.y = 0.2; g.add(ch); chamas.push(ch);
    g.add(brilho(mBrilho, 0.35, 1.5)); return g;
  }
  function criarBandeira(x, z, rot, ouro) {
    const g = new THREE.Group();
    const m = new THREE.Mesh(gMastro, madeira); m.position.y = 0.68; m.castShadow = true; g.add(m);
    const b = new THREE.Mesh(gBandeira, ouro ? mBandOuro : mBand); b.position.set(0.25, 1.18, 0); b.castShadow = true; g.add(b);
    g.position.set(x, alt(x, z) - 0.02, z); g.rotation.y = rot; return g;
  }

  // 8 pontos de descoberta (notas de campo escondidas na ilha)
  const SEGREDOS_POS = [
    ['pier', PIER.dx * (PIER.fim - 0.45), PIER.dz * (PIER.fim - 0.45)],
    ...[['lago', -1.2, -6.1], ['praia_so', -8.3, 4.2], ['praia_l', 8.5, 4.0], ['centro', 0.0, 2.7], ['bosque', -8.3, -0.3], ['mirante', 7.6, -4.4], ['sul', 0.8, 8.7]]
      .map(([id, x, z]) => [id, x * K, z * K])
  ];
  const nevoaMats = [], tufos = [];
  function desenharSegredos() {
    grupoSeg.clear(); segMeshes.length = 0; clicaveisSeg.length = 0;
    const achados = (D && D.notas) || {};
    SEGREDOS_POS.forEach(([id, x, z], idx) => {
      const feito = !!achados[id];
      const y = chaoJ(x, z);
      const g = new THREE.Group(); g.position.set(x, y, z);
      const hit = new THREE.Mesh(gSegHit, mHit); hit.position.y = 0.5; hit.userData.segId = id; g.add(hit); clicaveisSeg.push(hit);
      // caderneta de campo flutuando e girando devagar enquanto não foi achada; achada, some e fica só o aro verde
      const ic = new THREE.Group(), cad = caderneta(); ic.add(cad); ic.position.y = 0.8; ic.scale.setScalar(cheia ? 1.4 : 1.6); ic.visible = !feito; g.add(ic);
      const anel = new THREE.Mesh(gSegAnel, reg(new THREE.MeshBasicMaterial({ color: feito ? 0x6fdb98 : 0xffe07d, transparent: true, opacity: feito ? 0.25 : 0.65, depthWrite: false })));
      semContorno(anel.material); anel.rotation.x = -Math.PI / 2; anel.position.y = 0.05; g.add(anel);
      grupoSeg.add(g);
      segMeshes.push({ id, x, z, ic, anel, feito, fase: idx * 1.1 });
    });
  }

  // nuvens
  const nuvens = [], mNuvem = reg(new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: GRAD, transparent: true, opacity: 0.95 }));
  { const r = rng(77), qtd = cheia ? 9 : 4; for (let i = 0; i < qtd; i++) {
    const g = new THREE.Group(); for (let j = 0; j < 4 + (i % 3); j++) { const s = new THREE.Mesh(reg(new THREE.IcosahedronGeometry(0.5 + r() * 0.5, 1)), mNuvem); s.position.set(j * 0.7 - 1.2, r() * 0.3, (r() - 0.5) * 0.8); s.scale.y = 0.7; s.castShadow = true; g.add(s); }
    if (cheia) { g.scale.setScalar(1.1 + r() * 0.5); const a = r() * 6.283, d = 28 + r() * 26; g.position.set(Math.cos(a) * d, 17 + r() * 4, Math.sin(a) * d); }
    else g.position.set(-30 + i * (60 / qtd), 11 + r() * 2, [-15, 14, -13, 15][i] + r() * 2); g.userData.v = 0.35 + r() * 0.35; cena.add(g); nuvens.push(g);
  } }

  // píer
  { const g = new THREE.Group(), tab = reg(new THREE.MeshToonMaterial({ color: 0xa8743f, gradientMap: GRAD })), L = PIER.fim - PIER.ini;
    const gTabua = reg(new THREE.BoxGeometry(0.28, 0.09, PIER.larg * 2)), gPilar = reg(new THREE.CylinderGeometry(0.09, 0.1, 2.6, 8)), gCorda = reg(new THREE.TorusGeometry(0.16, 0.035, 6, 14));
    for (let u = 0; u < L; u += 0.34) { const b = new THREE.Mesh(gTabua, tab); b.position.set(PIER.ini + u, PIER.y, 0); b.rotation.y = (hash(u, 3) - 0.5) * 0.06; b.castShadow = b.receiveShadow = true; g.add(b); }
    for (let u = 0.9; u <= L; u += 1.6) for (const v of [-1, 1]) { const p = new THREE.Mesh(gPilar, madeira); p.position.set(PIER.ini + u, PIER.y - 1.2, v * (PIER.larg - 0.05)); p.castShadow = true; g.add(p); }
    const corda = new THREE.Mesh(gCorda, madeira); corda.position.set(PIER.fim - 0.2, PIER.y + 0.08, PIER.larg - 0.12); corda.rotation.x = Math.PI / 2; g.add(corda);
    g.rotation.y = -PIER.a; ilha.add(g); }

  // vagalumes: poucos, âmbar-limão, cada um pisca no seu tempo, voando baixo perto da mata
  const NV = cheia ? 22 : 14, gV = reg(new THREE.BufferGeometry()), pV = new Float32Array(NV * 3), faseV = new Float32Array(NV), semente = [];
  { const r = rng(9001), arv = vagas.flat(); for (let i = 0; i < NV; i++) { const [ax, az] = arv[Math.floor(r() * arv.length)] || [0, 0], a = r() * 6.283, d = 0.8 + r() * 1.4; semente.push([ax + Math.cos(a) * d, az + Math.sin(a) * d, r() * 6.3, 0.35 + r() * 1.1]); faseV[i] = r() * 6.283; } }
  gV.setAttribute('position', new THREE.BufferAttribute(pV, 3)); gV.setAttribute('fase', new THREE.BufferAttribute(faseV, 1));
  const uV = { uTempo: { value: 0 }, uOp: { value: 0 }, uTam: { value: (cheia ? 22 : 14) * Math.min(devicePixelRatio || 1, 2) } };
  const mV = reg(new THREE.ShaderMaterial({ uniforms: uV, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute float fase; uniform float uTempo; uniform float uTam; varying float vA; void main(){ vA = pow(max(0.0, sin(uTempo * 0.9 + fase)), 4.0); vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uTam * (0.55 + 0.45 * vA); }',
    fragmentShader: 'uniform float uOp; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float n = smoothstep(0.28, 0.0, d); float h = smoothstep(1.0, 0.0, d) * 0.35; vec3 cor = mix(vec3(0.95, 0.78, 0.30), vec3(0.93, 1.0, 0.62), n); gl_FragColor = vec4(cor * (n + h), (n + h) * vA * uOp); }' }));
  const vagalumes = new THREE.Points(gV, mV); vagalumes.frustumCulled = false; ilha.add(vagalumes);
  const NC = cheia ? 1400 : 500, gChuva = reg(new THREE.BufferGeometry()), pC = new Float32Array(NC * 6), dC = [];
  { const r = rng(77); for (let i = 0; i < NC; i++) dC.push([r() - 0.5, r(), r() - 0.5, 0.8 + r() * 0.5]); }
  gChuva.setAttribute('position', new THREE.BufferAttribute(pC, 3));
  const mChuva = reg(new THREE.LineBasicMaterial({ color: 0xd6e4f2, transparent: true, opacity: 0, depthWrite: false }));
  const riscos = new THREE.LineSegments(gChuva, mChuva); riscos.frustumCulled = false; riscos.visible = false; cena.add(riscos); semContorno(mChuva);
  let tChuva = 0;
  function animarChuva(dt) {
    riscos.visible = chuvaQ > 0.02; if (!riscos.visible) return;
    mChuva.opacity = 0.42 * chuvaQ * (1 - 0.35 * L.noite); tChuva += dt;
    const cx = cheia ? C.alvo.x : 0, cz = cheia ? C.alvo.z : 0, LX = cheia ? 30 : 44, ALT = cheia ? 16 : 22, Q = cheia ? 0.55 : 0.8;
    for (let i = 0; i < NC; i++) {
      const [x, y0, z, v] = dC[i], y = ALT - ((y0 * ALT + tChuva * 14 * v) % ALT) - 1, px = cx + x * LX + y * 0.06, pz = cz + z * LX;
      pC[i * 6] = px; pC[i * 6 + 1] = y; pC[i * 6 + 2] = pz; pC[i * 6 + 3] = px - Q * 0.06; pC[i * 6 + 4] = y - Q; pC[i * 6 + 5] = pz;
    }
    gChuva.attributes.position.needsUpdate = true;
  }
  const nomeClima = () => chuvaAlvo ? (L.noite > 0.6 ? 'Noite de chuva' : 'Dia de chuva') : L.nome;
  let estrelas = null;
  if (cheia) { const r = rng(31), p = []; for (let i = 0; i < 600; i++) { const a = r() * 6.283, e = 0.12 + r() * 1.3, R = 180; p.push(Math.cos(a) * Math.cos(e) * R, Math.sin(e) * R, Math.sin(a) * Math.cos(e) * R); }
    const g = reg(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    estrelas = new THREE.Points(g, reg(new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, color: 0xffffff, transparent: true, opacity: 0, fog: false, depthWrite: false }))); cena.add(estrelas); }
  const lanterna = new THREE.PointLight(0xffb04a, 0, 7, 1.6); ilha.add(lanterna);

  let farolLuz = null;

  const tl = new THREE.TextureLoader();

  // a jiboia
  const txCobra = reg(tl.load('img/cobra.webp?v=7')); txCobra.colorSpace = THREE.SRGBColorSpace; txCobra.repeat.set(1 / 6, 1 / 6); txCobra.anisotropy = 4; txCobra.generateMipmaps = false; txCobra.minFilter = THREE.LinearFilter;
  const cobra = new THREE.Sprite(reg(new THREE.SpriteMaterial({ map: txCobra, transparent: true, alphaTest: 0.08, depthWrite: false })));
  cobra.center.set(0.5, 0.03); cobra.renderOrder = 20; const ALT_COBRA = cheia ? 1.75 : 1.6, PROP = 208 / 144; cobra.scale.set(ALT_COBRA * PROP, ALT_COBRA, 1); ilha.add(cobra);
  // silhueta: desenha só onde algo está na frente (depthFunc GREATER), para nunca perder a jiboia de vista atrás das árvores
  const fantasma = new THREE.Sprite(reg(new THREE.SpriteMaterial({ map: txCobra, transparent: true, alphaTest: 0.08, depthWrite: false, depthFunc: THREE.GreaterDepth, color: 0xffe2a0, opacity: 0.5 })));
  fantasma.center.copy(cobra.center); fantasma.renderOrder = 21; cobra.add(fantasma); fantasma.scale.set(1, 1, 1);
  // jiboia 3D (modelo feito por código em jiboia3d.js); experimental, só com ?jiboia3d na URL
  const usaSprite = !/[?&]jiboia3d/.test(location.search); // o 3D fica só como experimento
  let j3 = null;
  if (!usaSprite) import('./jiboia3d.js').then(({ criarJiboia }) => {
    if (!vivo) return;
    j3 = criarJiboia(THREE, { gradiente: GRAD }); j3.grupo.scale.setScalar(cheia ? 1.75 : 1.6); ilha.add(j3.grupo); cobra.visible = false;
  }).catch(() => {});
  // borboletas de papel (adesivo do Diário cortado ao meio, uma asa de cada lado) voando em volta das flores durante o dia
  const borboletas = [];
  tl.load('img/colagem/borboleta.webp', tx => {
    if (!vivo) return; tx.colorSpace = THREE.SRGBColorSpace;
    const tE = reg(tx.clone()), tD = reg(tx.clone()); tE.repeat.set(0.5, 1); tD.repeat.set(0.5, 1); tD.offset.set(0.5, 0); tE.needsUpdate = tD.needsUpdate = true; reg(tx);
    const mE = reg(new THREE.MeshBasicMaterial({ map: tE, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide })), mD = reg(new THREE.MeshBasicMaterial({ map: tD, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide }));
    semContorno(mE, mD);
    const gE = reg(new THREE.PlaneGeometry(0.19, 0.28)); gE.rotateX(-Math.PI / 2); gE.translate(-0.095, 0, 0);
    const gD = reg(new THREE.PlaneGeometry(0.19, 0.28)); gD.rotateX(-Math.PI / 2); gD.translate(0.095, 0, 0);
    const flores = enfeites.filter(e => /Flower|Banana/.test(e[0])), r = rng(555), qtd = Math.min(cheia ? 7 : 4, flores.length);
    for (let i = 0; i < qtd; i++) {
      const [, fx, fz] = flores[Math.floor(i * flores.length / qtd)], g = new THREE.Group();
      const asaE = new THREE.Mesh(gE, mE), asaD = new THREE.Mesh(gD, mD); g.add(asaE, asaD); g.scale.setScalar(cheia ? 1.1 : 1.4);
      ilha.add(g); borboletas.push({ g, asaE, asaD, fx, fz, f: r() * 6.3, raio: 0.8 + r() * 0.9 });
    }
  });
  function animarBorboletas(t) {
    const dia = L.noite < 0.5 && chuvaQ < 0.3;
    for (const b of borboletas) {
      b.g.visible = dia; if (!dia) continue;
      const a = t * 0.45 + b.f, x = b.fx + Math.sin(a) * b.raio, z = b.fz + Math.sin(a * 0.73 + b.f) * b.raio * 0.8;
      const vx = Math.cos(a) * b.raio, vz = Math.cos(a * 0.73 + b.f) * b.raio * 0.58;
      b.g.position.set(x, alt(x, z) + 0.75 + 0.3 * Math.sin(t * 1.3 + b.f), z); b.g.rotation.y = Math.atan2(-vx, -vz);
      const bate = 0.15 + 1.05 * Math.abs(Math.sin(t * 13 + b.f)); b.asaE.rotation.z = bate; b.asaD.rotation.z = -bate;
    }
  }
  // partículas: poeira dos passos (só na tela cheia) e faíscas douradas ao achar uma nota
  const efeitos = [], txPo = reg(halo('#e8d2a2')), txFa = reg(halo('#ffd25a'));
  function particula(tx, aditivo, x, y, z, vx, vy, vz, dur, s0, s1, op, grav) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, blending: aditivo ? THREE.AdditiveBlending : THREE.NormalBlending, opacity: op }));
    sp.position.set(x, y, z); sp.scale.setScalar(s0); sp.renderOrder = 7; ilha.add(sp);
    efeitos.push({ sp, v: [vx, vy, vz], t: 0, dur, s0, s1, op, grav: grav || 0 });
  }
  function faiscas(x, y, z) {
    const r = rng(Math.floor(performance.now()));
    for (let i = 0; i < 22; i++) { const a = r() * 6.283, v = 0.8 + r() * 1.6; particula(txFa, true, x, y + 0.5, z, Math.cos(a) * v, 2 + r() * 2.2, Math.sin(a) * v, 0.9 + r() * 0.6, 0.35, 0.05, 1, 4.2); }
  }
  let ultimaPoeira = 0, ultimoPo = 0;
  function animarEfeitos(dt, t) {
    if (cheia && J.anda && t - ultimaPoeira > 0.17) { ultimaPoeira = t; particula(txPo, false, J.x + (Math.random() - 0.5) * 0.3, chaoJ(J.x, J.z) + 0.08, J.z + (Math.random() - 0.5) * 0.3, 0, 0.35, 0, 0.6, 0.25, 0.75, 0.5); }
    if (cheia && t - ultimoPo > 0.5) { ultimoPo = t; segMeshes.forEach(sg => { if (!sg.feito && Math.hypot(sg.x - J.x, sg.z - J.z) < 14) particula(txFa, true, sg.x + (Math.random() - 0.5) * 0.7, chaoJ(sg.x, sg.z) + 0.35, sg.z + (Math.random() - 0.5) * 0.7, 0, 0.45, 0, 1.6, 0.16, 0.04, 0.8); }); }
    for (let i = efeitos.length - 1; i >= 0; i--) {
      const e = efeitos[i]; e.t += dt; const q = e.t / e.dur;
      if (q >= 1) { ilha.remove(e.sp); e.sp.material.dispose(); efeitos.splice(i, 1); continue; }
      e.v[1] -= e.grav * dt; e.sp.position.x += e.v[0] * dt; e.sp.position.y += e.v[1] * dt; e.sp.position.z += e.v[2] * dt;
      e.sp.scale.setScalar(mix(e.s0, e.s1, q)); e.sp.material.opacity = e.op * (1 - q * q);
    }
    estacoes.forEach(s => { if (s.pulo == null) return; const q = t - s.pulo; if (q > 1.2) { s.placa.scale.set(1, 1, 1); s.pulo = null; return; } const e = 1 + 0.16 * Math.exp(-4 * q) * Math.sin(q * 16); s.placa.scale.set(2 - e, e, 1); });
  }
  const sombra = new THREE.Mesh(reg(new THREE.CircleGeometry(0.5, 20)), reg(new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false })));
  sombra.rotation.x = -Math.PI / 2; sombra.scale.set(1.2, 0.6, 1); ilha.add(sombra);
  const aro = new THREE.Mesh(reg(new THREE.RingGeometry(0.52, 0.66, 32)), reg(new THREE.MeshBasicMaterial({ color: 0xffc94d, transparent: true, opacity: 0.75, depthWrite: false })));
  aro.rotation.x = -Math.PI / 2; aro.scale.set(1.25, 0.8, 1); aro.visible = cheia; ilha.add(aro);
  const marca = new THREE.Mesh(reg(new THREE.RingGeometry(0.18, 0.3, 24)), reg(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })));
  marca.rotation.x = -Math.PI / 2; ilha.add(marca); semContorno(sombra.material, aro.material, marca.material);
  const quadro = (lin, col) => { txCobra.offset.set(col / 6, 1 - (lin + 1) / 6); };
  const J = { x: 0, z: 0, alvo: null, olhar: 2, anda: false, t: 0, efeito: null, rot: -Math.PI * 0.75, alvoRot: -Math.PI * 0.75 };
  const posInicial = () => { const k = Math.min(cheia && dados.sel != null ? dados.sel : dados.atual, ESTACOES.length - 1), [x, z] = ESTACOES[k]; J.x = x + 0.7; J.z = z + 0.7; };
  posInicial();

  // rótulos HTML: mundo atual, selecionado, sob o ponteiro e o mais próximo da jiboia
  let D = dados, sel = dados.sel, sobre = -1, junto = -1;
  const v3 = new THREE.Vector3();
  const projetar = (x, y, z) => { v3.set(x, y, z); ilha.localToWorld(v3); v3.project(cam); return [(v3.x + 1) / 2 * el.clientWidth, (1 - v3.y) / 2 * el.clientHeight, v3.z]; };
  function rotulos() {
    camadas.textContent = '';
    [...new Set([D.atual, sel, sobre, junto])].filter(k => k >= 0 && k < D.mundos.length).forEach(k => {
      const m = D.mundos[k], b = document.createElement('div');
      b.className = 'm3-rot' + (k === D.atual ? ' atual' : '') + (m.feito ? ' feito' : ''); b.dataset.k = k;
      const n = document.createElement('b'); n.textContent = `Mundo ${k + 1}${m.feito ? ' · concluído' : k === D.atual ? ' · você está aqui' : ''}`;
      const t = document.createElement('span'); t.textContent = m.nome; b.append(n, t); camadas.appendChild(b);
    });
  }
  // na miniatura do topo, os rótulos não podem cobrir o texto do hero: se a estação está atrás do texto, o rótulo some
  const evitarEls = cheia ? [] : [...(el.parentElement ? el.parentElement.querySelectorAll('.ih-txt > *, .ih-leg') : [])];
  function posicionar() {
    const W = el.clientWidth, caixas = [], base = evitarEls.length ? el.getBoundingClientRect() : null;
    const evitar = evitarEls.map(x => x.getBoundingClientRect()).filter(r => r.width && r.height).map(r => [r.left - base.left, r.top - base.top, r.right - base.left, r.bottom - base.top]);
    camadas.querySelectorAll('.m3-rot').forEach(b => {
      const k = +b.dataset.k, [x, z] = ESTACOES[k], w = b.offsetWidth, h = b.offsetHeight; let [px, py, pz] = projetar(x - 0.75, estacoes[k].g.position.y + 2.05, z - 0.75);
      if (pz > 1) { b.style.visibility = 'hidden'; return; } b.style.visibility = '';
      px = Math.min(Math.max(px, w / 2 + 8), W - w / 2 - 8); py -= 6;
      for (const c of caixas) if (Math.abs(c[0] - px) < (c[2] + w) / 2 && Math.abs(c[1] - py) < h) py = c[1] - h - 6;
      if (px + w / 2 > W - 4 || evitar.some(([x1, y1, x2, y2]) => px + w / 2 > x1 && px - w / 2 < x2 && py > y1 && py - h < y2)) { b.style.visibility = 'hidden'; return; }
      caixas.push([px, py, w]); b.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-100%)`;
    });
  }
  function estacoesCor() {
    estacoes.forEach((s, k) => {
      const m = D.mundos[k]; if (!m) { s.g.visible = false; return; }
      const feitas = m.licoes.filter(Boolean).length;
      const e = m.feito ? 'feito' : k === D.atual ? 'atual' : feitas > 0 || k < D.atual ? 'bloq' : 'desc';
      if (s.est !== e) { s.est = e; const mt = s.tab.material[4]; if (mt.map) mt.map.dispose(); mt.map = placaTextura(String(k + 1).padStart(2, '0'), e); mt.emissiveMap = mt.map; mt.needsUpdate = true; }
      s.anel.material.opacity = k === D.atual ? 0.9 : k === sel ? 0.5 : k === junto ? 0.35 : 0;
    });
    const a = ESTACOES[Math.min(D.atual, ESTACOES.length - 1)]; lanterna.position.set(a[0] - 0.4, alt(a[0], a[1]) + 1.6, a[1] - 0.4);
  }
  // acha um lugar em volta da estação (fora da trilha, da placa, do lago e da praia), girando a partir do ângulo pedido
  function lugar(sx, sz, a0, d, folga) {
    for (let i = 0; i < 16; i++) {
      const a = a0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.39, x = sx + Math.cos(a) * d, z = sz + Math.sin(a) * d;
      if (raioN(x, z) < 0.86 && !noLago(x, z, 1.3) && !pertoTrilha(x, z, folga) && Math.hypot(x - (sx - 0.75), z - (sz - 0.75)) > 0.7
        && Math.hypot(x - (sx + 0.85), z - (sz - 0.75)) > 0.5) return [x, z, a];
    }
    return null;
  }
  // fauna: aparece conforme os mundos são concluídos (pato no lago, canoa no píer, raposa, cervo)
  const grupoFauna = new THREE.Group(); ilha.add(grupoFauna);
  const bichos = [];
  function povoar() {
    grupoFauna.clear(); bichos.length = 0;
    const n = D.mundos.filter(m => m.feito).length, yLago = TOPO - 0.16;
    const nadador = (fase, raio) => { const o = peca('Duck', LAGO[0], LAGO[1], 0, 1, yLago); grupoFauna.add(o); bichos.push({ o, tipo: 'nada', fase, raio }); };
    const andarilho = (nome, casa, raio, vel, semente) => {
      const r = rng(semente), [cx, cz] = casa; let x = cx, z = cz;
      for (let i = 0; i < 40; i++) { const a = r() * 6.283, d = r() * raio; x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; if (andavel(x, z) && perto(x, z) > 1.3) break; }
      const o = peca(nome, x, z, r() * 6.3); grupoFauna.add(o); bichos.push({ o, tipo: 'anda', casa, raio, vel, r, alvo: null, pausa: 1 + r() * 3 });
    };
    if (n >= 1) nadador(0, 0.55);
    if (n >= 2) { const u = PIER.ini + 1.6, v = PIER.larg + 0.55; grupoFauna.add(peca('Canoe', PIER.dx * u - PIER.dz * v, PIER.dz * u + PIER.dx * v, Math.atan2(PIER.dx, PIER.dz), 1, -0.12)); }
    if (n >= 3) andarilho('Fox', [ESTACOES[2][0] - 1.5, ESTACOES[2][1] - 1.8], 2.4, 0.9, 71);
    if (n >= 5) andarilho('Deer', [(ESTACOES[4][0] + ESTACOES[5][0]) / 2, (ESTACOES[4][1] + ESTACOES[5][1]) / 2 + 1.2], 2.8, 0.55, 83);
    if (n >= 7) nadador(3.1, 0.35);
    if (n >= 9) andarilho('Deer', [ESTACOES[8][0] + 1.5, ESTACOES[8][1] + 1.5], 2.4, 0.5, 97);
  }
  function animarFauna(dt, t) {
    for (const b of bichos) {
      const o = b.o;
      if (b.tipo === 'nada') {
        const a = t * 0.22 + b.fase, rx = LAGO[2] * b.raio, rz = LAGO[3] * b.raio;
        o.position.x = LAGO[0] + Math.cos(a) * rx; o.position.z = LAGO[1] + Math.sin(a) * rz;
        o.rotation.y = Math.atan2(-Math.sin(a) * rx, Math.cos(a) * rz) + FRENTE; o.rotation.z = Math.sin(t * 2.4 + b.fase) * 0.05;
        continue;
      }
      if (b.pausa > 0) { b.pausa -= dt; continue; }
      if (!b.alvo) {
        for (let i = 0; i < 12; i++) { const a = b.r() * 6.283, d = b.r() * b.raio, x = b.casa[0] + Math.cos(a) * d, z = b.casa[1] + Math.sin(a) * d; if (andavel(x, z) && perto(x, z) > 1.3) { b.alvo = [x, z]; break; } }
        if (!b.alvo) { b.pausa = 2; continue; }
      }
      const dx = b.alvo[0] - o.position.x, dz = b.alvo[1] - o.position.z, d = Math.hypot(dx, dz);
      if (d < 0.08) { b.alvo = null; b.pausa = 2 + b.r() * 4; continue; }
      const v = Math.min(d, b.vel * dt); o.position.x += dx / d * v; o.position.z += dz / d * v; o.position.y = alt(o.position.x, o.position.z);
      let rr = Math.atan2(dx, dz) + FRENTE - o.rotation.y; rr = Math.atan2(Math.sin(rr), Math.cos(rr)); o.rotation.y += rr * Math.min(1, dt * 5);
    }
  }
  function plantar() {
    let vistos = {}; try { vistos = JSON.parse(localStorage.getItem(VISTO) || '{}'); } catch (e) { /* ok */ }
    const novos = [];
    grupoExp.clear(); grupoNevoa.clear(); chamas.length = 0; nevoaMats.length = 0; tufos.length = 0;
    D.mundos.forEach((m, k) => {
      const [sx, sz] = ESTACOES[k], total = m.licoes.length, feitas = m.licoes.filter(Boolean).length;
      // névoa de exploração: tufos macios (sprites) sobre os mundos ainda não concluídos; recua conforme avança
      if (!m.feito && k > 0) {
        const falta = 1 - feitas / Math.max(1, total);
        const opN = (k === D.atual ? 0.26 : 0.46) * falta;
        if (opN > 0.08) {
          const matN = reg(new THREE.SpriteMaterial({ map: txNevoa, transparent: true, opacity: opN, depthWrite: false, fog: false })); matN.userData.base = opN;
          nevoaMats.push(matN);
          const rN = rng(300 + k * 97), qtd = k === D.atual ? 3 : 5;
          for (let j = 0; j < qtd; j++) {
            const ang = j * (6.283 / qtd) + rN() * 0.7, d = 0.4 + rN() * 1.7, s = (1.6 + rN() * 1.0) * (0.7 + 0.3 * falta);
            const x = sx + Math.cos(ang) * d, z = sz + Math.sin(ang) * d, tufo = new THREE.Sprite(matN);
            tufo.position.set(x, alt(sx, sz) + 0.55 + rN() * 0.9, z); tufo.scale.set(s * 1.45, s, 1); tufo.renderOrder = 4;
            tufo.userData = { x, f: rN() * 6.3 }; grupoNevoa.add(tufo); tufos.push(tufo);
          }
        }
      }
      const marcar = (o, chave) => { o.userData.esc = 1; if (!vistos[chave]) { novos.push(o); o.scale.setScalar(0.001); vistos[chave] = 1; } grupoExp.add(o); };
      // lampiões de trilha: um por lição concluída, em arco em volta da estação
      m.licoes.forEach((feita, i) => {
        if (!feita) return;
        const p = lugar(sx, sz, 0.4 + k * 0.7 + (i / Math.max(1, total - 1)) * 2.6, 1.5 + (i % 2) * 0.22, 0.75);
        if (p) marcar(criarLampiao(p[0], p[1], p[2]), k + ':' + i);
      });
      // bandeirinha ao começar o mundo (dourada ao concluir); barraca na metade; fogueira, banco e mochila ao concluir
      if (feitas >= 1) marcar(criarBandeira(sx + 0.85, sz - 0.75, k * 0.9, m.feito), 'b:' + k);
      if (feitas >= Math.max(2, Math.ceil(total / 2))) {
        const p = lugar(sx, sz, 3.3 + k * 0.8, 2.05, 1.0);
        if (p) marcar(criarBarraca(p[0], p[1], p[2] + Math.PI / 2, k), 't:' + k);
      }
      if (m.feito) {
        const p = lugar(sx, sz, 1.6 + k * 0.8, 1.75, 0.85);
        if (p) {
          const [fx, fz, a] = p;
          marcar(criarFogueira(fx, fz), 'f:' + k);
          const bx = fx + Math.cos(a + 1.6) * 0.75, bz = fz + Math.sin(a + 1.6) * 0.75;
          if (!pertoTrilha(bx, bz, 0.7) && raioN(bx, bz) < 0.88) marcar(peca('Log_Bench', bx, bz, -a - 1.6 + Math.PI / 2), 'n:' + k);
          const mx2 = fx + Math.cos(a - 1.4) * 0.7, mz2 = fz + Math.sin(a - 1.4) * 0.7;
          if (!pertoTrilha(mx2, mz2, 0.65) && raioN(mx2, mz2) < 0.88) marcar(peca(k % 2 ? 'Backpack' : 'Firewood_Stack', mx2, mz2, a), 'm:' + k);
        }
      }
    });
    desenharSegredos(); povoar();
    try { localStorage.setItem(VISTO, JSON.stringify(vistos)); } catch (e) { /* ok */ }
    const t0 = performance.now() + (cheia ? 1400 : 1000); novos.forEach((o, n) => crescendo.push({ o, t0: t0 + n * 140 }));
    if (novos.length && D.aoNascer) D.aoNascer(novos.length);
  }

  // luz por horário
  let L = luzDaHora(horaAgora()), ultimaLuz = 0;
  const hero = el.closest('.ilha-hero, .ilha-tela');
  const cR = new THREE.Color(), cF = new THREE.Color();
  const cCobraDia = new THREE.Color(0xffffff), cCobraNoite = new THREE.Color(0x88a0c2), cCobraLuz = new THREE.Color(0xffe0b2);
  function corCobra() {
    cobra.material.color.copy(cCobraDia).lerp(cCobraNoite, L.noite * 0.82);
    if (L.noite > 0.05) {
      const d = Math.hypot(J.x - lanterna.position.x, J.z - lanterna.position.z);
      const q = Math.max(0, 1 - d / 5.2) * L.noite;
      if (q > 0) cobra.material.color.lerp(cCobraLuz, q * 0.72);
    }
  }
  function aplicarLuz() {
    L = luzDaHora(horaAgora()); const h = horaAgora();
    hemi.color.copy(L.ceu); hemi.groundColor.copy(L.chao); hemi.intensity = L.hemi;
    sol.color.copy(L.sol); sol.intensity = L.solI * (1 - 0.7 * chuvaQ); hemi.intensity *= 1 - 0.15 * chuvaQ; renderer.toneMappingExposure = L.exp * (1 - 0.08 * chuvaQ);
    marU.uChuva.value = chuvaQ; marU.uNoite.value = L.noite; terreno.material.color.setScalar(1 - 0.16 * chuvaQ);
    if (h >= 5.5 && h <= 19.6) { const a = (h - 5.5) / 14.1 * Math.PI; sol.position.set(-Math.cos(a) * 22, 12 + 14 * Math.sin(a), 10); } else sol.position.set(14, 24, -8);
    for (let i = 0; i < profMar.length; i++) {
      const [p, borda] = profMar[i]; cR.copy(L.raso).lerp(cF.copy(L.fundoMar), p);
      corMar[i * 4] = cR.r; corMar[i * 4 + 1] = cR.g; corMar[i * 4 + 2] = cR.b; corMar[i * 4 + 3] = mix(0.5, 1, p) * borda;
    }
    gMar.attributes.color.needsUpdate = true; mar.material.emissive.copy(L.raso).multiplyScalar(0.06 + 0.3 * L.noite);
    lago.material.color.copy(L.lago); lago.material.emissive.copy(L.lago).multiplyScalar(0.25);
    mNuvem.opacity = 0.95 - (cheia ? 0.25 : 0.55) * L.noite; mNuvem.color.setRGB(1, 1, 1).lerp(new THREE.Color(cheia ? 0x5a6890 : 0x2e3a58), L.noite * 0.85).lerp(new THREE.Color(L.noite > 0.5 ? 0x3a4250 : 0x8e98a4), chuvaQ * 0.8);
    estacoes.forEach(s => { s.tab.material[4].emissiveIntensity = 0.38 * L.noite; });
    mChama.emissiveIntensity = 0.9 + 1.3 * L.noite;
    mBrilho.opacity = 0.08 + 0.5 * L.noite; mBrilhoSeg.opacity = 0.5 + 0.25 * L.noite;
    nevoaMats.forEach(mt => { mt.color.setRGB(1, 1, 1).lerp(new THREE.Color(0x8494b8), L.noite * 0.8).lerp(new THREE.Color(0x9aa3ad), chuvaQ * 0.6); mt.opacity = mt.userData.base * (1 - 0.45 * L.noite) * (1 - 0.25 * chuvaQ); });
    if (farolLuz) { farolLuz.emissive = farolLuz.emissive || new THREE.Color(); farolLuz.emissive.set(0xffe29a); farolLuz.emissiveIntensity = 0.4 + 2.5 * L.noite; }
    if (cheia) {
      const hor = L.ceuFundo.clone().lerp(new THREE.Color(0xffffff), 0.22 * (1 - L.noite)), topo = L.ceuFundo.clone().lerp(new THREE.Color(L.noite > 0.5 ? 0x050b1c : 0x2f74c0), 0.55);
      uCeu.hor.value.copy(hor); uCeu.topo.value.copy(topo); uCeu.solDir.value.copy(L.noite > 0.6 ? new THREE.Vector3(-0.5, 0.45, -0.7) : sol.position).normalize();
      uCeu.solCor.value.copy(L.noite > 0.6 ? new THREE.Color(0xcfdcff) : L.sol).multiplyScalar((L.noite > 0.6 ? 0.7 : 1) * (1 - 0.9 * chuvaQ));
      const cinza = new THREE.Color(L.noite > 0.5 ? 0x1b2330 : 0x9ba7b3); hor.lerp(cinza, 0.7 * chuvaQ); topo.lerp(cinza.multiplyScalar(0.75), 0.8 * chuvaQ); uCeu.hor.value.copy(hor); uCeu.topo.value.copy(topo);
      cena.fog.near = 55 - 30 * chuvaQ; cena.fog.far = 150 - 55 * chuvaQ;
      cena.background = hor; cena.fog.color.copy(hor); leito.material.color.copy(L.fundoMar).multiplyScalar(0.7);
      if (bloom) { bloom.strength = 0.14 + 0.32 * L.noite; bloom.threshold = 0.86 - 0.12 * L.noite; bloom.radius = 0.55; }
      if (grade) { grade.uniforms.uSat.value = 1.14 - 0.12 * L.noite - 0.2 * chuvaQ; grade.uniforms.uQuente.value = Math.max(0, 1 - Math.abs(horaAgora() - 18) / 2.5) * 0.8 + 0.25; }
    }
    if (estrelas) estrelas.material.opacity = Math.max(0, (L.noite - 0.3) / 0.7) * 0.9;
    if (hero) { hero.style.setProperty('--mar1', L.fundo[0]); hero.style.setProperty('--mar2', L.fundo[1]); hero.style.setProperty('--mar3', L.fundo[2]); hero.dataset.fase = L.noite > 0.6 ? 'noite' : 'dia'; hero.dataset.chuva = chuvaAlvo ? '1' : '0'; hero.querySelectorAll('.ih-hora').forEach(et => { et.textContent = nomeClima(); }); }
    corCobra();
  }

  // câmera
  let W = 1, H = 1, giro = 0, giroAlvo = 0, rolagem = 0, mx = 0;
  const d0 = el.clientWidth < el.clientHeight ? 25 : 17, C = { yaw: Math.PI / 4, pitch: 0.82, dist: d0, alvoDist: d0, alvo: new THREE.Vector3(), voo: 0 };
  function medir() {
    W = el.clientWidth; H = el.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false);
    if (cheia) { cam.aspect = W / H; cam.updateProjectionMatrix(); if (composer) { composer.setSize(W, H); tiltH.uniforms.h.value = 2.6 / W; tiltV.uniforms.v.value = 2.6 / H; } return; }
    const largo = W >= 900, fx = largo ? 0.67 : 0.5, fy = largo ? 0.53 : 0.52;
    const aw = largo ? W * 0.54 : W * 1.02, ah = largo ? H * 0.82 : H * 0.94, u = Math.max(24 * K / aw, 17.5 * K / ah);
    Object.assign(cam, { left: -fx * W * u, right: (1 - fx) * W * u, top: fy * H * u, bottom: -(1 - fy) * H * u }); cam.updateProjectionMatrix();
  }

  // entrada: teclado (WASD/setas), toque/clique para andar, arrastar para girar, roda/pinça para zoom
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), tela = renderer.domElement, teclas = new Set();
  const raio = e => { const r = tela.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ptr, cam); };
  const alvoK = e => { raio(e); const h = ray.intersectObjects(clicaveis, false)[0]; return h ? h.object.userData.k : -1; };
  const toques = new Map(); let gesto = null;
  const ir = (x, z) => {
    if (!andavel(x, z)) { const a = Math.atan2(z, x), R = RAIO(a) * 0.94; if (Math.hypot(x, z) > R) { x = Math.cos(a) * R; z = Math.sin(a) * R; } if (noLago(x, z, 1.15)) return; }
    J.alvo = [x, z];
  };
  function aoTocar(e) {
    const k = alvoK(e);
    if (!cheia) {
      if (k >= 0 && k < D.mundos.length) { sel = k; if (op.aoClicar) op.aoClicar(k); estacoesCor(); rotulos(); return; }
      if (op.aoAbrir) op.aoAbrir(e);
      return;
    }
    if (k >= 0 && k < D.mundos.length) { sel = k; const [x, z] = ESTACOES[k]; ir(x + 0.9, z + 0.9); if (op.aoClicar) op.aoClicar(k); estacoesCor(); rotulos(); return; }
    raio(e);
    const hs = ray.intersectObjects(clicaveisSeg, false)[0];
    if (hs && hs.object.userData.segId) { const sg = segMeshes.find(s => s.id === hs.object.userData.segId); if (sg) ir(sg.x, sg.z); return; }
    const h = ray.intersectObject(terreno, false)[0]; if (h) ir(h.point.x, h.point.z);
  }
  tela.addEventListener('pointerdown', e => {
    toques.set(e.pointerId, [e.clientX, e.clientY]);
    if (toques.size === 1) gesto = { x: e.clientX, y: e.clientY, t: performance.now(), yaw: C.yaw, pitch: C.pitch, g: giroAlvo, mov: false };
    else if (toques.size === 2) { const [a, b] = [...toques.values()]; gesto = { pinca: Math.hypot(a[0] - b[0], a[1] - b[1]), dist: C.alvoDist, mov: true }; }
    try { tela.setPointerCapture(e.pointerId); } catch (er) { /* ok */ }
  });
  tela.addEventListener('pointermove', e => {
    if (toques.has(e.pointerId)) toques.set(e.pointerId, [e.clientX, e.clientY]);
    if (gesto && gesto.pinca && toques.size === 2) { const [a, b] = [...toques.values()]; C.alvoDist = Math.min(34, Math.max(7, gesto.dist * gesto.pinca / Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])))); return; }
    if (gesto && toques.size === 1 && !gesto.pinca) {
      const dx = e.clientX - gesto.x, dy = e.clientY - gesto.y; if (Math.hypot(dx, dy) > 8) gesto.mov = true;
      if (gesto.mov) { if (cheia) { C.yaw = gesto.yaw - dx * 0.006; C.pitch = Math.min(1.32, Math.max(0.38, gesto.pitch + dy * 0.004)); } else giroAlvo = Math.max(-1.1, Math.min(1.1, gesto.g + dx * 0.006)); }
      return;
    }
    if (e.pointerType === 'mouse') { const r = el.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - 0.5; const k = alvoK(e); tela.style.cursor = k >= 0 || !cheia ? 'pointer' : 'grab'; if (k !== sobre) { sobre = k; rotulos(); } }
  });
  const soltar = e => {
    const g = gesto; toques.delete(e.pointerId);
    if (g && !g.mov && !g.pinca && e.type === 'pointerup' && performance.now() - g.t < 600) aoTocar(e);
    if (toques.size === 0) gesto = null;
  };
  tela.addEventListener('pointerup', soltar); tela.addEventListener('pointercancel', soltar);
  tela.addEventListener('pointerleave', () => { mx = 0; if (sobre !== -1) { sobre = -1; rotulos(); } });
  if (cheia) tela.addEventListener('wheel', e => { e.preventDefault(); C.alvoDist = Math.min(34, Math.max(7, C.alvoDist * Math.exp(e.deltaY * 0.0012))); }, { passive: false });
  const tecla = e => {
    if (!cheia || e.target.closest && e.target.closest('input,textarea,select,.CodeMirror')) return;
    const k = e.key.toLowerCase(), mapa = { w: 'f', arrowup: 'f', s: 't', arrowdown: 't', a: 'e', arrowleft: 'e', d: 'd', arrowright: 'd', q: 'gq', e: 'ge' };
    if (e.type === 'keydown' && (k === 'enter' || k === ' ') && junto >= 0) { e.preventDefault(); if (op.aoEntrar) op.aoEntrar(junto); return; }
    if (k === '+' || k === '=') C.alvoDist = Math.max(7, C.alvoDist * 0.85);
    if (k === '-') C.alvoDist = Math.min(34, C.alvoDist * 1.18);
    if (!mapa[k]) return; e.preventDefault();
    if (e.type === 'keydown') { teclas.add(mapa[k]); J.alvo = null; } else teclas.delete(mapa[k]);
  };
  addEventListener('keydown', tecla); addEventListener('keyup', tecla);
  const limpaTeclas = () => teclas.clear(); addEventListener('blur', limpaTeclas);

  let visivel = true, raf = 0, vivo = true, ultimoX = 0, antes = performance.now(); const t0 = performance.now();
  const io = new IntersectionObserver(es => { visivel = es[0].isIntersecting; if (visivel && !raf && vivo) raf = requestAnimationFrame(passo); }); io.observe(el);
  const ro = new ResizeObserver(medir); ro.observe(el);
  const fw = new THREE.Vector3(), dr = new THREE.Vector3();

  function moverJiboia(dt, t) {
    let vx = 0, vz = 0;
    fw.set(-Math.sin(C.yaw), 0, -Math.cos(C.yaw)); dr.set(-fw.z, 0, fw.x);
    if (teclas.size) {
      if (teclas.has('f')) { vx += fw.x; vz += fw.z; } if (teclas.has('t')) { vx -= fw.x; vz -= fw.z; }
      if (teclas.has('d')) { vx += dr.x; vz += dr.z; } if (teclas.has('e')) { vx -= dr.x; vz -= dr.z; }
      if (teclas.has('gq')) C.yaw += dt * 1.6; if (teclas.has('ge')) C.yaw -= dt * 1.6;
    } else if (J.alvo) {
      const dx = J.alvo[0] - J.x, dz = J.alvo[1] - J.z, d = Math.hypot(dx, dz);
      if (d < 0.12) J.alvo = null; else { vx = dx / d; vz = dz / d; }
    }
    const n = Math.hypot(vx, vz); J.anda = n > 0.01;
    if (J.anda) {
      vx /= n; vz /= n; const v = 3.1 * dt, [nx, nz] = empurrar(J.x + vx * v, J.z + vz * v), x0 = J.x, z0 = J.z;
      if (andavel(nx, nz)) { J.x = nx; J.z = nz; } else if (andavel(nx, J.z)) J.x = nx; else if (andavel(J.x, nz)) J.z = nz; else J.alvo = null;
      // presa num obstáculo indo para um ponto clicado: desiste em vez de ficar empurrando
      if (Math.hypot(J.x - x0, J.z - z0) < v * 0.3) { J.preso = (J.preso || 0) + dt; if (J.preso > 0.45) { J.alvo = null; J.preso = 0; } } else J.preso = 0;
      const sx = vx * dr.x + vz * dr.z, sf = vx * fw.x + vz * fw.z;
      J.olhar = Math.abs(sx) >= Math.abs(sf) * 0.75 ? (sx > 0 ? 0 : 1) : (sf > 0 ? 3 : 2);
      J.alvoRot = Math.atan2(-vz, vx);
    }
    // quadro da animação
    if (J.anda) {
      { const [lin, nq] = ANIM[['dir', 'esq', 'frente', 'costas'][J.olhar]]; quadro(lin, Math.floor(t * 9) % nq); cobra.position.y = chaoJ(J.x, J.z); }
    } else {
      cobra.position.y = chaoJ(J.x, J.z);
      if (J.efeito && t < J.efeito.ate) quadro(4, J.efeito.col);
      else if (junto >= 0) quadro(4, 1); else quadro(3, J.olhar);
    }
    cobra.position.x = J.x; cobra.position.z = J.z;
    corCobra();
    if (j3) {
      J.quieto = J.anda ? 0 : (J.quieto || 0) + dt;
      if (J.quieto > 1.2) J.alvoRot = C.yaw - Math.PI / 2 + 0.55; // parada, vira de 3/4 para a câmera
      let d = J.alvoRot - J.rot; d = Math.atan2(Math.sin(d), Math.cos(d)); J.rot += d * Math.min(1, dt * (J.anda ? 8 : 3));
      j3.grupo.rotation.y = J.rot; j3.grupo.position.x = J.x; j3.grupo.position.z = J.z; j3.grupo.userData.chao = chaoJ(J.x, J.z);
      const pular = J.efeito && J.efeito.col === 4 && !J.efeito.usado; if (pular) J.efeito.usado = true;
      j3.atualizar(dt, t, { anda: J.anda, levantar: junto >= 0 && !J.anda, pular, calmo });
    }
    const resp = calmo || J.anda ? 1 : 1 + Math.sin(t * 2.2) * 0.02; cobra.scale.set(ALT_COBRA * PROP, ALT_COBRA * resp, 1);
    sombra.position.set(J.x, chaoJ(J.x, J.z) + 0.03, J.z); sombra.visible = !j3; aro.position.set(J.x, chaoJ(J.x, J.z) + 0.04, J.z);
    if (J.alvo) { marca.position.set(J.alvo[0], chaoJ(J.alvo[0], J.alvo[1]) + 0.05, J.alvo[1]); marca.material.opacity = 0.85; marca.scale.setScalar(1 + 0.25 * Math.sin(t * 6)); } else marca.material.opacity *= 0.85;
    // estação mais próxima
    let k = -1, dmin = 1.9; ESTACOES.forEach(([x, z], i) => { const d = Math.hypot(x - J.x, z - J.z); if (d < dmin && i < D.mundos.length) { dmin = d; k = i; } });
    if (k !== junto) { const antes = junto; junto = k; if (k >= 0 && antes < 0) { J.efeito = { col: 4, ate: t + 0.45 }; estacoes[k].pulo = t; } rotulos(); estacoesCor(); if (op.aoPerto) op.aoPerto(k); }
    // descoberta de notas de campo escondidas (no modo tela cheia)
    if (cheia && op.aoSegredo) {
      for (const sg of segMeshes) {
        if (!sg.feito && Math.hypot(sg.x - J.x, sg.z - J.z) < 1.55) {
          sg.feito = true; D.notas = Object.assign({}, D.notas, { [sg.id]: 1 });
          J.efeito = { col: 4, ate: t + 0.5 };
          faiscas(sg.x, chaoJ(sg.x, sg.z), sg.z); C.dist *= 0.93;
          desenharSegredos(); op.aoSegredo(sg.id);
          break;
        }
      }
    }
  }

  function passo(now) {
    raf = 0; if (!vivo) return;
    const bruto = now - antes, t = (now - t0) / 1000, dt = Math.min(0.05, bruto / 1000); antes = now; medirQualidade(bruto);
    if (Math.abs(chuvaQ - chuvaAlvo) > 0.001) { chuvaQ += Math.sign(chuvaAlvo - chuvaQ) * Math.min(Math.abs(chuvaAlvo - chuvaQ), dt * 0.35); if (now - ultimaLuz > 100) ultimaLuz = 0; }
    if (now - ultimaLuz > 30000) { ultimaLuz = now; aplicarLuz(); }
    if (!calmo) animarChuva(dt); else { riscos.visible = false; }
    somPasso();
    let ang;
    if (cheia) {
      moverJiboia(dt, t);
      C.voo = calmo ? 1 : Math.min(1, C.voo + dt / 2.2); const e = saida(C.voo);
      C.dist += (C.alvoDist - C.dist) * 0.12;
      C.alvo.lerp(new THREE.Vector3(J.x, alt(J.x, J.z) + 0.6, J.z), e < 1 ? 0.04 + 0.2 * e : 0.12);
      const dist = mix(62, C.dist, e), pitch = mix(1.1, C.pitch, e), yaw = C.yaw + (1 - e) * 0.9; ang = yaw;
      cam.position.set(C.alvo.x + Math.sin(yaw) * Math.cos(pitch) * dist, C.alvo.y + Math.sin(pitch) * dist, C.alvo.z + Math.cos(yaw) * Math.cos(pitch) * dist);
      cam.lookAt(C.alvo);
      if (cam.position.y < 1.2) cam.position.y = 1.2;
    } else {
      giro += (giroAlvo + mx * 0.12 + rolagem * 0.6 - giro) * 0.08; ang = Math.PI / 4 - 0.7 + giro;
      cam.position.set(Math.sin(ang) * 40, 30, Math.cos(ang) * 40); cam.lookAt(0, -0.6, 0);
      C.yaw = ang; moverJiboia(dt, t);
    }
    estacoes.forEach(s => { s.placa.rotation.y = ang; });
    const ent = calmo || cheia ? 1 : Math.min(1, t / 1.6); ilha.position.y = -3.4 * (1 - saida(ent));
    espuma.material.opacity = 0.42 * ent * (0.65 + 0.35 * Math.sin(t * 1.5)) * (1 - 0.55 * L.noite); espuma.scale.setScalar(1 + 0.008 * Math.sin(t * 1.5));
    if (!calmo) {
      marU.uTime.value = t;
      nuvens.forEach(n => { n.position.x += n.userData.v * 0.016; if (n.position.x > 34) n.position.x = -34; });
      for (const o of balancam) { const [amp, f, rx, rz] = o.userData.vento, raj = 0.75 + 0.25 * Math.sin(t * 0.31 + f * 0.2); o.rotation.z = rz + Math.sin(t * 1.25 + f) * amp * raj; o.rotation.x = rx + Math.sin(t * 0.9 + f * 1.7) * amp * 0.6 * raj; }
      animarBorboletas(t); animarEfeitos(dt, t);
      chamas.forEach((ch, idx) => { const f = 0.86 + 0.22 * Math.sin(t * 11 + idx * 2.1); ch.scale.set(1, f, 1); ch.rotation.y = t * 2 + idx; });
      segMeshes.forEach(sg => { if (!sg.feito) { sg.ic.rotation.y = t * 0.8 + sg.fase; sg.ic.position.y = 0.8 + 0.1 * Math.sin(t * 2.2 + sg.fase); sg.ic.rotation.z = 0.12 * Math.sin(t * 1.3 + sg.fase); sg.anel.scale.setScalar(1 + 0.14 * Math.sin(t * 3 + sg.fase)); } });
      tufos.forEach(n => { n.position.x = n.userData.x + Math.sin(t * 0.18 + n.userData.f) * 0.35; });
      animarFauna(dt, t);
    }
    uV.uOp.value = Math.max(0, (L.noite - 0.35) / 0.65) * (1 - 0.8 * chuvaQ); uV.uTempo.value = calmo ? 1.2 : t;
    lanterna.intensity = 9 * L.noite * (0.92 + 0.08 * Math.sin(t * 9) * Math.sin(t * 5.3));
    if (uV.uOp.value > 0) { semente.forEach(([x, z, f, y], i) => { const w = calmo ? 0 : t * 0.35 + f; pV[i * 3] = x + Math.sin(w) * 0.5; pV[i * 3 + 1] = alt(x, z) + y + Math.sin(w * 1.7) * 0.25; pV[i * 3 + 2] = z + Math.cos(w * 0.8) * 0.5; }); gV.attributes.position.needsUpdate = true; }
    estacoes.forEach((s, k) => { if (k === D.atual) { const e = 1 + 0.12 * Math.sin(t * 3); s.anel.scale.set(e, e, 1); } });
    for (let i = crescendo.length - 1; i >= 0; i--) {
      const a = crescendo[i], q = (now - a.t0) / 1000; if (q < 0) continue;
      a.o.scale.setScalar(a.o.userData.esc * (q >= 1 ? 1 : Math.max(0.001, mola(q)))); if (q >= 1) crescendo.splice(i, 1);
    }
    if (composer && qNivel > 0) composer.render(dt); else contorno.render(cena, cam);
    posicionar();
    if (visivel && !document.hidden) raf = requestAnimationFrame(passo);
  }
  const vis = () => { antes = performance.now(); if (!document.hidden && visivel && !raf && vivo) raf = requestAnimationFrame(passo); };
  document.addEventListener('visibilitychange', vis);

  if (cheia) {
    composer = new EffectComposer(renderer);
    class PassoCena extends Pass { constructor() { super(); this.needsSwap = false; } render(r, escrita, leitura) { r.setRenderTarget(this.renderToScreen ? null : leitura); r.clear(); contorno.render(cena, cam); } }
    composer.addPass(new PassoCena());
    bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.2, 0.55, 0.85); composer.addPass(bloom);
    tiltH = new ShaderPass(HorizontalTiltShiftShader); tiltV = new ShaderPass(VerticalTiltShiftShader);
    tiltH.uniforms.r.value = 0.52; tiltV.uniforms.r.value = 0.52; composer.addPass(tiltH); composer.addPass(tiltV);
    grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uSat: { value: 1.12 }, uVin: { value: 0.32 }, uQuente: { value: 0.3 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform sampler2D tDiffuse; uniform float uSat; uniform float uVin; uniform float uQuente; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722)); c.rgb = mix(vec3(l), c.rgb, uSat); c.rgb *= mix(vec3(1.0), vec3(1.06, 1.0, 0.9), uQuente); c.rgb += vec3(0.012, 0.016, 0.03) * (1.0 - l); vec2 d = (vUv - 0.5) * vec2(1.15, 1.0); c.rgb *= mix(1.0 - uVin, 1.0, smoothstep(0.78, 0.22, length(d))); gl_FragColor = c; }' });
    composer.addPass(grade); composer.addPass(new OutputPass());
  }
  // qualidade: 2 alta (tudo), 1 média (sem tilt-shift, sombra 1024, resolução até 1,25x), 0 leve (sem pós-processamento nem sombra, 1x).
  // No modo 'auto' mede o tempo dos quadros depois do aquecimento e desce um degrau se a média passar de 26 ms (< ~38 FPS).
  const Q_CHAVE = 'trilha-qualidade', Q_AUTO = 'trilha-qualidade-auto';
  const lerLS = (k, pad) => { try { return localStorage.getItem(k) ?? pad; } catch (e) { return pad; } };
  let qPref = /[?&]leve/.test(location.search) ? 'leve' : lerLS(Q_CHAVE, 'auto'), qNivel = -1;
  const Q = { n: 0, soma: 0, aquecer: 90, fim: false };
  function aplicarQualidade(n) {
    n = Math.max(0, Math.min(2, n)); if (n === qNivel) return; qNivel = n;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, n === 2 ? (cheia ? 2 : 1.75) : n === 1 ? 1.25 : 1));
    if (composer) composer.setPixelRatio(renderer.getPixelRatio());
    const sombra = n > 0, tam = n === 2 ? 2048 : 1024;
    if (sol.castShadow !== sombra || sol.shadow.mapSize.x !== tam) { sol.castShadow = sombra; sol.shadow.mapSize.set(tam, tam); if (sol.shadow.map) { sol.shadow.map.dispose(); sol.shadow.map = null; } }
    if (tiltH) { tiltH.enabled = tiltV.enabled = n === 2; bloom.enabled = n >= 1; }
    medir();
  }
  function nivelInicial() {
    if (qPref === 'leve') return 0; if (qPref === 'alta') return 2;
    const salvo = lerLS(Q_AUTO, null); if (salvo != null && !isNaN(+salvo)) return +salvo;
    return matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4 ? 1 : 2;
  }
  function medirQualidade(ms) {
    if (qPref !== 'auto' || Q.fim || document.hidden || ms > 250) return;
    if (Q.aquecer > 0) { Q.aquecer--; return; }
    Q.n++; Q.soma += ms; if (Q.n < 120) return;
    const media = Q.soma / Q.n; Q.n = 0; Q.soma = 0;
    if (media > 26 && qNivel > 0) { aplicarQualidade(qNivel - 1); Q.aquecer = 60; } else Q.fim = true;
    try { localStorage.setItem(Q_AUTO, String(qNivel)); } catch (e) { /* ok */ }
  }
  function qualidade(v) {
    if (v != null) { qPref = v; try { localStorage.setItem(Q_CHAVE, v); } catch (e) { /* ok */ } Q.fim = false; Q.n = 0; Q.soma = 0; Q.aquecer = 60; if (v === 'auto') { try { localStorage.removeItem(Q_AUTO); } catch (e) { /* ok */ } } aplicarQualidade(v === 'auto' ? 2 : nivelInicial()); }
    return { pref: qPref, nivel: qNivel };
  }
  aplicarQualidade(nivelInicial());
  rotulos(); estacoesCor(); medir(); plantar(); aplicarLuz(); raf = requestAnimationFrame(passo);
  // exporta a ilha (sem jiboia, rótulos, vagalumes e efeitos) como .glb, com um mar simples em volta
  async function exportarGLB() {
    const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
    const raiz = new THREE.Group(); raiz.name = 'IlhaDasJiboias';
    const copia = ilha.clone(true); copia.name = 'Ilha'; copia.rotation.set(0, 0, 0); copia.position.set(0, 0, 0);
    const tirar = []; // clone gera uuids novos: compara pela posição na árvore
    const orig = []; ilha.traverse(o => orig.push(o)); const cop = []; copia.traverse(o => cop.push(o));
    cop.forEach((o, i) => { const b = orig[i]; if (b && (b === cobra || b === sombra || b === aro || b === marca || b === vagalumes || b === lanterna || b.isSprite || b.isPoints || b.isLight || (b.material && !Array.isArray(b.material) && b.material.opacity === 0))) tirar.push(o); });
    tirar.forEach(o => o.parent && o.parent.remove(o));
    raiz.add(copia);
    const agua = new THREE.Mesh(new THREE.CircleGeometry(24, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ name: 'mar', color: 0x2fa8c8, transparent: true, opacity: 0.7, roughness: 0.2 }));
    agua.name = 'Mar'; raiz.add(agua);
    raiz.userData = { estacoes: ESTACOES.map(([x, z], k) => ({ mundo: k + 1, x, z })), nota: 'Unidades em metros da cena. A jiboia (sprite 2D, img/cobra.webp) tem ~1,75 de altura.' };
    return new GLTFExporter().parseAsync(raiz, { binary: true, onlyVisible: true });
  }

  const SOM_CHAVE = 'trilha-som';
  let somOn = (() => { try { return localStorage.getItem(SOM_CHAVE) !== '0'; } catch (e) { return true; } })();
  let actx = null, mestre = null, camadasSom = [], ultimoSom = 0;
  const FADE = 4;
  function iniciarSom() {
    if (!cheia || actx || !somOn) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    actx = new AC(); mestre = actx.createGain(); mestre.gain.value = 0; mestre.connect(actx.destination);
    camadasSom = [['som/praia-tropical.mp3', 'dia'], ['som/praia-calma.mp3', 'noite'], ['som/grilos-noite.mp3', 'grilos'], ['som/chuva-rio.mp3', 'chuva']].map(([url, tipo]) => {
      const c = { tipo, url, ganho: actx.createGain(), buf: null, prox: 0, pedido: false }; c.ganho.gain.value = 0; c.ganho.connect(mestre);
      return c;
    });
    mestre.gain.setTargetAtTime(0.6, actx.currentTime, 1.2);
  }
  // laço sem emenda: cada cópia entra e sai com fade e a próxima começa FADE segundos antes da anterior acabar
  function agendar(c) {
    const quando = Math.max(c.prox, actx.currentTime + 0.02), dur = c.buf.duration, src = actx.createBufferSource(), g = actx.createGain();
    src.buffer = c.buf; src.connect(g); g.connect(c.ganho);
    g.gain.setValueAtTime(0, quando); g.gain.linearRampToValueAtTime(1, quando + FADE); g.gain.setValueAtTime(1, quando + dur - FADE); g.gain.linearRampToValueAtTime(0, quando + dur);
    src.start(quando); src.stop(quando + dur + 0.05); c.prox = quando + dur - FADE;
  }
  function somPasso() {
    if (!actx || actx.state !== 'running') return;
    camadasSom.forEach(c => { if (c.buf && actx.currentTime > c.prox - 2) agendar(c); });
    const agora = performance.now(); if (agora - ultimoSom < 400) return; ultimoSom = agora;
    const seco = 1 - chuvaQ, alvo = { dia: (1 - L.noite) * seco * 0.85, noite: L.noite * seco * 0.45 + chuvaQ * 0.15, grilos: L.noite * (1 - 0.7 * chuvaQ) * 0.75, chuva: chuvaQ * 0.9 };
    camadasSom.forEach(c => {
      if (!c.pedido && alvo[c.tipo] > 0.05) { c.pedido = true; fetch(c.url).then(r => r.arrayBuffer()).then(b => actx && actx.decodeAudioData(b)).then(buf => { if (actx && buf) { c.buf = buf; c.prox = actx.currentTime + 0.05; } }).catch(() => { c.pedido = false; }); }
      c.ganho.gain.setTargetAtTime(alvo[c.tipo], actx.currentTime, 0.8);
    });
  }
  const destravarSom = () => { if (!somOn) return; iniciarSom(); if (actx && actx.state === 'suspended' && !document.hidden) actx.resume(); };
  const visSom = () => { if (!actx) return; if (document.hidden) actx.suspend(); else if (somOn) actx.resume(); };
  if (cheia) { addEventListener('pointerdown', destravarSom); addEventListener('keydown', destravarSom); document.addEventListener('visibilitychange', visSom); }
  function som(lig) {
    somOn = lig == null ? !somOn : !!lig; try { localStorage.setItem(SOM_CHAVE, somOn ? '1' : '0'); } catch (e) { /* ok */ }
    if (somOn) { destravarSom(); if (mestre) mestre.gain.setTargetAtTime(0.6, actx.currentTime, 0.4); }
    else if (actx) { mestre.gain.setTargetAtTime(0, actx.currentTime, 0.15); setTimeout(() => { if (actx && !somOn) actx.suspend(); }, 700); }
    return somOn;
  }
  function clima(v) { chuvaAlvo = v == null ? (chuvaAlvo ? 0 : 1) : (v ? 1 : 0); window.CHUVA_ILHA = !!chuvaAlvo; aplicarLuz(); return { chuva: !!chuvaAlvo, nome: nomeClima() }; }

  const HORAS_CICLO = ['auto', 6.8, 12, 18, 19.5, 22];
  function ciclarHora() {
    const cur = window.HORA_ILHA ?? 'auto';
    const idx = HORAS_CICLO.findIndex(v => v === cur);
    const prox = HORAS_CICLO[(idx + 1) % HORAS_CICLO.length];
    window.HORA_ILHA = prox;
    aplicarLuz();
    return { manual: prox !== 'auto', nome: nomeClima() };
  }

  return {
    exportarGLB,
    ciclarHora,
    som, somLigado: () => somOn, clima, qualidade,
    atualizar(n) { D = n; sel = n.sel; rotulos(); estacoesCor(); plantar(); },
    rolar(p) { rolagem = p; },
    zoom(f) { C.alvoDist = Math.min(34, Math.max(7, C.alvoDist * f)); },
    girar(a) { C.yaw += a; },
    // mundo concluído: a jiboia aparece na estação e soltam fogos de faíscas douradas
    festa(k) {
      if (k < 0 || k >= ESTACOES.length) return;
      const [x, z] = ESTACOES[k]; sel = k; J.alvo = null; J.x = x + 0.85; J.z = z + 0.85; J.efeito = { col: 4, ate: (performance.now() - t0) / 1000 + 0.6 }; estacoesCor(); rotulos();
      [0, 350, 700, 1100, 1500].forEach((d, i) => setTimeout(() => { if (vivo) faiscas(x + (i % 2 ? 0.7 : -0.7), alt(x, z) + 0.6 + i * 0.25, z + (i % 3 - 1) * 0.6); }, d));
    },
    irPara(k, rapido) {
      if (k < 0 || k >= ESTACOES.length) return;
      const [x, z] = ESTACOES[k];
      if (rapido) { sel = k; J.alvo = null; J.x = x + 0.85; J.z = z + 0.85; J.efeito = { col: 4, ate: (performance.now() - t0) / 1000 + 0.45 }; estacoesCor(); rotulos(); }
      else ir(x + 0.9, z + 0.9);
    },
    destruir() {
      vivo = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      removeEventListener('keydown', tecla); removeEventListener('keyup', tecla); removeEventListener('blur', limpaTeclas);
      document.removeEventListener('visibilitychange', vis);
      estacoes.forEach(s => { const mt = s.tab.material[4]; if (mt && mt.map) mt.map.dispose(); });
      descartar.forEach(d => { try { d.dispose && d.dispose(); } catch (e) { /* ok */ } });
      if (composer) composer.dispose(); if (ceu) { ceu.geometry.dispose(); ceu.material.dispose(); }
      efeitos.forEach(e => e.sp.material.dispose());
      removeEventListener('pointerdown', destravarSom); removeEventListener('keydown', destravarSom); document.removeEventListener('visibilitychange', visSom);
      if (actx) { actx.close().catch(() => {}); actx = null; }
      renderer.dispose(); el.textContent = '';
    }
  };
}

window.Floresta = { montar };
window.dispatchEvent(new Event('floresta-pronta'));
