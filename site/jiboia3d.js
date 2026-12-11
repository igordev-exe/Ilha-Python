// A jiboia exploradora em 3D, feita por código a partir da folha de personagem:
// corpo olivo com manchas verde-escuras e ocre, barriga amarela com placas, cabeça chibi com focinho e
// mandíbula amarelos, olhos grandes de íris verde com dois brilhos, chapéu safári marrom com faixa e folhas,
// lenço verde amarrado com pontas de folha. Parada fica enrolada com o pescoço erguido e a cauda em gancho;
// andando, rasteja com a onda descendo pelo corpo.
// Uso: const j = criarJiboia(THREE, { gradiente }); cena.add(j.grupo); j.atualizar(dt, t, { anda, levantar, pular });
// Eixos locais: +x é a frente (para onde ela olha), +y é para cima.

const COR = {
  verde: '#66852f', verdeClaro: '#7fa03c', mancha: '#2f4524', ocre: '#cf8e36',
  barriga: '#f9d27c', barrigaLinha: '#d9a447', barrigaBorda: '#b98a3a',
  chapeu: 0x6e4519, chapeuClaro: 0x87582a, chapeuAba: 0x5c3914, faixa: 0x3f5223,
  lenco: 0x5c722a, folha: 0x7ea53e, folha2: 0x5f8a30, esclera: 0xfdf4e3, cilio: 0x1a2312, narina: 0x22301a, boca: 0x3b2614
};

const L = 2.75;            // comprimento do corpo
const SEG = 110, RAD = 26; // resolução do tubo
const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, f) => a + (b - a) * f;
function rng(seed) { let s = seed; return () => (s = s * 16807 % 2147483647) / 2147483647; }

// raio ao longo do corpo (u = 0 no pescoço sob a cabeça, 1 na ponta da cauda)
function raio(u) {
  // pescoço fino sob a cabeça, rolo grosso, cauda afinando
  const base = mix(0.128, 0.138, suave(0, 0.3, u)) + 0.04 * suave(0.26, 0.45, u);
  const cauda = 1 - suave(0.56, 1.0, u);
  return Math.max(0.012, base * (0.08 + 0.92 * Math.pow(cauda, 0.8)));
}

function texturaCorpo(T) {
  const W = 1024, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const Y = v => (1 - v) * H; // v = 0.75 é a barriga
  g.fillStyle = COR.verde; g.fillRect(0, 0, W, H);
  // dorso um pouco mais claro
  const gr = g.createLinearGradient(0, Y(0.5), 0, Y(0)); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(140,170,70,0.28)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, Y(0.5), W, Y(0) - Y(0.5));
  const r = rng(7);
  const blob = (x, y, w, h, cor) => {
    g.fillStyle = cor; g.beginPath();
    const n = 9, pts = [];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = 0.82 + r() * 0.3; pts.push([x + Math.cos(a) * w * k, y + Math.sin(a) * h * k]); }
    g.moveTo((pts[0][0] + pts[n - 1][0]) / 2, (pts[0][1] + pts[n - 1][1]) / 2);
    for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; g.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); }
    g.fill();
  };
  // manchas ocre (por baixo) e verde-escuras arredondadas, com repetição na emenda de v
  const desenha = (fn) => { for (const dy of [-H, 0, H]) fn(dy); };
  const manchas = [];
  for (let i = 0; i < 64; i++) {
    const u = 30 + r() * (W - 60), lado = r();
    const v = lado < 0.8 ? -0.04 + r() * 0.6 : 0.9 + r() * 0.12;
    const esc = 1 - 0.55 * suave(0.55, 1, u / W);
    manchas.push([u, Y(v), (22 + r() * 22) * esc, (17 + r() * 16) * esc]);
  }
  manchas.forEach(([x, y, w, h]) => { if (r() < 0.75) desenha(dy => blob(x + (r() - 0.5) * w * 1.6, y + dy + (r() - 0.5) * h, w * 0.55, h * 0.5, COR.ocre)); });
  manchas.forEach(([x, y, w, h]) => desenha(dy => blob(x, y + dy, w, h, COR.mancha)));
  // barriga: faixa amarela com borda e placas
  const b0 = Y(0.89), b1 = Y(0.61);
  g.fillStyle = COR.barriga; g.fillRect(0, b0, W, b1 - b0);
  g.strokeStyle = COR.barrigaBorda; g.lineWidth = 3;
  [b0, b1].forEach(y => { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); });
  g.strokeStyle = COR.barrigaLinha; g.lineWidth = 2.2;
  for (let x = 10; x < W; x += 17) { g.beginPath(); g.moveTo(x, b0 + 3); g.quadraticCurveTo(x - 5, (b0 + b1) / 2, x, b1 - 3); g.stroke(); }
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4; return tx;
}

function texturaIris(T) {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), m = S / 2;
  g.fillStyle = '#10180c'; g.beginPath(); g.arc(m, m, m, 0, 7); g.fill();
  const gr = g.createRadialGradient(m, m * 1.25, 4, m, m, m * 0.92);
  gr.addColorStop(0, '#6fa64a'); gr.addColorStop(0.55, '#3d7232'); gr.addColorStop(1, '#1b3317');
  g.fillStyle = gr; g.beginPath(); g.arc(m, m, m * 0.9, 0, 7); g.fill();
  g.fillStyle = '#070b05'; g.beginPath(); g.ellipse(m, m * 1.0, m * 0.42, m * 0.46, 0, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(m * 0.66, m * 0.6, m * 0.26, m * 0.24, -0.4, 0, 7); g.fill();
  g.beginPath(); g.arc(m * 1.3, m * 1.36, m * 0.11, 0, 7); g.fill();
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; return tx;
}

// folha: contorno pontudo, nervura central escura, levemente curvada
function folhaGeo(T, comp, larg, curva = 0.35) {
  const s = new T.Shape(); s.moveTo(0, 0);
  s.bezierCurveTo(comp * 0.25, larg * 1.05, comp * 0.7, larg * 0.85, comp, 0);
  s.bezierCurveTo(comp * 0.7, -larg * 0.85, comp * 0.25, -larg * 1.05, 0, 0);
  const g = new T.ShapeGeometry(s, 12), p = g.attributes.position, cor = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    p.setZ(i, curva * comp * (x / comp) ** 2 + Math.abs(y) * 0.5);
    const nerv = 1 - Math.min(1, Math.abs(y) / (larg * 0.12)); cor.push(1 - 0.28 * nerv, 1 - 0.22 * nerv, 1 - 0.3 * nerv);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(cor, 3)); g.computeVertexNormals(); return g;
}

export function criarJiboia(T, op = {}) {
  const grad = op.gradiente || null;
  const toon = (o) => new T.MeshToonMaterial(Object.assign({ gradientMap: grad }, o));
  const grupo = new T.Group(); grupo.name = 'Jiboia';
  const sombraOn = o => { o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };

  // ---------- corpo (tubo com raio variável sobre uma espinha) ----------
  const nV = (SEG + 1) * (RAD + 1), pos = new Float32Array(nV * 3), uv = new Float32Array(nV * 2), idx = [];
  for (let i = 0; i <= SEG; i++) for (let j = 0; j <= RAD; j++) { const k = i * (RAD + 1) + j; uv[k * 2] = i / SEG; uv[k * 2 + 1] = j / RAD; }
  for (let i = 0; i < SEG; i++) for (let j = 0; j < RAD; j++) {
    const a = i * (RAD + 1) + j, b = a + 1, c = a + RAD + 1, d = c + 1; idx.push(a, b, c, b, d, c);
  }
  const gCorpo = new T.BufferGeometry();
  gCorpo.setAttribute('position', new T.BufferAttribute(pos, 3)); gCorpo.setAttribute('uv', new T.BufferAttribute(uv, 2)); gCorpo.setIndex(idx);
  const corpo = new T.Mesh(gCorpo, toon({ map: texturaCorpo(T) })); corpo.frustumCulled = false; grupo.add(corpo);
  // tampa da ponta da cauda
  const ponta = new T.Mesh(new T.SphereGeometry(1, 10, 8), toon({ color: 0x66852f })); grupo.add(ponta);

  // ---------- cabeça ----------
  const cabeca = new T.Group(); cabeca.scale.setScalar(1.22); grupo.add(cabeca);
  const OLHO = [0.13, 0.055, 0.112];
  const limAmarelo = (vx, vz) => { const f = Math.max(0, vx); return vx < -0.35 ? -2 : -0.14 + 0.32 * Math.min(1, f * 1.1) - 0.1 * Math.abs(vz) * (1 - f) - 0.25 * suave(-0.05, -0.35, vx); };
  function deformar(vx, vy, vz) {
    const f = Math.max(0, vx);
    const x = vx > 0 ? vx * 0.3 : vx * 0.2;
    let y = vy * 0.18 * (1 - 0.2 * f) + (vy > 0 ? -0.03 * f * f : 0.01 * f);
    if (vy < 0) y *= 0.88;
    let z = vz * 0.2 * (1 - 0.34 * Math.pow(f, 1.4));
    for (const s of [1, -1]) {   // arcadas sobre os olhos
      const dx = x - OLHO[0], dy = y - (OLHO[1] + 0.06), dz = z - s * OLHO[2] * 0.95;
      const e = Math.exp(-(dx * dx + dy * dy * 1.6 + dz * dz) / 0.0045); y += 0.02 * e; z += s * 0.01 * e;
    }
    return [x, y, z];
  }
  { const g = new T.SphereGeometry(1, 64, 44), p = g.attributes.position, cor = [];
    const verde = new T.Color('#66852f'), verdeC = new T.Color('#78983a'), amarelo = new T.Color('#fbd47c'), mancha = new T.Color('#33492a'), cc = new T.Color();
    const pintas = [[-0.55, 0.7, 0.35, 0.2], [-0.25, 0.86, -0.3, 0.17], [-0.78, 0.35, -0.42, 0.2], [-0.62, 0.45, 0.6, 0.16], [0.05, 0.95, 0.15, 0.12], [-0.9, 0.1, 0.1, 0.2]];
    for (let i = 0; i < p.count; i++) {
      const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i), f = Math.max(0, vx);
      const [x, y, z] = deformar(vx, vy, vz);
      p.setXYZ(i, x, y, z);
      // cor: verde em cima, amarelo na mandíbula e bochechas (linha sobe para a frente)
      const lim = limAmarelo(vx, vz);
      cc.copy(vy > 0.25 ? verdeC : verde).lerp(verde, 0.5);
      if (vy < lim) cc.copy(amarelo);
      else for (const [a, b, d, rr] of pintas) if ((vx - a) ** 2 + (vy - b) ** 2 + (vz - d) ** 2 < rr * rr) { cc.copy(mancha); break; }
      cor.push(cc.r, cc.g, cc.b);
    }
    g.setAttribute('color', new T.Float32BufferAttribute(cor, 3)); g.computeVertexNormals();
    const m = new T.Mesh(g, toon({ vertexColors: true })); cabeca.add(m);
  }
  // olhos grandes com íris verde e brilhos; pálpebra superior escura
  const olhos = [], txIris = texturaIris(T), esc0 = 1.14;
  for (const s of [1, -1]) {
    const o = new T.Group(); o.position.set(OLHO[0], OLHO[1], s * OLHO[2]);
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(0.8, 0.12, s * 0.58).normalize());
    const R = 0.088, esc = new T.Vector3(1, 1.14, 0.62);
    const scl = new T.Mesh(new T.SphereGeometry(R, 28, 20), toon({ color: COR.esclera })); scl.scale.copy(esc); o.add(scl);
    const cap = 1.0, gi = new T.SphereGeometry(R * 1.012, 28, 10, 0, Math.PI * 2, 0, cap); gi.rotateX(Math.PI / 2);
    { const p = gi.attributes.position, u = gi.attributes.uv, rho = R * 1.012 * Math.sin(cap);
      for (let i = 0; i < p.count; i++) u.setXY(i, 0.5 + p.getX(i) / (2 * rho), 0.5 + p.getY(i) / (2 * rho)); }
    const iris = new T.Mesh(gi, new T.MeshBasicMaterial({ map: txIris })); iris.scale.copy(esc); iris.rotation.z = s > 0 ? 0 : 0; o.add(iris);
    iris.userData.olhar = true;
    const gl = new T.SphereGeometry(R * 1.06, 28, 10, 0, Math.PI * 2, 0, 0.95);
    const palp = new T.Mesh(gl, toon({ color: 0x5f7d2c })); palp.scale.copy(esc); palp.rotation.x = -0.25; o.add(palp); o.userData.palp = palp;
    cabeca.add(o); olhos.push(o);
  }
  // narinas e boca sorridente
  for (const s of [1, -1]) { const n = new T.Mesh(new T.SphereGeometry(0.011, 8, 6), toon({ color: COR.narina })); n.scale.set(1.3, 0.6, 1); n.position.set(0.27, 0.045, s * 0.04); cabeca.add(n); }
  { const pts = s => { const out = []; for (let k = 0; k <= 9; k++) { const fi = k / 9 * 1.05; let vy = 0; for (let it = 0; it < 12; it++) { const h = Math.sqrt(1 - vy * vy); vy = Math.max(-0.9, Math.min(0.9, limAmarelo(h * Math.cos(fi), h * Math.sin(fi) * s))); } const h = Math.sqrt(1 - vy * vy); out.push(new T.Vector3(...deformar(h * Math.cos(fi) * 1.02, vy * 1.02, h * Math.sin(fi) * s * 1.02))); } return out; };
    for (const s of [1, -1]) cabeca.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts(s)), 24, 0.0045, 5), toon({ color: COR.boca }))); }

  // ---------- chapéu safári ----------
  const chapeu = new T.Group(); cabeca.add(chapeu);
  chapeu.position.set(-0.04, 0.13, 0); chapeu.rotation.set(0.05, 0, 0.18); chapeu.scale.setScalar(0.94);
  { const copa = new T.LatheGeometry(Array.from({ length: 19 }, (_, k) => { const a = k / 18 * Math.PI / 2; return new T.Vector2(Math.max(0.0001, 0.168 * Math.pow(Math.cos(a), 0.32)), 0.205 * Math.sin(a)); }), 48);
    const p = copa.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y > 0.15) p.setY(i, y - 0.035 * Math.exp(-(z * z) / 0.0016) * suave(0.15, 0.2, y)); }
    copa.computeVertexNormals();
    chapeu.add(new T.Mesh(copa, toon({ color: COR.chapeu })));
    const faixa = new T.Mesh(new T.CylinderGeometry(0.17, 0.172, 0.045, 40, 1, true), toon({ color: COR.faixa, side: T.DoubleSide })); faixa.position.y = 0.03; chapeu.add(faixa);
    const aba = new T.LatheGeometry([[0.15, 0.012], [0.22, -0.006], [0.29, -0.03], [0.325, -0.036], [0.335, -0.024], [0.327, -0.012], [0.29, -0.016], [0.22, 0.006], [0.15, 0.024]].map(([r, y]) => new T.Vector2(r, y)), 56);
    // aba ondulada: mais baixa na frente e atrás, levantada dos lados
    { const q = aba.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i), rr = Math.hypot(x, z), a = Math.atan2(z, x); q.setY(i, q.getY(i) + (rr - 0.15) * (0.12 * Math.cos(2 * a) - 0.05)); } aba.computeVertexNormals(); }
    chapeu.add(new T.Mesh(aba, toon({ color: COR.chapeuAba, side: T.DoubleSide })));
    // folhas presas na faixa, do lado esquerdo da frente, e um broto em cima
    const gF = folhaGeo(T, 0.15, 0.055), gF2 = folhaGeo(T, 0.11, 0.042);
    [[0.06, 0.05, -0.15, -0.3, 0.9, 0.2, gF, COR.folha], [0.0, 0.06, -0.17, 0.1, 1.5, 0.5, gF, COR.folha2], [0.1, 0.03, -0.12, -0.8, 0.5, -0.1, gF2, COR.folha], [-0.07, 0.05, -0.16, 0.7, 2.2, 0.4, gF2, COR.folha2]].forEach(([x, y, z, rx, ry, rz, geo, cor]) => {
      const f = new T.Mesh(geo, toon({ color: cor, vertexColors: true, side: T.DoubleSide })); f.position.set(x, y, z); f.rotation.set(rx, ry, rz); chapeu.add(f);
    });
    const broto = new T.Mesh(folhaGeo(T, 0.07, 0.03, 0.6), toon({ color: COR.folha, vertexColors: true, side: T.DoubleSide })); broto.position.set(0.08, 0.17, 0.06); broto.rotation.set(0.2, -0.6, 1.1); chapeu.add(broto);
  }

  // ---------- lenço ----------
  const lenco = new T.Group(); grupo.add(lenco);
  const anelLenco = new T.Mesh(new T.TorusGeometry(1, 0.17, 8, 36), toon({ color: COR.lenco })); lenco.add(anelLenco);
  const no = new T.Mesh(new T.SphereGeometry(0.042, 12, 10), toon({ color: 0x52662a })); lenco.add(no);
  const pontas = [];
  [[0.55, 0.25, 0.13], [-0.35, -0.2, 0.11], [0.0, 0.0, 0.27]].forEach(([abre, gira, comp], i) => {
    const f = new T.Mesh(folhaGeo(T, comp, comp * (i === 2 ? 0.55 : 0.36), 0.25), toon({ color: i === 2 ? 0x56692a : COR.lenco, vertexColors: true, side: T.DoubleSide }));
    f.userData = { abre, gira }; lenco.add(f); pontas.push(f);
  });
  const folhaLenco = new T.Mesh(folhaGeo(T, 0.1, 0.04), toon({ color: COR.folha2, vertexColors: true, side: T.DoubleSide })); lenco.add(folhaLenco);

  sombraOn(grupo); chapeu.traverse(m => { if (m.isMesh) m.receiveShadow = false; }); olhos.forEach(o => o.traverse(m => { if (m.isMesh) m.receiveShadow = false; }));

  // ---------- poses ----------
  const P = Array.from({ length: SEG + 1 }, () => new T.Vector3());
  const A = Array.from({ length: SEG + 1 }, () => new T.Vector3()), B = Array.from({ length: SEG + 1 }, () => new T.Vector3());
  const Ln = 0.95; // pescoço
  const bez = (a, b, c, d, t, out) => { const s = 1 - t; return out.set(
    s * s * s * a[0] + 3 * s * s * t * b[0] + 3 * s * t * t * c[0] + t * t * t * d[0],
    s * s * s * a[1] + 3 * s * s * t * b[1] + 3 * s * t * t * c[1] + t * t * t * d[1],
    s * s * s * a[2] + 3 * s * s * t * b[2] + 3 * s * t * t * c[2] + t * t * t * d[2]); };

  function poseParada(out, alt) {
    const R0 = 0.31, Cc = [-0.3, 0, 0], Lt = 0.9, Lc = L - Ln - Lt, voltas = Lc / (R0 * 0.86);
    const Bp = [Cc[0] + R0, raio(Ln / L) * 0.95, Cc[2]];
    const anel = (sc, o) => { const ang = sc / (R0 * 0.86), R = R0 - 0.1 * (sc / Lc), sobe = suave(Math.PI * 1.55, Math.PI * 2.1, ang) * 0.2;
      return o.set(Cc[0] + Math.cos(ang) * R, raio((Ln + sc) / L) * 0.95 + sobe, Cc[2] + Math.sin(ang) * R); };
    const fim = anel(Lc, new T.Vector3()), antes = anel(Lc - 0.05, new T.Vector3()), tg = fim.clone().sub(antes).normalize();
    for (let i = 0; i <= SEG; i++) {
      const s = i / SEG * L;
      if (s <= Ln) bez([0.03, alt, 0], [0.0, alt * 0.52, 0], [Bp[0] + 0.16, 0.2, -0.1], Bp, s / Ln, out[i]);
      else if (s - Ln <= Lc) anel(s - Ln, out[i]);
      else {
        // cauda: sai do rolo para trás, sobe e faz o gancho para a frente na ponta
        const q = (s - Ln - Lc) / Lt;
        out[i].copy(fim).addScaledVector(tg, 0.22 * Math.sin(q * Math.PI * 0.5));
        out[i].x += -0.16 * q + 0.3 * suave(0.55, 1, q);
        out[i].y += 0.6 * Math.sin(Math.min(1, q * 1.2) * Math.PI * 0.5) - 0.16 * suave(0.78, 1, q);
      }
    }
  }
  function poseAndando(out, fase) {
    const H = [0.16, 0.5, 0], Bp = [-0.3, raio(Ln / L) * 0.95, 0];
    for (let i = 0; i <= SEG; i++) {
      const s = i / SEG * L, u = i / SEG;
      if (s <= Ln) {
        bez(H, [0.16, 0.28, 0], [0.0, raio(Ln / L), 0], Bp, s / Ln, out[i]);
        out[i].z += 0.05 * Math.sin(-fase + 0.6) * (s / Ln);
      } else {
        const sb = s - Ln, amp = 0.2 * suave(0, 0.5, sb) * (1 - 0.3 * u);
        out[i].set(Bp[0] - sb * 0.93, raio(u) * 0.95 + 0.06 * suave(0.85, 1, u), amp * Math.sin(sb * 4.2 - fase));
      }
    }
  }

  // ---------- quadros (transporte paralelo) e malha ----------
  const Tg = Array.from({ length: SEG + 1 }, () => new T.Vector3()), N = Array.from({ length: SEG + 1 }, () => new T.Vector3()), S = Array.from({ length: SEG + 1 }, () => new T.Vector3());
  const up = new T.Vector3(0, 1, 0), tmp = new T.Vector3();
  function malha(escR) {
    for (let i = 0; i <= SEG; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(SEG, i + 1)]; Tg[i].subVectors(a, b).normalize();
    }
    const i0 = Math.round(SEG * Ln / L);
    N[i0].copy(up).addScaledVector(Tg[i0], -up.dot(Tg[i0])).normalize();
    for (let i = i0 - 1; i >= 0; i--) N[i].copy(N[i + 1]).addScaledVector(Tg[i], -N[i + 1].dot(Tg[i])).normalize();
    for (let i = i0 + 1; i <= SEG; i++) N[i].copy(N[i - 1]).addScaledVector(Tg[i], -N[i - 1].dot(Tg[i])).normalize();
    for (let i = 0; i <= SEG; i++) S[i].crossVectors(Tg[i], N[i]).normalize();
    for (let i = 0; i <= SEG; i++) {
      const r = raio(i / SEG) * escR;
      for (let j = 0; j <= RAD; j++) {
        const th = j / RAD * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), fl = s < 0 ? 0.8 : 1, k = (i * (RAD + 1) + j) * 3;
        pos[k] = P[i].x + r * (c * S[i].x + s * fl * N[i].x);
        pos[k + 1] = P[i].y + r * (c * S[i].y + s * fl * N[i].y);
        pos[k + 2] = P[i].z + r * (c * S[i].z + s * fl * N[i].z);
      }
    }
    gCorpo.attributes.position.needsUpdate = true; gCorpo.computeVertexNormals(); gCorpo.computeBoundingSphere();
    ponta.position.copy(P[SEG]); ponta.scale.setScalar(raio(1) * escR);
  }

  // aponta o eixo x da peça para (dx,dy,dz) com a face (z) virada para (nx,ny,nz)
  const vX = new T.Vector3(), vY = new T.Vector3(), vZ = new T.Vector3(), mB = new T.Matrix4();
  function orientar(o, dx, dy, dz, nx, ny, nz) {
    vX.set(dx, dy, dz).normalize(); vZ.set(nx, ny, nz); vZ.addScaledVector(vX, -vZ.dot(vX)).normalize(); vY.crossVectors(vZ, vX);
    o.quaternion.setFromRotationMatrix(mB.makeBasis(vX, vY, vZ));
  }

  // ---------- estado ----------
  const E = { parado: 1, lev: 0, fase: 0, pisca: 2.5, olharY: 0, alvoOlhar: 0, troca: 3, pulo: 0 };
  const m4 = new T.Matrix4(), q = new T.Quaternion(), fw = new T.Vector3();
  function atualizar(dt, t, st = {}) {
    dt = Math.min(dt, 0.05);
    E.parado += ((st.anda ? 0 : 1) - E.parado) * Math.min(1, dt * 5);
    E.lev += ((st.levantar ? 1 : 0) - E.lev) * Math.min(1, dt * 4);
    if (st.anda) E.fase += dt * 9;
    const resp = st.calmo ? 0 : Math.sin(t * 2.1) * 0.012;
    poseParada(A, 0.74 + 0.26 * E.lev + resp * 2);
    poseAndando(B, E.fase);
    const w = suave(0, 1, E.parado);
    for (let i = 0; i <= SEG; i++) P[i].lerpVectors(B[i], A[i], w);
    malha(1 + resp * 0.6);
    // cabeça no alto do pescoço, olhando para a frente (leve inclinação para cima quando parada)
    fw.subVectors(P[0], P[3]).normalize();
    cabeca.position.copy(P[0]).add(tmp.set(0.05, 0.07, 0));
    if (!st.anda) { E.troca -= dt; if (E.troca < 0) { E.troca = 2.5 + Math.random() * 3; E.alvoOlhar = (Math.random() - 0.5) * 0.9; } } else E.alvoOlhar = Math.sin(E.fase * 0.5) * 0.08;
    E.olharY += (E.alvoOlhar - E.olharY) * Math.min(1, dt * 3);
    cabeca.rotation.set(0, E.olharY, mix(-0.12, 0.1 + 0.1 * E.lev, w) + (st.anda ? 0.03 * Math.sin(E.fase * 2) : 0));
    // piscar
    E.pisca -= dt; const fech = E.pisca < 0.12 && E.pisca > 0 ? 0.12 : 1; if (E.pisca < 0) E.pisca = 2.2 + Math.random() * 3;
    olhos.forEach(o => { o.userData.palp.rotation.x = fech < 1 ? 0.75 : -0.25; o.userData.palp.scale.y = esc0 * (fech < 1 ? 1.25 : 1); });
    // lenço: anel em volta do pescoço, nó na frente (lado da barriga), pontas caindo
    const iL = Math.round(SEG * (0.3 * Ln / L)), rb = raio(0.3 * Ln / L) + 0.022;
    m4.makeBasis(S[iL], N[iL], tmp.copy(Tg[iL]).negate()); q.setFromRotationMatrix(m4);
    lenco.position.copy(P[iL]); lenco.quaternion.copy(q);
    anelLenco.scale.set(rb, rb, rb * 0.9);
    no.position.set(rb * 0.62, -rb * 0.8, 0);
    // triângulo no peito, pontas saindo do nó para baixo e para fora, folha do outro lado
    orientar(pontas[2], -0.2, -0.15, 1, 0, -1, 0); pontas[2].position.set(-rb * 0.15, -rb * 0.98, -0.02);
    orientar(pontas[0], 0.45, -0.3, 1, 0.4, -1, 0); pontas[0].position.copy(no.position);
    orientar(pontas[1], 0.05, -0.4, 1, 0.5, -1, 0); pontas[1].position.copy(no.position);
    orientar(folhaLenco, -0.8, -0.2, 0.7, -1, -0.3, 0); folhaLenco.position.set(-rb * 0.9, -rb * 0.35, 0);
    // pulinho
    if (st.pular) E.pulo = 1; E.pulo = Math.max(0, E.pulo - dt * 2.6);
    grupo.position.y = (grupo.userData.chao || 0) + 0.35 * Math.sin(Math.PI * (1 - E.pulo)) * (E.pulo > 0 ? 1 : 0);
  }
  atualizar(0.016, 0, {});
  return { grupo, atualizar, cabeca };
}
