{
/* ---------- utilidades ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const hoje = () => ymd(new Date());
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDias = (s, n) => { const t = pd(s); t.setDate(t.getDate() + n); return ymd(t); };
const diffDias = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
const semanaId = () => { const d = new Date(); const t = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7); return 'S' + ymd(t); };
const embaralhar = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const semTags = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };

const MUNDOS = window.MUNDOS || [];
const LICOES = [];
MUNDOS.forEach((m, mi) => m.licoes.forEach((l, li) => { l.mundo = mi; l.idx = li; LICOES.push(l); }));
const LMAP = Object.fromEntries(LICOES.map(l => [l.id, l]));
const PASSO = k => { const [lid, i] = k.split(':'); const l = LMAP[lid]; return l && l.passos[+i]; };
const PLANO_URL = window.PLANO_URL || '';

/* ---------- estado ---------- */
const KEY = 'trilha-python-v1';
const NOVO = () => ({ v: 1, xp: 0, passos: {}, licoes: {}, dias: {}, streak: { n: 0, ult: null, gelos: 1, melhor: 0 }, cards: {}, badges: {}, notas: {}, notasOk: {}, meta: 50, codigos: {}, st: { play: 0, desafios: 0, bugs: 0, rev: 0, revOk: 0, dicas: 0, sol: 0, metas: 0, perfeitas: 0 }, sem: { id: '', xp: 0 } });
let S = NOVO();
const fundir = o => { const n = NOVO(); const r = Object.assign(n, o || {}); r.st = Object.assign(NOVO().st, r.st || {}); r.streak = Object.assign(NOVO().streak, r.streak || {}); r.notas = Object.assign({}, r.notas || {}); r.notasOk = Object.assign({}, r.notasOk || {}); return r; };
try { const j = localStorage.getItem(KEY); if (j) S = fundir(JSON.parse(j)); } catch (e) { /* sem armazenamento */ }
let nuvemTimer = null;
function salvar() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ok */ }
  clearTimeout(nuvemTimer); nuvemTimer = setTimeout(enviarNuvem, 2500);
}

/* ---------- níveis, sequência, medalhas ---------- */
const NIVEIS = [[0, 'Ovo de jiboia'], [60, 'Formiga-cortadeira'], [160, 'Cupim engenheiro'], [320, 'Seriema'], [520, 'Tatu-bola'], [780, 'Tamanduá-bandeira'], [1100, 'Arara-canindé'], [1500, 'Lobo-guará'], [2000, 'Onça-pintada'], [2600, 'Jiboia mestra'], [3400, 'Lenda do Cerrado']];
function nivel(xp) {
  let i = 0; while (i + 1 < NIVEIS.length && xp >= NIVEIS[i + 1][0]) i++;
  const prox = NIVEIS[i + 1]; const base = NIVEIS[i][0];
  return { i, nome: NIVEIS[i][1], pct: prox ? Math.round((xp - base) / (prox[0] - base) * 100) : 100, falta: prox ? prox[0] - xp : 0, prox: prox ? prox[1] : null };
}
function streakAtual() {
  const st = S.streak; if (!st.ult) return { n: 0, risco: false };
  const g = diffDias(st.ult, hoje());
  if (g <= 0) return { n: st.n, risco: false, feito: true };
  if (g === 1) return { n: st.n, risco: true };
  return g - 1 <= st.gelos ? { n: st.n, risco: true, gelo: true } : { n: 0, risco: false };
}
function marcarDia() {
  const st = S.streak, d = hoje();
  if (st.ult === d) return;
  if (!st.ult) st.n = 1;
  else {
    const g = diffDias(st.ult, d);
    if (g === 1) st.n++;
    else if (g - 1 <= st.gelos) { st.gelos -= g - 1; st.n++; toast(`Pequi congelado usado: sua sequência de ${st.n - 1} ${st.n - 1 === 1 ? 'dia' : 'dias'} foi salva.`); }
    else st.n = 1;
  }
  st.ult = d;
  if (st.n % 7 === 0 && st.gelos < 2) { st.gelos++; toast('Você ganhou um pequi congelado: ele protege a sequência se você faltar um dia.'); }
  st.melhor = Math.max(st.melhor, st.n);
}
const mundoFeito = mi => MUNDOS[mi].licoes.every(l => S.licoes[l.id]);
const MEDALHAS = [
  ['primeira', 'Primeiro print', 'Concluiu a primeira lição.', () => Object.keys(S.licoes).length >= 1],
  ['desafio', 'Código aprovado', 'Passou no primeiro desafio com testes.', () => S.st.desafios >= 1],
  ['bugs', 'Caçador de bugs', 'Corrigiu 10 códigos que tinham falhado.', () => S.st.bugs >= 10],
  ['raiz', 'Raiz', 'Venceu um chefão sem dica nem solução.', () => !!S.badges.raiz],
  ['perfeita', 'Lição perfeita', 'Fez uma lição inteira sem errar.', () => S.st.perfeitas >= 1],
  ['s3', 'Três dias', 'Sequência de 3 dias.', () => S.streak.melhor >= 3],
  ['s7', 'Semana cheia', 'Sequência de 7 dias.', () => S.streak.melhor >= 7],
  ['s30', 'Hábito formado', 'Sequência de 30 dias.', () => S.streak.melhor >= 30],
  ['meta5', 'Constância', 'Bateu a meta diária 5 vezes.', () => S.st.metas >= 5],
  ['rev50', 'Memória de elefante', 'Fez 50 revisões espaçadas.', () => S.st.rev >= 50],
  ['caixa5', 'Gravado na memória', 'Levou um cartão até a última caixa de revisão.', () => Object.values(S.cards).some(c => c.cx >= 5)],
  ['play25', 'Exploradora do playground', 'Rodou 25 programas livres.', () => S.st.play >= 25],
  ['xp1000', 'Mil XP', 'Juntou 1000 XP.', () => S.xp >= 1000],
  ['metade', 'Meio caminho', 'Concluiu 5 mundos.', () => MUNDOS.filter((m, i) => mundoFeito(i)).length >= 5],
  ['formada', 'Jiboia formada', 'Concluiu a trilha inteira.', () => MUNDOS.length > 0 && MUNDOS.every((m, i) => mundoFeito(i))],
  ['notas4', 'Naturalista', 'Descobriu 4 notas de campo escondidas na ilha.', () => Object.keys(S.notas || {}).length >= 4],
  ['notas8', 'Cartógrafa da ilha', 'Descobriu todas as 8 notas de campo da ilha.', () => Object.keys(S.notas || {}).length >= 8]
];

const NOTAS_CAMPO = [
  { id: 'pier', pergunta: { q: "O que aparece ao rodar <code>import this</code>?", op: ["Um poema com os princípios do Python", "O conteúdo de um arquivo chamado this.py", "Um erro: o módulo this não existe"], certa: 0, explica: "O módulo this é um easter egg: ao ser importado, imprime o Zen of Python." }, local: 'Ponta do Píer', titulo: 'O Mar Aberto e o Zen do Python', pista: 'Caminhe até o final do píer de madeira, onde a canoa fica amarrada.', img: 'img/polaroids/livro-placa.webp', legenda: 'Píer oeste · brisa do mar',
    historia: 'Da ponta do píer só se vê o mar aberto, calmo e sem pressa — um bom lugar para lembrar que código bom é simples. No Python existe um poema secreto com 19 princípios chamado "Zen of Python": bonito é melhor que feio, simples é melhor que complexo.',
    code: 'import this' },
  { id: 'lago', pergunta: { q: "O que esse código imprime?", op: ["lua", "sol", "Um erro: falta uma variável auxiliar"], certa: 0, explica: "Do lado direito o Python monta a tupla (b, a) primeiro, depois desempacota: a recebe \"lua\"." }, local: 'Margem do Lago', titulo: 'Águas Calmas e a Troca Elegante', pista: 'Explore a margem do lago de água doce no norte da ilha.', img: 'img/polaroids/rio-tronco.webp', legenda: 'Lago azul · reflexo perfeito',
    historia: 'Enquanto outras linguagens precisam de uma variável auxiliar para trocar dois valores, o Python faz isso num gesto só usando desempacotamento de tuplas — tão limpo quanto a água do lago.',
    code: 'a, b = "sol", "lua"\na, b = b, a\nprint(a)' },
  { id: 'praia_so', pergunta: { q: "De onde veio o nome da linguagem?", op: ["Do grupo de comédia Monty Python", "Da cobra píton", "De uma sigla em inglês"], certa: 0, explica: "Guido queria um nome curto e divertido e era fã do Monty Python's Flying Circus." }, local: 'Praia das Conchas', titulo: 'Por que Python tem esse nome?', pista: 'Procure perto das conchas na praia sudoeste.', img: 'img/polaroids/campo-flores.webp', legenda: 'Areia clara · conchas raras',
    historia: 'Apesar de o mascote aqui ser uma jiboia, Guido van Rossum não batizou o Python por causa da cobra! Em 1989 ele assistia ao grupo de comédia britânico "Monty Python’s Flying Circus" e queria um nome curto e divertido.',
    code: 'criador = "Guido van Rossum"\nano = 1991  # primeira versão pública' },
  { id: 'praia_l', pergunta: { q: "O que esse código imprime?", op: ["True", "False", "SyntaxError"], certa: 0, explica: "O _ só serve para os humanos lerem melhor; para o Python, 1_000_000 é o mesmo número que 1000000." }, local: 'Areia Dourada Leste', titulo: 'O Segredo do Sublinhado _', pista: 'Siga pela faixa de areia no lado leste da ilha.', img: 'img/polaroids/fogueira.webp', legenda: 'Costa leste · maré baixa',
    historia: 'Contar zeros em números grandes cansa a vista. Desde o Python 3.6, você pode usar _ como separador visual em números — o Python ignora o sublinhado, mas humanos leem num piscar de olhos.',
    code: 'tesouro = 1_000_000\nprint(tesouro == 1000000)' },
  { id: 'centro', pergunta: { q: "O que <code>print(\"ilha\".upper())</code> mostra?", op: ["ILHA", "ilha", "Ilha"], certa: 0, explica: "upper() é um método do objeto texto: devolve uma cópia toda em maiúsculas." }, local: 'Clareira da Bússola', titulo: 'Tudo em Python é um Objeto', pista: 'Investigue a clareira bem no coração da ilha.', img: 'img/polaroids/lupa.webp', legenda: 'Centro da ilha · bússola',
    historia: 'Até um simples número inteiro carrega métodos dentro de si! Em Python, números, textos, listas e até funções são objetos com superpoderes prontos para inspeção.',
    code: 'print((42).bit_length())\nprint("ilha".upper())' },
  { id: 'bosque', pergunta: { q: "O que esse código imprime?", op: ["Todos são pares!", "Nada", "Um erro: else sem if"], certa: 0, explica: "Nenhum número é ímpar, então o break nunca roda, o laço termina inteiro e o else executa." }, local: 'Bosque dos Vagalumes', titulo: 'O else Secreto do for', pista: 'Adentre o bosque verde no lado oeste da ilha.', img: 'img/polaroids/bau-tesouro.webp', legenda: 'Bosque oeste · sombra fresca',
    historia: 'Poucos viajantes sabem: um laço for (ou while) em Python pode ter um bloco else! Ele roda somente quando o laço termina inteiro sem encontrar nenhum break.',
    code: 'for x in [2, 4, 6]:\n    if x % 2 == 1: break\nelse:\n    print("Todos são pares!")' },
  { id: 'mirante', pergunta: { q: "O que <code>\"jiboia\"[::-1]</code> devolve?", op: ["\"aiobij\"", "\"jiboia\"", "\"j\""], certa: 0, explica: "Passo -1 percorre o texto do fim para o começo." }, local: 'Mirante das Estrelas', titulo: 'Fatiamento Mágico [::-1]', pista: 'Suba até o mirante nordeste, perto dos coqueiros altos.', img: 'img/polaroids/barraca-noite.webp', legenda: 'Mirante · céu estrelado',
    historia: 'O fatiamento (slicing) aceita um terceiro número: o passo. Com passo -1, você percorre qualquer texto ou lista de trás para frente numa única expressão elegante.',
    code: 'palavra = "jiboia"\nprint(palavra[::-1])' },
  { id: 'sul', pergunta: { q: "Quantos espaços a PEP 8 recomenda por nível de recuo?", op: ["4", "2", "8"], certa: 0, explica: "Quatro espaços por nível: é o padrão que quase todo código Python segue." }, local: 'Pedra do Escoteiro', titulo: 'A Regra dos 4 Espaços (PEP 8)', pista: 'Caminhe até a ponta sul da ilha, perto das pedras.', img: 'img/polaroids/nascer-sol.webp', legenda: 'Costão sul · marco de pedra',
    historia: 'O guia oficial de estilo do Python se chama PEP 8. Ele recomenda 4 espaços por nível de recuo e nomes claros em snake_case: código é lido muito mais vezes do que é escrito.',
    code: 'passo_escoteiro = 4\n# legibilidade conta!' }
];
function checarMedalhas() {
  for (const [id, nome, , f] of MEDALHAS) if (!S.badges[id] && f()) { S.badges[id] = hoje(); toast(`Nova medalha: ${nome}`); }
}
function ganharXP(n, el) {
  if (n <= 0) return;
  const antes = nivel(S.xp).i, d = hoje();
  const dAntes = S.dias[d] || 0;
  S.xp += n; S.dias[d] = dAntes + n;
  const sid = semanaId(); if (S.sem.id !== sid) S.sem = { id: sid, xp: 0 }; S.sem.xp += n;
  marcarDia();
  if (dAntes < S.meta && S.dias[d] >= S.meta) { S.st.metas++; toast('Meta do dia batida. Bom trabalho!'); }
  checarMedalhas(); salvar(); cabecalho(); flutuar('+' + n + ' XP', el);
  const nv = nivel(S.xp); if (nv.i > antes) modalNivel(nv);
}
function flutuar(txt, el) {
  const r = el ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0 };
  const f = document.createElement('div'); f.className = 'xpfloat'; f.textContent = txt;
  f.style.left = (r.left + r.width / 2 - 30) + 'px'; f.style.top = (r.top - 10) + 'px';
  document.body.appendChild(f); setTimeout(() => f.remove(), 1200);
}
function confete(n) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('div'); c.className = 'confete'; const cores = ['#d97d24', '#f2b33d', '#6fdb98', '#f9f5ec', '#bc4d25', '#9fd46a'];
  c.innerHTML = Array.from({ length: n }, () => `<i style="left:${Math.random() * 100}%;background:${cores[Math.floor(Math.random() * cores.length)]};animation-duration:${1.8 + Math.random() * 2}s;animation-delay:${Math.random() * .6}s;transform:rotate(${Math.random() * 360}deg)"></i>`).join('');
  document.body.appendChild(c); setTimeout(() => c.remove(), 4800);
}
/* ---------- efeitos sonoros: sintetizados na hora com Web Audio (nenhum arquivo), respeitam o mudo 'trilha-som' ---------- */
const somLigado = () => { try { return localStorage.getItem('trilha-som') !== '0'; } catch (e) { return true; } };
const SFX = (() => {
  let ctx = null;
  const tom = (f, t, dur, tipo, vol, f2) => {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
  };
  const baque = (t, vol) => {
    const n = ctx.sampleRate * 0.12, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = 700; g.gain.value = vol; s.connect(f); f.connect(g); g.connect(ctx.destination); s.start(t);
  };
  const SONS = {
    acerto: t => { tom(660, t, 0.12, 'triangle', 0.09); tom(990, t + 0.08, 0.2, 'triangle', 0.08); },
    erro: t => { tom(230, t, 0.22, 'sine', 0.08, 150); },
    nota: t => { [784, 988, 1175, 1568].forEach((f, i) => tom(f, t + i * 0.07, 0.3, 'sine', 0.06)); },
    carimbo: t => { baque(t, 0.5); tom(140, t, 0.16, 'sine', 0.12, 70); },
    licao: t => { [523, 659, 784].forEach((f, i) => tom(f, t + i * 0.1, 0.28, 'triangle', 0.08)); tom(1047, t + 0.3, 0.5, 'triangle', 0.08); },
    nivel: t => { [523, 659, 784, 1047, 1319].forEach((f, i) => tom(f, t + i * 0.09, 0.42, 'triangle', 0.08)); baque(t + 0.45, 0.25); },
    clique: t => { tom(520, t, 0.05, 'sine', 0.04); }
  };
  return nome => {
    if (!somLigado() || !SONS[nome]) return;
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); SONS[nome](ctx.currentTime + 0.01); } catch (e) { /* sem áudio */ }
  };
})();
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; $('#toasts').appendChild(d); setTimeout(() => d.remove(), 4200); }
function modal(html) {
  const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div role="dialog" aria-modal="true">${html}<p><button class="btn pri" data-fechar>Continuar</button></p></div>`;
  const fechar = () => { removeEventListener('keydown', onEsc); m.remove(); };
  const onEsc = e => { if (e.key === 'Escape') { e.preventDefault(); fechar(); } };
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-fechar]')) fechar(); });
  addEventListener('keydown', onEsc);
  document.body.appendChild(m); $('[data-fechar]', m).focus();
}
function modalNivel(nv) { confete(90); SFX('nivel'); modal(`<img src="img/jiboia-comemorando.webp" alt="" style="width:110px;float:right;margin:-10px -6px 0 0"><div class="carimbo">${seloSVG('Nível ' + (nv.i + 1), nv.nome, '#d97d24')}</div><h2>Subiu de nível!</h2><p>Agora você é <b>${esc(nv.nome)}</b>.</p>`); }

/* ---------- desenhos ---------- */
function seloSVG(topo, nome, cor) {
  const n = esc(nome).slice(0, 22);
  return `<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="none" stroke="${cor}" stroke-width="4"/><circle cx="60" cy="60" r="47" fill="none" stroke="${cor}" stroke-width="2" stroke-dasharray="3 4"/><path d="M30 70c8-14 18 4 28-6s18-10 30-2" fill="none" stroke="${cor}" stroke-width="6" stroke-linecap="round"/><text x="60" y="44" text-anchor="middle" font-family="Fraunces,serif" font-weight="600" font-size="15" fill="${cor}">${esc(topo)}</text><text x="60" y="92" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="${n.length > 14 ? 9.5 : 11}" fill="${cor}">${n}</text></svg>`;
}
// distintivos ilustrados (recortados de fontes-arte/distintivos.jpg com ferramentas/recortar-adesivos.py), um por mundo
const DISTINTIVOS = ['d01-python', 'd02-trilha', 'd03-bussola', 'd04-caderno', 'd05-mochila', 'd06-chave', 'd07-lampiao', 'd08-lupa', 'd09-chapeu', 'd10-montanha', 'd13-dados', 'd14-testes'];
const FORMA_D = ['circ', 'quad', 'hex', 'esc', 'circ', 'esc', 'esc', 'los', 'hex', 'circ', 'circ', 'esc'];
const MEDALHA_IMG = { notas4: 'd11-binoculo', notas8: 'd12-fogueira' };
function patchForma(f, fill, stroke, dash) {
  const ds = dash ? ` stroke-dasharray="${dash}"` : '';
  if (f === 'tri') return `<path d="M60 10L112 104H8z" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"${ds}/>`;
  if (f === 'hex') return `<polygon points="60,6 106,32 106,88 60,114 14,88 14,32" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"${ds}/>`;
  if (f === 'quad') return `<rect x="12" y="12" width="96" height="96" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="4.5"${ds}/>`;
  if (f === 'esc') return `<path d="M18 14h84v50c0 24-18 40-42 50C36 104 18 88 18 64z" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"${ds}/>`;
  if (f === 'los') return `<polygon points="60,6 114,60 60,114 6,60" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"${ds}/>`;
  return `<circle cx="60" cy="60" r="52" fill="${fill}" stroke="${stroke}" stroke-width="4.5"${ds}/>`;
}
// estado: 'on' (costurado), 'dom' (costurado e dominado na revisão), 'esboco' (mundo começado), 'off' (intocado)
function distintivoHTML(i, estado) {
  if (estado === 'on' || estado === 'dom') return `<img class="dist-img" src="img/distintivos/${DISTINTIVOS[i % DISTINTIVOS.length]}.webp" alt="" width="96" height="96" loading="lazy">`;
  const f = FORMA_D[i % FORMA_D.length];
  const sombra = estado === 'esboco' ? `<img class="dist-img esboco" src="img/distintivos/${DISTINTIVOS[i % DISTINTIVOS.length]}.webp" alt="" loading="lazy">` : '';
  return `${sombra}<svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">${patchForma(f, estado === 'esboco' ? 'none' : '#e7dcc0', '#b7a582', '6 5')}${estado === 'esboco' ? '' : `<text x="60" y="67" text-anchor="middle" font-family="Fraunces,serif" font-weight="600" font-size="24" fill="#a49371">${i + 1}</text>`}</svg>`;
}
const distintivoSVG = (i, on) => distintivoHTML(i, on ? 'on' : 'off');
// domínio de um mundo: todos os cartões de revisão dele já passaram de 2 revisões certas (caixa 2+)
function dominioMundo(mi) {
  const ids = new Set(MUNDOS[mi].licoes.map(l => l.id));
  const cs = Object.entries(S.cards).filter(([k]) => ids.has(k.split(':')[0])).map(([, c]) => c);
  const ok = cs.filter(c => c.cx >= 2).length;
  return { total: cs.length, ok, feito: cs.length > 0 && ok === cs.length };
}
function medalhaSVG(i, on) {
  const cores = ['#bc4d25', '#2f8a5a', '#d97d24', '#5f8a2f'];
  const c = on ? cores[i % 4] : '#3c5a4a';
  return `<svg viewBox="0 0 52 52" aria-hidden="true"><path d="M16 2h8l4 12-8 2zM36 2h-8l-4 12 8 2z" fill="${on ? '#ffbf1c' : '#b9c2bb'}"/><circle cx="26" cy="32" r="18" fill="${c}"/><circle cx="26" cy="32" r="12.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/><path d="M19 33l5 5 9-11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="${on ? 1 : .5}"/></svg>`;
}

/* ---------- realce de código estático ---------- */
const KW = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'.split(' '));
const BI = new Set('print input len range int str float list dict set tuple sum min max sorted enumerate zip type open round abs isinstance super map filter any all bool reversed next iter'.split(' '));
function hl(code) {
  return String(code).replace(/(#.*$)|((?:\b[rRfFbB]{1,2})?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)|([&<>"'])/gm,
    (m, com, str, num, id) => com ? `<span class="c">${esc(m)}</span>` : str ? `<span class="s">${esc(m)}</span>` : num ? `<span class="n">${m}</span>` : id ? (KW.has(m) ? `<span class="k">${m}</span>` : BI.has(m) ? `<span class="b">${m}</span>` : m) : esc(m));
}
const blocoCodigo = c => `<pre class="codigo"><code>${hl(c)}</code></pre>`;

/* ---------- Python (Pyodide num Web Worker) ---------- */
const PYO = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/';
const PY = { w: null, pronto: false, falha: null, fila: [], atual: null, seq: 0 };
function statusPy(t, cls) { const e = $('#pystat'); if (!e) return; e.className = 'pystat ' + (cls || ''); $('span', e).textContent = t; }
function iniciarPy() {
  if (PY.w) return;
  const src = `import { loadPyodide } from ${JSON.stringify(PYO + 'pyodide.mjs')};
let rodar=null;
const pronto=loadPyodide({indexURL:${JSON.stringify(PYO)}}).then(py=>{py.runPython(${JSON.stringify(window.HARNESS || '')});rodar=py.globals.get('rodar');postMessage({tipo:'pronto'});return py;}).catch(e=>postMessage({tipo:'falha',erro:String(e&&e.message||e)}));
self.onmessage=async ev=>{const py=await pronto;const {id,job}=ev.data;try{if(py&&job.code&&/^\\s*(import|from)\\s/m.test(job.code))await py.loadPackagesFromImports(job.code);}catch(e){}if(!rodar){postMessage({tipo:'res',id,r:{erro:{tipo:'Python indisponível',msg:'O Python não carregou.'}}});return;}
try{postMessage({tipo:'res',id,r:JSON.parse(rodar(JSON.stringify(job)))});}catch(e){postMessage({tipo:'res',id,r:{erro:{tipo:'Erro interno',msg:String(e&&e.message||e)}}});}};`;
  try {
    PY.w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })), { type: 'module' });
  } catch (e) { PY.falha = String(e); statusPy('Python indisponível', 'off'); return; }
  statusPy(PY.falha === null && PY.jaCarregou ? 'Python: reiniciando…' : 'Python: carregando (só na 1ª vez é demorado)…');
  PY.w.onmessage = ev => {
    const m = ev.data;
    if (m.tipo === 'pronto') { PY.pronto = true; PY.jaCarregou = true; PY.falha = null; statusPy('Python pronto', 'on'); proximoPy(); }
    else if (m.tipo === 'falha') { PY.falha = m.erro; statusPy('Python não carregou', 'off'); for (const t of PY.fila.splice(0)) t.ok(falhaPy()); }
    else if (m.tipo === 'res' && PY.atual && PY.atual.id === m.id) { clearTimeout(PY.atual.timer); const t = PY.atual; PY.atual = null; t.ok(m.r); proximoPy(); }
  };
  PY.w.onerror = e => { e.preventDefault(); if (!PY.pronto) { PY.falha = e.message || 'erro ao iniciar'; statusPy('Python não carregou', 'off'); for (const t of PY.fila.splice(0)) t.ok(falhaPy()); } };
}
const falhaPy = () => ({ ok: false, testes: [], req: [], erro: { tipo: 'Python indisponível', msg: 'Não consegui carregar o Python neste navegador.', dica: 'Verifique a conexão e recarregue a página. As questões de múltipla escolha continuam funcionando.' } });
function py(job) {
  iniciarPy();
  if (PY.falha && !PY.w) return Promise.resolve(falhaPy());
  return new Promise(ok => { PY.fila.push({ job, ok, id: ++PY.seq }); proximoPy(); });
}
function proximoPy() {
  if (!PY.pronto || PY.atual || !PY.fila.length) return;
  const t = PY.fila.shift(); PY.atual = t;
  t.timer = setTimeout(() => {
    PY.w.terminate(); PY.w = null; PY.pronto = false; PY.atual = null;
    t.ok({ ok: false, testes: [], req: [], erro: { tipo: 'Tempo esgotado', msg: 'Tempo esgotado: o código rodou por mais de 8 segundos e foi interrompido.', dica: 'Quase sempre é um laço infinito: confira se a condição do while um dia fica falsa (a variável muda dentro do laço?).' } });
    iniciarPy();
  }, 8000);
  PY.w.postMessage({ id: t.id, job: t.job });
}
function mostrarSaida(el, r) {
  let h = r.saida ? esc(r.saida) : '';
  if (r.erro) h += `<span class="e">${esc(r.erro.msg)}${r.erro.linha ? ` (linha ${r.erro.linha})` : ''}</span>${r.erro.dica ? `<span class="d">${esc(r.erro.dica)}</span>` : ''}`;
  el.innerHTML = h || '<span class="mut">(nada foi impresso)</span>';
}

/* ---------- editor ---------- */
function criarEditor(ta, aoMudar, aoAtalho) {
  if (window.CodeMirror) {
    const cm = CodeMirror.fromTextArea(ta, {
      mode: 'python', lineNumbers: true, indentUnit: 4, tabSize: 4, indentWithTabs: false, matchBrackets: true, autoCloseBrackets: true, viewportMargin: Infinity,
      extraKeys: { Tab: c => c.somethingSelected() ? c.indentSelection('add') : c.replaceSelection('    '), 'Shift-Tab': c => c.indentSelection('subtract'), 'Ctrl-Enter': () => aoAtalho && aoAtalho(), 'Cmd-Enter': () => aoAtalho && aoAtalho() }
    });
    cm.on('change', () => aoMudar && aoMudar(cm.getValue()));
    let marca = null, marcaRx = null;
    const linha = n => { if (marcaRx != null) cm.removeLineClass(marcaRx, 'background', 'linha-rx'); marcaRx = null; if (n) { marcaRx = n - 1; cm.addLineClass(marcaRx, 'background', 'linha-rx'); cm.scrollIntoView({ line: marcaRx, ch: 0 }, 60); } };
    return { linha, get: () => cm.getValue(), set: v => cm.setValue(v), ins: t => { cm.replaceSelection(t); cm.focus(); }, erro: n => { if (marca != null) cm.removeLineClass(marca, 'background', 'linha-erro'); marca = null; if (n) { marca = n - 1; cm.addLineClass(marca, 'background', 'linha-erro'); } }, foco: () => cm.focus(), refresh: () => cm.refresh() };
  }
  ta.classList.add('edf'); ta.spellcheck = false;
  ta.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); } if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); aoAtalho && aoAtalho(); } });
  ta.addEventListener('input', () => aoMudar && aoMudar(ta.value));
  return { linha: () => {}, get: () => ta.value, set: v => { ta.value = v; }, ins: t => { ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, 'end'); ta.focus(); }, erro: () => {}, foco: () => ta.focus(), refresh: () => {} };
}
const SIMBOLOS = ['    ', ':', '(', ')', '"', "'", '[', ']', '{', '}', '=', '_', '#', '+', '-', '*', '/', '<', '>', ','];
const barraSimb = () => `<div class="simb" aria-label="Símbolos">${SIMBOLOS.map((s, i) => `<button type="button" data-s="${i}">${s === '    ' ? 'Tab' : esc(s)}</button>`).join('')}</div>`;

/* ---------- Raio-X: execução passo a passo (sys.settrace no harness) ---------- */
async function raioX(host, ed, code, stdin) {
  host.hidden = false; host.innerHTML = `<p class="mut" style="margin:0">${PY.pronto ? 'Gravando a execução linha por linha…' : 'Carregando o Python (só na primeira vez)…'}</p>`;
  const r = await py({ modo: 'tracar', code, stdin });
  if (!r.passos) { mostrarSaida(host, r); return; }
  const P = r.passos; let i = 0;
  host.innerHTML = `<div class="rx-bar"><b class="rx-tit">Raio-X</b><button type="button" class="btn lin" data-rx="-1" aria-label="Passo anterior">◀</button><input type="range" min="0" max="${P.length - 1}" value="0" aria-label="Escolher passo"><button type="button" class="btn lin" data-rx="1" aria-label="Próximo passo">▶</button><button type="button" class="btn lin rx-x" data-rx-x aria-label="Fechar o Raio-X">×</button></div>
    <p class="rx-info" aria-live="polite"></p><div class="rx-grid"><div><b>Variáveis</b><div class="rx-vars"></div></div><div><b>Saída até aqui</b><pre class="rx-out"></pre></div></div>
    ${r.cortado ? '<p class="mut" style="margin:6px 0 0">Mostrando só os primeiros 400 passos (laço longo ou infinito?).</p>' : ''}`;
  const rg = $('input[type=range]', host), info = $('.rx-info', host), vars = $('.rx-vars', host), out = $('.rx-out', host);
  const mostrar = () => {
    const p = P[i], ant = i > 0 && P[i - 1].f === p.f ? P[i - 1] : null;
    rg.value = String(i); ed.linha(p.l);
    const onde = p.f !== '<module>' ? ` · dentro de <code>${esc(p.f)}()</code>` : '';
    info.innerHTML = p.fim ? (r.erro ? `<span class="e">Parou com erro: ${esc(r.erro.msg)}${r.erro.linha ? ` (linha ${r.erro.linha})` : ''}</span>` : '<b>Fim do programa.</b> Estas são as variáveis no final.')
      : p.ret !== undefined ? `Passo ${i + 1} de ${P.length - 1} · <code>${esc(p.f)}()</code> devolve <code>${esc(p.ret)}</code>` : `Passo ${i + 1} de ${P.length - 1} · vai rodar a <b>linha ${p.l}</b>${onde}`;
    const ks = Object.keys(p.v);
    vars.innerHTML = ks.length ? `<table>${ks.map(k => `<tr class="${ant && ant.v[k] !== p.v[k] ? 'mudou' : ''}"><th>${esc(k)}</th><td>${esc(p.v[k])}</td></tr>`).join('')}</table>` : '<span class="mut">nenhuma ainda</span>';
    out.textContent = r.saida.slice(0, p.s) || ' ';
  };
  const ir = d => { i = Math.max(0, Math.min(P.length - 1, i + d)); mostrar(); };
  $$('[data-rx]', host).forEach(b => b.addEventListener('click', () => ir(+b.dataset.rx)));
  rg.addEventListener('input', () => { i = +rg.value; mostrar(); });
  $('[data-rx-x]', host).addEventListener('click', () => { host.hidden = true; host.innerHTML = ''; ed.linha(null); });
  host.addEventListener('keydown', e => { if (e.target === rg) return; if (e.key === 'ArrowRight') { e.preventDefault(); ir(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); ir(-1); } });
  mostrar(); $('[data-rx="1"]', host).focus();
}

/* ---------- tutora (IA) ---------- */
let SAMPLE = null;
async function perguntarJiboia(ctx, saida) {
  if (!SAMPLE) return;
  saida.hidden = false; saida.textContent = 'A Jiboia está pensando…';
  const prompt = `Você é a Jiboia, uma tutora de Python paciente para iniciantes brasileiros. Regras: NUNCA escreva a solução nem o código corrigido completo. Dê UMA dica socrática curta (no máximo 70 palavras): aponte onde olhar (linha ou conceito), explique o erro em linguagem simples e termine com uma pergunta que leve o aluno a descobrir sozinho. Português do Brasil, tom amigável, sem markdown.

ENUNCIADO:
${ctx.enunciado}

CÓDIGO DO ALUNO:
${ctx.codigo}

O QUE ACONTECEU AO TESTAR:
${ctx.resultado || '(ainda não testou)'}`;
  try {
    const r = await SAMPLE(prompt, { modelTier: 'quick', onText: ({ text }) => { saida.textContent = text; } });
    saida.textContent = r.text; S.st.dicas++; salvar();
  } catch (e) {
    if (e && e.code === 'not_granted') { SAMPLE = null; $$('[data-ia]').forEach(b => b.hidden = true); saida.textContent = 'A tutora com IA não está disponível aqui.'; }
    else saida.textContent = e && e.code === 'rate_limited' ? 'Muitas perguntas seguidas. Espere um pouco e tente de novo.' : 'A Jiboia não conseguiu responder agora. Tente de novo em instantes.';
  }
}

/* ---------- cabeçalho e rotas ---------- */
function marcarSomChip() { const b = $('#sSom'); if (!b) return; const on = somLigado(); b.classList.toggle('mudo', !on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
function cabecalho() {
  marcarSomChip();
  const st = streakAtual(), nv = nivel(S.xp);
  $('#sStreak').textContent = st.n; $('#sStreakU').textContent = st.n === 1 ? 'dia' : 'dias'; $('#sXp').textContent = S.xp.toLocaleString('pt-BR');
  $('#sNv').textContent = nv.nome; $('#sNvBar').style.width = nv.pct + '%';
  const due = cartoesDevidos().length, p = $('#nrev'); p.hidden = !due; p.textContent = due;
}
let VISTA = '', MUNDO_SEL = null, LIC = null, ORIGEM = 'mapa';
function rota() {
  const h = (location.hash || '#mapa').slice(1);
  const app = $('#app');
  if (LIC && !h.startsWith('licao-')) LIC = null;
  if (h.startsWith('licao-') && (VISTA === 'mapa' || VISTA === 'ilha')) ORIGEM = VISTA;
  VISTA = h.startsWith('licao-') ? 'licao' : h === 'diario' ? 'conquistas' : (['mapa', 'ilha', 'revisao', 'playground', 'ranking', 'conquistas', 'plano'].includes(h) ? h : 'mapa');
  $$('.abas a').forEach(a => a.toggleAttribute('aria-current', a.dataset.v === VISTA) || a.removeAttribute('aria-current'));
  $$('.abas a').forEach(a => { if (a.dataset.v === VISTA || (VISTA === 'ilha' && a.dataset.v === 'mapa')) a.setAttribute('aria-current', 'page'); });
  pararHome(); window.scrollTo(0, 0);
  document.body.classList.toggle('modo-ilha', VISTA === 'ilha');
  app.className = VISTA === 'mapa' || VISTA === 'ilha' ? '' : 'band';
  if (VISTA === 'licao') { const l = LMAP[h.slice(6)]; if (!l) { location.hash = '#mapa'; return; } abrirLicao(l, app); }
  else ({ mapa: vMapa, ilha: vIlha, revisao: vRevisao, playground: vPlay, ranking: vRanking, conquistas: vConquistas, plano: vPlano })[VISTA](app);
  cabecalho();
}
try { history.scrollRestoration = 'manual'; } catch (e) { /* ok */ }

/* ---------- MAPA ---------- */
function proximaLicao() { return LICOES.find(l => !S.licoes[l.id]) || null; }
function mundoAtual() { const i = MUNDOS.findIndex((m, k) => !mundoFeito(k)); return i < 0 ? MUNDOS.length : i; }
function vMapa(app) {
  const prox = proximaLicao(), st = streakAtual(), xpHoje = S.dias[hoje()] || 0, due = cartoesDevidos().length;
  if (MUNDO_SEL == null) MUNDO_SEL = Math.min(mundoAtual(), MUNDOS.length - 1);
  const pct = Math.min(1, xpHoje / S.meta), R = 26, C = 2 * Math.PI * R;
  const nLic = Object.keys(S.licoes).length, cur = mundoAtual(), nv = nivel(S.xp);
  const pctIlha = Math.round(nLic / Math.max(1, LICOES.length) * 100), nNotas = Object.keys(S.notas || {}).length;
  app.innerHTML = `<section class="ilha-hero" id="hero">
    <div class="mapa3d" id="mapa3d" role="img" aria-label="Ilha da trilha no mar, com ${MUNDOS.length} estações e ${pctIlha}% explorada"></div>
    <div class="ih-txt">
      <h1>${nLic ? 'Sua expedição está avançando' : 'Uma ilha inteira para explorar com Python'}</h1>
      <p class="sub">${nLic ? `${pctIlha}% da ilha desbravada · ${nNotas}/${NOTAS_CAMPO.length} notas no diário. ${st.feito ? 'Hoje já está contando.' : 'Uma lição hoje mantém a sequência viva.'}` : `Cada lição desbrava a névoa e acende seu acampamento na ilha. ${MUNDOS.length} mundos, do primeiro <code>print</code> até bancos de dados e testes, com Python de verdade no navegador.`}</p>
      <div class="hero-cta"><img src="img/jiboia-explicando.webp" alt=""><small>${prox ? 'Próxima expedição · ' + esc(MUNDOS[prox.mundo].nome) : 'Ilha desbravada'}</small><b>${prox ? esc(prox.titulo) : 'Você explorou todos os mundos!'}</b>
        ${prox ? `<a class="btn pri" href="#licao-${prox.id}">${nLic ? 'Continuar' : 'Começar'} · ${prox.min || 8} min</a>` : '<a class="btn pri" href="#conquistas">Abrir Diário</a>'}</div>
      <div class="ih-sel" id="ihSel"></div>
    </div>
    <div class="ih-leg"><button type="button" class="ih-hora" data-hora title="Clique para alternar o horário da ilha"></button><span>${pctIlha}% explorada · ${nNotas}/${NOTAS_CAMPO.length} notas</span><button type="button" class="ih-explorar" data-explorar>Explorar a ilha <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
  </section>
  <div class="band" id="trilha"><div class="wrap">
  <div class="hojef surge">
    <div class="card meta"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${R}" fill="none" stroke="#ffffff14" stroke-width="8"/><circle cx="32" cy="32" r="${R}" fill="none" stroke="var(--sav)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C * pct} ${C}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" fill="var(--ink)" style="font:600 15px Fraunces,serif">${Math.round(pct * 100)}%</text></svg>
      <div><span class="kicker">Meta de hoje</span><b>${xpHoje} / ${S.meta} XP</b><label class="sr" for="selMeta">Ritmo diário</label><select id="selMeta"><option value="30">Leve · 30 XP</option><option value="50">Normal · 50 XP</option><option value="100">Intenso · 100 XP</option><option value="150">Férias turbo · 150 XP</option></select></div></div>
    <div class="card"><span class="kicker">Sequência</span><div class="grande-n" style="margin:4px 0">${st.n} ${st.n === 1 ? 'dia seguido' : 'dias seguidos'}</div><p class="mut" style="margin:0">${st.feito ? 'Hoje já conta. Volte amanhã!' : st.risco ? 'Estude hoje para manter a sequência.' : 'Faça uma lição para começar.'} Pequis congelados: <b style="color:var(--ink)">${S.streak.gelos}</b></p></div>
    <div class="card"><span class="kicker">Nível · ${esc(nv.nome)}</span><div class="grande-n" style="margin:4px 0">${S.xp.toLocaleString('pt-BR')} XP</div><div class="barra" style="margin:8px 0 12px"><i style="width:${nv.pct}%;background:linear-gradient(90deg,var(--ouro),var(--sav))"></i></div>
      <a class="btn ${due ? 'pri' : 'lin'}" style="width:100%" href="#revisao">${due ? `Revisar ${due} ${due === 1 ? 'cartão' : 'cartões'}` : 'Nada para revisar hoje'}</a></div>
  </div>
  <div class="grade2 surge"><section class="card" id="painel"></section><div class="col"><aside class="card" id="semana"></aside><aside class="card vids" id="vids"></aside></div></div></div></div>`;
  $('#selMeta').value = String(S.meta);
  $('#selMeta').addEventListener('change', e => { S.meta = +e.target.value; salvar(); vMapa(app); });
  montar3D({ aoClicar: k => { MUNDO_SEL = k; painelMundo(); selHero(); }, aoAbrir: e => abrirIlha(e) });
  $('[data-explorar]').addEventListener('click', e => abrirIlha(e));
  $('[data-hora]').addEventListener('click', () => { if (FL && FL.ciclarHora) FL.ciclarHora(); });
  painelMundo(); semanaHTML(); selHero(); iniciarHero();
}
function selHero() {
  const box = $('#ihSel'); if (!box) return;
  const m = MUNDOS[MUNDO_SEL], f = m.licoes.filter(l => S.licoes[l.id]).length;
  box.innerHTML = `<div><small>Mundo ${MUNDO_SEL + 1} · ${f}/${m.licoes.length} lições</small><b>${esc(m.nome)}</b></div><button type="button" class="btn lin" data-ver-mundo>Ver lições</button>`;
  $('[data-ver-mundo]', box).addEventListener('click', () => $('#painel').scrollIntoView({ behavior: 'smooth', block: 'start' }));
}
/* ---------- rolagem: a ilha gira, o texto sobe, os cartões surgem ---------- */
let HERO_RAF = 0, HERO_SCROLL = null, FL = null, OBS_SURGE = null;
function iniciarHero() {
  const h = $('#hero'); if (!h) return;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, txt = $('.ih-txt', h);
  let ult = -1;
  const atualizar = () => {
    HERO_RAF = 0;
    const y = window.scrollY;
    if (y === ult) return;
    ult = y; const p = Math.min(1, Math.max(0, y / Math.max(1, h.offsetHeight)));
    if (FL && FL.rolar) FL.rolar(calmo ? 0 : p);
    if (!calmo) { txt.style.transform = `translateY(${(-p * 60).toFixed(1)}px)`; txt.style.opacity = Math.max(0, 1 - p * 1.6).toFixed(3); }
  };
  HERO_SCROLL = () => { if (!HERO_RAF) HERO_RAF = requestAnimationFrame(atualizar); };
  addEventListener('scroll', HERO_SCROLL, { passive: true });
  atualizar();
  OBS_SURGE = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); OBS_SURGE.unobserve(e.target); } }), { threshold: 0.12 });
  $$('.surge').forEach(x => OBS_SURGE.observe(x));
}
function pararHome() {
  cancelAnimationFrame(HERO_RAF); HERO_RAF = 0;
  if (HERO_SCROLL) { removeEventListener('scroll', HERO_SCROLL); HERO_SCROLL = null; }
  if (OBS_SURGE) { OBS_SURGE.disconnect(); OBS_SURGE = null; }
  if (ILHA_ESC) { removeEventListener('keydown', ILHA_ESC); ILHA_ESC = null; }
  if (FL) { try { FL.destruir(); } catch (e) { /* ok */ } FL = null; }
}
/* ---------- ilha 3D ---------- */
function dados3D() {
  return {
    mundos: MUNDOS.map((m, i) => ({ nome: m.nome, curto: m.curto || m.nome, feito: mundoFeito(i), licoes: m.licoes.map(l => !!S.licoes[l.id]), boss: m.licoes.map(l => !!l.boss) })),
    atual: mundoAtual(), sel: MUNDO_SEL, notas: S.notas || {},
    aoNascer: n => toast(n === 1 ? 'Novo lampião aceso no seu acampamento!' : `${n} novos marcos de expedição apareceram na ilha!`)
  };
}
function montar3D(op) {
  const el = $('#mapa3d'); if (!el) return;
  const plano2D = () => { if (!document.body.contains(el)) return; const h = $('#hero'); if (h) h.classList.add('sem3d'); el.className = 'mapa'; el.id = 'mapa'; el.textContent = ''; desenharMapa(); };
  const tentar = () => {
    if (!document.body.contains(el) || FL) return;
    try { FL = window.Floresta.montar(el, dados3D(), op); window.ILHA3D = FL; }
    catch (e) { FL = null; plano2D(); }
  };
  if (window.Floresta) return tentar();
  let feito = false;
  window.addEventListener('floresta-pronta', () => { feito = true; tentar(); }, { once: true });
  setTimeout(() => { if (!feito && !window.Floresta) plano2D(); }, 9000);
}
/* ---------- tela da ilha ---------- */
function abrirIlha(e) {
  const el = $('#mapa3d');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !el.animate) { location.hash = '#ilha'; return; }
  const r = el.getBoundingClientRect(), ox = e && e.clientX != null && e.clientX > 0 ? e.clientX - r.left : r.width * 0.66, oy = e && e.clientY > 0 ? e.clientY - r.top : r.height * 0.55;
  el.style.transformOrigin = ox + 'px ' + oy + 'px';
  const txt = $('.ih-txt'); if (txt) txt.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
  el.animate([{ transform: 'scale(1)', opacity: 1, filter: 'blur(0)' }, { transform: 'scale(2.6)', opacity: 0, filter: 'blur(3px)' }], { duration: 520, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' })
    .finished.then(() => { location.hash = '#ilha'; }, () => { location.hash = '#ilha'; });
}
let ILHA_K = -1, ILHA_ESC = null;
function proxDoMundo(k) { return MUNDOS[k].licoes.find(l => !S.licoes[l.id]) || null; }
function vIlha(app) {
  if (MUNDO_SEL == null) MUNDO_SEL = Math.min(mundoAtual(), MUNDOS.length - 1);
  const nLic = Object.keys(S.licoes).length, pctIlha = Math.round(nLic / Math.max(1, LICOES.length) * 100), nNotas = Object.keys(S.notas || {}).length, toque = matchMedia('(pointer: coarse)').matches;
  app.innerHTML = `<section class="ilha-tela">
    <div class="mapa3d cheia" id="mapa3d" role="application" aria-label="Ilha da trilha. Use W A S D ou as setas para mover a jiboia e Enter para entrar numa estação."></div>
    <div class="it-topo">
      <a class="btn it-btn" href="#mapa" aria-label="Voltar para o início"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H5M9 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Voltar</span></a>
      <div class="it-tit"><b>Ilha das jiboias</b><small><button type="button" class="ih-hora it-hora" data-hora title="Clique para alternar o horário da ilha"></button><span class="it-arv"> · ${pctIlha}% explorada</span></small></div>
      <a class="btn it-btn it-diario" href="#conquistas" title="Abrir Diário de Campo"><span>Diário</span> <b id="itNotas">${nNotas}/${NOTAS_CAMPO.length}</b></a>
      <select class="it-ir" id="itIr" aria-label="Ir rápido para um mundo">${MUNDOS.map((m, i) => `<option value="${i}">${i + 1}. ${esc(m.curto || m.nome)}${mundoFeito(i) ? ' ✓' : ''}</option>`).join('')}</select>
      <div class="it-zoom"><button type="button" class="btn it-btn it-ico" data-clima aria-label="Alternar chuva" title="Alternar sol e chuva"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 15a4 4 0 0 1 .6-7.95A5.5 5.5 0 0 1 18 9a3.5 3.5 0 0 1-.5 6.97H7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 19l-1 2M13 19l-1 2M17 19l-1 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><button type="button" class="btn it-btn it-ico" data-som aria-label="Som ambiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="som-on" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="som-off" d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><button type="button" class="btn it-btn it-ico" data-leve aria-label="Modo leve" title="Modo leve: desliga efeitos para rodar liso em computador ou celular mais fraco"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button><button type="button" class="btn it-btn" data-z="0.8" aria-label="Aproximar">+</button><button type="button" class="btn it-btn" data-z="1.25" aria-label="Afastar">−</button></div>
    </div>
    <p class="it-dica">${toque ? 'Toque no chão para explorar · procure as cadernetas escondidas · pinça para zoom' : '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> explorar · <kbd>Q</kbd><kbd>E</kbd> girar · procure as cadernetas escondidas · <kbd>Enter</kbd> entra na estação'}</p>
    <div class="it-card" id="itCard" aria-live="polite"></div>
    <aside class="it-gaveta" id="itGaveta" hidden><button type="button" class="btn it-btn it-fecha" data-fecha aria-label="Fechar">×</button><section id="painel"></section><aside id="vids" class="vids"></aside></aside>
  </section>`;
  $$('[data-z]', app).forEach(b => b.addEventListener('click', () => FL && FL.zoom && FL.zoom(+b.dataset.z)));
  $('[data-hora]', app).addEventListener('click', () => { if (FL && FL.ciclarHora) FL.ciclarHora(); });
  const bSom = $('[data-som]', app), marcaSom = on => { bSom.setAttribute('aria-pressed', on ? 'true' : 'false'); bSom.title = on ? 'Silenciar o som ambiente' : 'Ligar o som ambiente'; bSom.classList.toggle('mudo', !on); };
  marcaSom((() => { try { return localStorage.getItem('trilha-som') !== '0'; } catch (e) { return true; } })());
  bSom.addEventListener('click', () => { if (FL && FL.som) { marcaSom(FL.som()); marcarSomChip(); } });
  const bLeve = $('[data-leve]', app), marcaLeve = q => { const on = q && q.pref === 'leve'; bLeve.setAttribute('aria-pressed', on ? 'true' : 'false'); bLeve.classList.toggle('ativo', on); };
  marcaLeve({ pref: (() => { try { return localStorage.getItem('trilha-qualidade') || 'auto'; } catch (e) { return 'auto'; } })() });
  bLeve.addEventListener('click', () => { if (!FL || !FL.qualidade) return; const q = FL.qualidade(FL.qualidade().pref === 'leve' ? 'auto' : 'leve'); marcaLeve(q); toast(q.pref === 'leve' ? 'Modo leve ligado: menos efeitos, mais fluidez.' : 'Qualidade automática de volta.'); });
  $('[data-clima]', app).addEventListener('click', () => { if (FL && FL.clima) { const r = FL.clima(); toast(r.chuva ? 'Começou a chover na ilha 🌧' : 'O sol voltou ☀'); } });
  const selIr = $('#itIr', app); selIr.value = String(MUNDO_SEL);
  selIr.addEventListener('change', e => { const k = +e.target.value; MUNDO_SEL = k; if (FL && FL.irPara) FL.irPara(k, true); e.target.blur(); });
  const fecharGaveta = () => { const g = $('#itGaveta'); if (g && !g.hidden) g.hidden = true; };
  $('[data-fecha]', app).addEventListener('click', fecharGaveta);
  $('#mapa3d', app).addEventListener('pointerdown', fecharGaveta);
  ILHA_ESC = e => { if (e.key === 'Escape') fecharGaveta(); };
  addEventListener('keydown', ILHA_ESC);
  ILHA_K = -1; cartaoIlha();
  montar3D({ modo: 'cheia', aoClicar: k => { MUNDO_SEL = k; selIr.value = String(k); }, aoPerto: k => { ILHA_K = k; if (k >= 0) { MUNDO_SEL = k; selIr.value = String(k); } cartaoIlha(); }, aoEntrar: k => entrarMundo(k), aoSegredo: id => descobrirNota(id) });
  // mundo recém-concluído: fogos na estação e a jiboia segue para o próximo trecho
  let festa = null; try { festa = sessionStorage.getItem('trilha-festa'); sessionStorage.removeItem('trilha-festa'); } catch (e) { /* ok */ }
  if (festa != null) setTimeout(() => { if (!FL || !FL.festa) return; const k = +festa; FL.festa(k); SFX('nivel'); const nx = k + 1 < MUNDOS.length ? k + 1 : -1; if (nx >= 0) { setTimeout(() => { MUNDO_SEL = nx; selIr.value = String(nx); FL.irPara(nx); toast(`Novo trecho aberto: ${MUNDOS[nx].nome}. A jiboia já está a caminho!`); }, 2600); } }, 1400);
}
let DIARIO_IDX = 0;
function descobrirNota(id) {
  const nota = NOTAS_CAMPO.find(n => n.id === id); if (!nota) return;
  const nova = !S.notas[id];
  if (nova) { S.notas[id] = hoje(); ganharXP(5); confete(40); SFX('nota'); }
  const b = $('#itNotas'); if (b) b.textContent = `${Object.keys(S.notas).length}/${NOTAS_CAMPO.length}`;
  DIARIO_IDX = NOTAS_CAMPO.indexOf(nota);
  modal(`<div class="nota-modal"><span class="tag-papel">${nova ? 'Nova nota de campo · +5 XP' : 'Nota de campo'}</span>
    <div class="polaroid"><span class="fita f1"></span><span class="fita f2"></span><img src="${esc(nota.img)}" alt=""><em>${esc(nota.legenda)}</em></div>
    <h3>${esc(nota.titulo)}</h3><p class="nota-txt">${esc(nota.historia)}</p>${blocoCodigo(nota.code)}
    <div class="decifra" data-decifra></div>
    <p class="nota-acoes"><button type="button" class="btn lin" data-testar>Testar no Playground</button><a class="btn lin" href="#conquistas" data-fechar>Ver no Diário</a></p></div>`);
  const m = $$('.modal').pop(); if (!m) return;
  decifrar(nota, $('[data-decifra]', m));
  $('[data-testar]', m).addEventListener('click', () => testarNota(nota));
}
// mini-desafio da nota: decifrar o código vale +15 XP e um lacre de cera no Diário
function decifrar(nota, box) {
  if (!box || !nota.pergunta) return;
  const P = nota.pergunta, feita = S.notasOk && S.notasOk[nota.id];
  const gira = nota.id.length % P.op.length, ordem = P.op.map((_, i) => (i + gira) % P.op.length); // a certa não fica sempre em primeiro
  if (feita) { box.innerHTML = `<div class="decifrada"><img src="img/colagem/lacre.webp" alt=""><span><b>Nota decifrada.</b> ${esc(P.explica)}</span></div>`; return; }
  box.innerHTML = `<p class="decifra-q"><b>Decifre a nota:</b> ${P.q}</p><div class="decifra-op">${ordem.map(i => `<button type="button" class="btn lin" data-op="${i}">${esc(P.op[i])}</button>`).join('')}</div><p class="decifra-fb" aria-live="polite"></p>`;
  $$('[data-op]', box).forEach(bt => bt.addEventListener('click', () => {
    const i = +bt.dataset.op, fb = $('.decifra-fb', box);
    if (i === P.certa) {
      S.notasOk = S.notasOk || {}; S.notasOk[nota.id] = hoje(); ganharXP(15, bt); confete(40); salvar(); SFX('carimbo');
      decifrar(nota, box);
    } else { SFX('erro'); bt.disabled = true; bt.classList.add('errou'); fb.textContent = 'Ainda não. Leia o código de novo com calma (ou teste no Playground) e tente outra opção.'; }
  }));
}
function testarNota(nota) {
  S.codigos['pg-nota'] = nota.code; abaPg('pg-nota'); salvar(); toast('A nota abriu numa aba própria do Playground. Seus rascunhos continuam intactos.');
  $$('.modal').forEach(m => m.remove());
  location.hash = '#playground';
}
function cartaoIlha() {
  const c = $('#itCard'); if (!c) return;
  const k = ILHA_K;
  if (k < 0) { c.className = 'it-card vazio'; c.innerHTML = '<img src="img/rosto-pensativo.webp" alt=""><span>Leve a jiboia até uma placa para entrar no mundo.</span>'; return; }
  const m = MUNDOS[k], f = m.licoes.filter(l => S.licoes[l.id]).length, p = proxDoMundo(k);
  c.className = 'it-card';
  c.innerHTML = `<img src="img/${f === m.licoes.length ? 'rosto-confiante' : 'rosto-animado'}.webp" alt=""><div class="it-info"><small>Mundo ${k + 1} · ${f}/${m.licoes.length} lições</small><b>${esc(m.nome)}</b><div class="barra"><i style="width:${f / m.licoes.length * 100}%"></i></div></div>
    <div class="it-acoes">${p ? `<a class="btn pri" href="#licao-${p.id}">${f ? 'Continuar' : 'Começar'}: ${esc(p.titulo)}</a>` : '<span class="it-ok">Mundo concluído</span>'}<button type="button" class="btn lin" data-licoes>Ver lições</button></div>`;
  $('[data-licoes]', c).addEventListener('click', () => abrirGaveta(k));
}
function abrirGaveta(k) { MUNDO_SEL = k; const g = $('#itGaveta'); if (!g) return; g.hidden = false; painelMundo(); }
function entrarMundo(k) { const p = proxDoMundo(k); if (p) location.hash = '#licao-' + p.id; else abrirGaveta(k); }
function semanaHTML() {
  const box = $('#semana'); if (!box) return;
  const d0 = pd(semanaId().slice(1)), nomes = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'];
  const dias = nomes.map((n, i) => { const d = new Date(d0); d.setDate(d0.getDate() + i); const k = ymd(d); return { n, k, xp: S.dias[k] || 0 }; });
  const mx = Math.max(S.meta, ...dias.map(d => d.xp)), tot = dias.reduce((a, d) => a + d.xp, 0);
  box.innerHTML = `<div class="mhead"><h3>Sua semana</h3><b style="font-variant-numeric:tabular-nums">${tot} XP</b></div>
  <div class="semana" role="img" aria-label="XP por dia nesta semana: ${dias.map(d => d.n + ' ' + d.xp).join(', ')}">${dias.map(d => `<div class="${d.k === hoje() ? 'hj' : ''}"><i style="height:${Math.max(3, d.xp / mx * 100)}%" title="${d.xp} XP"></i>${d.n}</div>`).join('')}</div>`;
}
let roMapa = null;
function desenharMapa() {
  const box = $('#mapa'); if (!box) return;
  if (!roMapa) { roMapa = new ResizeObserver(() => { if ($('#mapa')) desenharMapa(); }); }
  roMapa.disconnect(); roMapa.observe(box);
  const W = box.clientWidth; if (!W) return;
  if (box.dataset.w == W && box.dataset.v == S.xp + ':' + MUNDO_SEL) return;
  box.dataset.w = W; box.dataset.v = S.xp + ':' + MUNDO_SEL;
  const N = MUNDOS.length, cols = W >= 1000 ? 5 : W >= 720 ? 4 : W >= 470 ? 3 : 2;
  const rows = Math.ceil(N / cols), rowH = W < 470 ? 150 : 165, top = W < 470 ? 92 : 118, px = W < 470 ? 56 : 86;
  const H = top + rows * rowH + 12; box.style.height = H + 'px';
  const pts = [];
  for (let k = 0; k < N; k++) { const r = Math.floor(k / cols); let c = k % cols; if (r % 2) c = cols - 1 - c; pts.push([cols > 1 ? px + c * (W - 2 * px) / (cols - 1) : W / 2, top + r * rowH + rowH * 0.42]); }
  let d = `M${Math.max(10, pts[0][0] - 70)} ${pts[0][1] + 26} Q${pts[0][0] - 34} ${pts[0][1] + 28} ${pts[0][0]} ${pts[0][1]}`;
  const parc = [d];
  for (let k = 1; k < N; k++) {
    const [x0, y0] = pts[k - 1], [x1, y1] = pts[k];
    if (Math.abs(y0 - y1) < 1) d += ` Q${(x0 + x1) / 2} ${y0 + (k % 2 ? 24 : -24)} ${x1} ${y1}`;
    else { const cx = x0 + (x0 > W / 2 ? 1 : -1) * (px - 12); d += ` C${cx} ${y0} ${cx} ${y1} ${x1} ${y1}`; }
    parc.push(d);
  }
  // sementes de decoração
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const deco = [], tipos = ['arv', 'ipe', 'arv', 'cupim', 'buriti', 'arv', 'ipe'];
  for (let r = 0; r <= rows; r++) {
    const yb = top + r * rowH + (r === rows ? -22 : -14);
    for (let x = px + 20; x < W - px - 10; x += 46 + rnd() * 50) {
      if (pts.some(p => Math.abs(p[0] - x) < 62 && Math.abs(p[1] - yb) < rowH * 0.75)) continue;
      if (r === 0) continue;
      deco.push([tipos[Math.floor(rnd() * tipos.length)], x, yb, 0.75 + rnd() * 0.45]);
    }
  }
  const capim = []; for (let i = 0; i < W / 18; i++) capim.push([rnd() * W, top + 12 + rnd() * (H - top - 20)]);
  const cur = mundoAtual();
  const fr = cur < N ? MUNDOS[cur].licoes.filter(l => S.licoes[l.id]).length / MUNDOS[cur].licoes.length : 0;
  const mesas = [];
  for (let x = -40, i = 0; x < W + 40; i++) { const w = 90 + rnd() * 160, h = 22 + rnd() * 34; mesas.push(`M${x} ${top - 8} L${x + 18} ${top - 8 - h} L${x + w - 18} ${top - 8 - h} L${x + w} ${top - 8}Z`); x += w * 0.8; }
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Trilha com ${N} estações; a jiboia está no mundo ${Math.min(cur + 1, N)}">
  <defs>
    <linearGradient id="gceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient>
    <linearGradient id="gsolo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--solo2)"/><stop offset=".35" stop-color="var(--solo1)"/></linearGradient>
    <g id="arv"><path d="M0 0c-2-10 3-14 0-22s4-12 8-16" fill="none" stroke="#5b3a1e" stroke-width="4" stroke-linecap="round"/><path d="M1-14c-6-4-11-2-14-6" stroke="#5b3a1e" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="9" cy="-40" rx="17" ry="10" fill="#4f7d31"/><ellipse cx="-12" cy="-24" rx="10" ry="7" fill="#5e8f38"/><ellipse cx="13" cy="-43" rx="10" ry="5" fill="#86b14f"/><ellipse cx="0" cy="1" rx="13" ry="3" fill="#0002"/></g>
    <g id="ipe"><path d="M0 0c1-12-2-20 1-30" fill="none" stroke="#5b3a1e" stroke-width="4" stroke-linecap="round"/><circle cx="-8" cy="-34" r="11" fill="#f2a900"/><circle cx="8" cy="-36" r="12" fill="#ffbf1c"/><circle cx="0" cy="-46" r="10" fill="#ffd25e"/><ellipse cx="0" cy="1" rx="12" ry="3" fill="#0002"/></g>
    <g id="buriti"><path d="M0 0V-44" stroke="#6d5130" stroke-width="4"/><g stroke="#2f7a3a" stroke-width="3" stroke-linecap="round"><path d="M0-44l-18-6M0-44l-14-16M0-44l0-20M0-44l14-16M0-44l18-6M0-44l-20 4M0-44l20 4"/></g><ellipse cx="0" cy="1" rx="10" ry="3" fill="#0002"/></g>
    <g id="cupim"><path d="M-14 0c0-14 4-28 12-30s10 12 14 30z" fill="#b5562e"/><path d="M-2-30c8 2 10 12 14 30H4c0-14-2-24-6-30z" fill="#8f3518"/><ellipse cx="0" cy="1" rx="15" ry="3" fill="#0002"/></g>
  </defs>
  <rect width="${W}" height="${top}" fill="url(#gceu)"/>
  <circle cx="${W - 70}" cy="${top * 0.38}" r="20" fill="light-dark(#fff3b0,#f1f1e6)" opacity=".95"/>
  <path d="${mesas.join('')}" fill="var(--chap2)"/><path d="M0 ${top - 8} H${W} V${top + 4} H0Z" fill="var(--chap)"/>
  <rect y="${top}" width="${W}" height="${H - top}" fill="url(#gsolo)"/>
  <g stroke="#a08a3c" stroke-width="1.6" stroke-linecap="round" opacity=".55">${capim.map(([x, y]) => `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l-3-7M${x.toFixed(1)} ${y.toFixed(1)}l0-9M${x.toFixed(1)} ${y.toFixed(1)}l3-7"/>`).join('')}</g>
  ${deco.map(([t, x, y, sc]) => `<use href="#${t}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc.toFixed(2)})"/>`).join('')}
  <path id="trilhaPath" d="${d}" fill="none" stroke="var(--trilha)" stroke-width="20" stroke-linecap="round" opacity=".9"/>
  <path d="${d}" fill="none" stroke="var(--terra)" stroke-width="2.5" stroke-dasharray="2 12" stroke-linecap="round" opacity=".55"/>
  <g id="cobra"></g>
  ${pts.map(([x, y], k) => {
    const feito = mundoFeito(k), atual = k === cur, sel = k === MUNDO_SEL;
    const fill = feito ? 'var(--ipe)' : atual ? '#fff' : 'light-dark(#efe6cf,#2c3b2e)';
    return `<g class="est" tabindex="0" role="button" data-k="${k}" aria-label="Mundo ${k + 1}: ${esc(MUNDOS[k].nome)}${feito ? ', concluído' : ''}">
      ${atual ? `<circle class="pulso" cx="${x}" cy="${y}" r="24" fill="none" stroke="var(--ipe)" stroke-width="4"/>` : ''}
      <circle cx="${x}" cy="${y + 3}" r="24" fill="#0003"/>
      <circle class="base" cx="${x}" cy="${y}" r="24" fill="${fill}" stroke="${sel ? 'var(--verde)' : '#5b3a1e'}" stroke-width="${sel ? 4 : 2.5}"/>
      ${feito ? `<path d="M${x - 9} ${y} l6 6 l12 -13" fill="none" stroke="#5b3a1e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : `<text x="${x}" y="${y + 6}" text-anchor="middle" style="font:800 18px Fraunces;stroke:none;fill:#3a2a14">${k + 1}</text>`}
      <text x="${x}" y="${y + 44}" text-anchor="middle">${esc(MUNDOS[k].curto || MUNDOS[k].nome)}</text></g>`;
  }).join('')}
  </svg>`;
  // corpo da jiboia: tamanho proporcional ao progresso
  const svg = $('svg', box), tp = $('#trilhaPath', box), tot = tp.getTotalLength();
  const comp = i => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', parc[Math.min(i, parc.length - 1)]); svg.appendChild(p); const L = p.getTotalLength(); p.remove(); return L; };
  const Lc = cur >= N ? tot : comp(cur), Ln = cur + 1 < N ? comp(cur + 1) : tot;
  const L = Math.max(36, cur >= N ? tot : Lc + fr * (Ln - Lc) * 0.8);
  const hp = tp.getPointAtLength(L), hq = tp.getPointAtLength(Math.max(0, L - 2));
  const ang = Math.atan2(hp.y - hq.y, hp.x - hq.x) * 180 / Math.PI;
  $('#cobra', box).innerHTML = `<path d="${d}" fill="none" stroke="#6b5a2a" stroke-width="15" stroke-linecap="round" stroke-dasharray="${L} ${tot + 50}"/>
    <path d="${d}" fill="none" stroke="#3a2e12" stroke-width="15" stroke-dasharray="0 6 9 13" stroke-dashoffset="0" style="clip-path:none" mask="url(#mk)"/>
    <mask id="mk"><path d="${d}" fill="none" stroke="#fff" stroke-width="16" stroke-dasharray="${L} ${tot + 50}"/></mask>
    <path d="${d}" fill="none" stroke="#c9b276" stroke-width="3" stroke-linecap="round" stroke-dasharray="${L} ${tot + 50}" opacity=".7"/>
    <g transform="translate(${hp.x.toFixed(1)} ${hp.y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path d="M14 0l9-3m-9 3l9 3" stroke="#d63a2a" stroke-width="2" stroke-linecap="round"/><ellipse cx="4" cy="0" rx="13" ry="10" fill="#6b5a2a"/><ellipse cx="6" cy="-1" rx="9" ry="6" fill="#7d6a35"/><circle cx="9" cy="-5" r="2.4" fill="#ffbf1c"/><circle cx="9" cy="5" r="2.4" fill="#ffbf1c"/><circle cx="9.6" cy="-5" r="1" fill="#111"/><circle cx="9.6" cy="5" r="1" fill="#111"/></g>`;
  $$('.est', box).forEach(g => {
    const ir = () => { MUNDO_SEL = +g.dataset.k; desenharMapa(); painelMundo(); $('#painel').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
    g.addEventListener('click', ir); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
  });
}
function painelMundo() {
  const p = $('#painel'); if (!p) return;
  const m = MUNDOS[MUNDO_SEL], feitas = m.licoes.filter(l => S.licoes[l.id]).length;
  p.innerHTML = `<div class="mhead"><div><small class="mut" style="font-weight:800">Mundo ${MUNDO_SEL + 1} de ${MUNDOS.length}</small><h2>${esc(m.nome)}</h2></div><b>${feitas}/${m.licoes.length}</b></div>
  <p style="margin:.4em 0 10px;max-width:70ch">${m.desc}</p><div class="barra"><i style="width:${feitas / m.licoes.length * 100}%"></i></div>
  <div style="margin-top:8px">${m.licoes.map((l, i) => {
    const f = S.licoes[l.id], xp = l.passos.reduce((a, s) => a + xpPasso(s, l), 0);
    return `<div class="lrow ${f ? 'feito' : ''} ${l.boss ? 'boss' : ''}"><span class="ic">${f ? '✓' : l.boss ? '★' : i + 1}</span><div><b>${esc(l.titulo)}</b><small>${l.boss ? 'Chefão · ' : ''}${l.passos.length} etapas · ~${l.min || 8} min · até ${xp} XP</small></div><a class="btn ${f ? 'lin' : 'pri'}" href="#licao-${l.id}">${f ? 'Refazer' : 'Começar'}</a></div>`;
  }).join('')}</div>`;
  const v = $('#vids'); const vids = m.videos || [];
  v.innerHTML = `<h3>Assista também</h3><p class="mut" style="margin:.3em 0 6px;font-size:15px">Aulas em vídeo que cobrem este mundo. Veja depois de tentar a lição: tentar antes de ver fixa mais.</p>
  ${vids.length ? vids.map(x => `<a href="${esc(x.u)}" target="_blank" rel="noopener"><span class="play"><svg viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z"/></svg></span><div>${esc(x.t)}<br><span>${esc(x.d || '')}</span></div></a>`).join('') : '<p class="mut">Sem vídeos para este mundo.</p>'}
  ${PLANO_URL ? `<p style="margin:12px 0 0"><a class="btn lin" href="${esc(PLANO_URL)}" target="_blank" rel="noopener">Abrir o plano de estudos completo</a></p>` : ''}`;
}

/* ---------- LIÇÃO ---------- */
function xpPasso(s, l) { const b = l && l.boss ? 2 : 1; return ({ teoria: 5, prever: 10, quiz: 10, lacuna: 10, parsons: 15, desafio: 30, bug: 20 }[s.t] || 5) * b; }
function abrirLicao(l, app) {
  MUNDO_SEL = l.mundo; iniciarPy();
  if (!LIC || LIC.l !== l) LIC = { l, i: 0, max: 0, erros: 0, ganho: 0, tent: 0 };
  renderPasso(app);
}
const TIPO_ETAPA = { teoria: 'Explicação', prever: 'Preveja a saída', quiz: 'Pergunta', lacuna: 'Complete o código', parsons: 'Monte o programa', desafio: 'Desafio', bug: 'Caça ao bug' };
function renderPasso(app) {
  const { l, i } = LIC, m = MUNDOS[l.mundo];
  if (i >= l.passos.length) return fimLicao(app);
  LIC.max = Math.max(LIC.max || 0, i);
  const s = l.passos[i];
  app.innerHTML = `<div class="player"><div class="phead"><a class="btn lin" href="#${ORIGEM}" aria-label="Voltar">← ${ORIGEM === 'ilha' ? 'Ilha' : 'Mapa'}</a>
    <div style="flex:1 1 200px"><small class="mut" style="font-weight:800">${esc(m.nome)}${l.boss ? ' · Chefão' : ''}</small><h2 style="font-size:24px">${esc(l.titulo)}</h2></div>
    <div class="segs" aria-label="Etapa ${i + 1} de ${l.passos.length}">${l.passos.map((x, k) => {
      const pode = k <= LIC.max;
      const cls = k === i ? 'a' : k < i || (k <= LIC.max && S.passos[l.id + ':' + k]) ? 'f' : '';
      const rot = `${k + 1}. ${TIPO_ETAPA[x.t] || 'Etapa'}${x.h ? ': ' + x.h : ''}`;
      return pode ? `<button type="button" class="seg ${cls}" data-etapa="${k}" title="${esc(rot)}" aria-label="${esc(rot)}"${k === i ? ' aria-current="step"' : ''}></button>` : `<i class="seg" title="${esc(rot)}"></i>`;
    }).join('')}</div></div>
    <div class="passo" id="passo"></div></div>`;
  $$('[data-etapa]', app).forEach(b => b.addEventListener('click', () => { const k = +b.dataset.etapa; if (k !== LIC.i && k <= LIC.max) { LIC.i = k; renderPasso(app); } }));
  LIC.tent = 0;
  montarPasso(s, $('#passo'), { chave: l.id + ':' + i, licao: l, aoConcluir: (xp, el) => { const k = l.id + ':' + i; if (!S.passos[k]) { S.passos[k] = 1; LIC.ganho += xp; ganharXP(xp, el); } else salvar(); } }, () => { LIC.i++; LIC.max = Math.max(LIC.max, LIC.i); renderPasso(app); });
  if (s.t !== 'desafio') { const f = $('#passo [data-focus]'); if (f) f.focus(); }
}
function rodape(cont, txt = 'Continuar') { return `<div class="pfoot">${cont ? `<button class="btn pri" data-cont>${txt}</button>` : ''}</div>`; }
function montarPasso(s, el, ctx, seguir, revisao) {
  const base = xpPasso(s, ctx.licao);
  const erro = () => { if (LIC && !revisao) LIC.erros++; };
  const contBtn = () => { const pf = $('.pfoot', el); pf.innerHTML = `<button class="btn pri" data-cont>${revisao ? 'Próximo cartão' : 'Continuar'}</button>`; const b = $('[data-cont]', pf); b.addEventListener('click', seguir); b.focus(); };
  if (s.t === 'teoria') {
    el.innerHTML = `<img class="guia" src="img/jiboia-${['lendo','explicando','oculos'][(ctx.chave || '').length % 3]}.webp" alt=""><span class="tag">Explicação</span><h3>${esc(s.h)}</h3>${s.b}${s.code ? blocoCodigo(s.code) + `<button class="btn ver" data-run>Rodar exemplo</button><div class="saida" hidden></div>` : ''}${rodape(true)}`;
    const r = $('[data-run]', el); if (r) r.addEventListener('click', async () => { const o = $('.saida', el); o.hidden = false; o.textContent = 'Rodando…'; mostrarSaida(o, await py({ modo: 'rodar', code: s.code, stdin: s.stdin || [] })); });
    const c = $('[data-cont]', el); c.setAttribute('data-focus', ''); c.addEventListener('click', () => { ctx.aoConcluir(base, c); seguir(); });
    return;
  }
  if (s.t === 'quiz' || s.t === 'prever') {
    const ordem = embaralhar(s.o.map((t, k) => k));
    el.innerHTML = `<span class="tag">${s.t === 'prever' ? 'Preveja a saída' : 'Pergunta'}</span>${s.code ? blocoCodigo(s.code) : ''}<h3>${esc(s.q || 'O que este código imprime?')}</h3>
      <div class="opcoes">${ordem.map((k, n) => `<button class="op ${s.t === 'prever' ? 'mono' : ''}" data-k="${k}" ${n === 0 ? 'data-focus' : ''}>${esc(s.o[k])}</button>`).join('')}</div><div class="fb"></div>${s.code ? '<div class="saida" hidden></div>' : ''}${rodape(false)}`;
    let errou = false;
    $$('.op', el).forEach(b => b.addEventListener('click', () => {
      if (el.dataset.ok) return;
      const certo = +b.dataset.k === s.a;
      if (certo) {
        b.classList.add('certo'); el.dataset.ok = 1; SFX('acerto');
        $('.fb', el).innerHTML = `<div class="feed ok">${errou ? 'Agora sim!' : 'Isso!'}${s.e ? `<p>${s.e}</p>` : ''}</div>${s.code ? '<p><button class="btn lin" data-conf>Rodar para conferir</button></p>' : ''}`;
        const cf = $('[data-conf]', el); if (cf) cf.addEventListener('click', async () => { const o = $('.saida', el); o.hidden = false; mostrarSaida(o, await py({ modo: 'rodar', code: s.code, stdin: s.stdin || [] })); });
        if (revisao) revisao(!errou); else ctx.aoConcluir(errou ? Math.round(base / 2) : base, b);
        contBtn();
      } else {
        b.classList.add('errado'); b.disabled = true; errou = true; erro(); SFX('erro');
        $('.fb', el).innerHTML = `<div class="feed bad">Ainda não. ${s.dica ? esc(s.dica) : 'Leia de novo linha por linha, como se você fosse o computador.'}</div>`;
      }
    }));
    return;
  }
  if (s.t === 'lacuna') {
    let n = 0;
    const html = hl(s.code).replace(/___/g, () => { const w = Math.max(4, ...s.ans[n].map(a => a.length)) + 1; return `<input class="lac" data-n="${n++}" size="${w}" aria-label="Lacuna ${n}" autocapitalize="off" autocomplete="off" spellcheck="false">`; });
    el.innerHTML = `<span class="tag">Complete o código</span><h3>${esc(s.q)}</h3><pre class="codigo"><code>${html}</code></pre><div class="fb"></div>${rodape(false)}<div class="pfoot"><button class="btn pri" data-ver>Verificar</button></div>`;
    $('.pfoot', el).remove();
    const pf = $('.pfoot', el); const inp = $$('.lac', el); inp[0] && inp[0].setAttribute('data-focus', '');
    let errou = false;
    const verificar = () => {
      const norm = t => t.replace(/\s+/g, '');
      const oks = inp.map(x => s.ans[+x.dataset.n].some(a => norm(a) === norm(x.value)));
      inp.forEach((x, k) => { x.classList.toggle('certo', oks[k]); x.classList.toggle('errado', !oks[k]); });
      if (oks.every(Boolean)) {
        inp.forEach(x => x.readOnly = true); SFX('acerto');
        $('.fb', el).innerHTML = `<div class="feed ok">${errou ? 'Agora sim!' : 'Perfeito!'}${s.e ? `<p>${s.e}</p>` : ''}</div>`;
        if (revisao) revisao(!errou); else ctx.aoConcluir(errou ? Math.round(base / 2) : base, pf);
        contBtn();
      } else {
        errou = true; erro(); SFX('erro'); $('.fb', el).innerHTML = `<div class="feed bad">Alguma lacuna não está certa (marcada em vermelho).${s.dica ? ' ' + esc(s.dica) : ''}${errou && s.ans ? `<p>Se travar: a primeira resposta começa com <code>${esc(s.ans[0][0][0])}</code>.</p>` : ''}</div>`;
      }
    };
    $('[data-ver]', el).addEventListener('click', verificar);
    inp.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') verificar(); }));
    return;
  }
  if (s.t === 'parsons') {
    const pecas = embaralhar([...s.lines.map((t, k) => ({ t, k })), ...(s.d || []).map(t => ({ t, k: -1 }))]);
    let sol = [], dragIdx = -1;
    el.innerHTML = `<span class="tag">Monte o programa</span><h3>${esc(s.q)}</h3><p class="mut" style="margin:0">Toque nas peças na ordem certa. Use ↑/↓ ou arraste para reordenar; toque na peça para devolver.${s.d ? ' Cuidado: tem peça sobrando que não serve.' : ''}</p>
      <div class="pz"><div><h4>Peças</h4><div data-pool></div></div><div><h4>Seu programa</h4><div data-sol></div></div></div><div class="fb"></div><div class="pfoot"><button class="btn pri" data-ver>Verificar</button></div>`;
    const pool = $('[data-pool]', el), sl = $('[data-sol]', el); let errou = false;
    const desenhar = () => {
      const pad = p => 10 + (p.t.match(/^ */)[0].length / 4) * 22;
      pool.innerHTML = pecas.filter(p => !sol.includes(p)).map(p => `<button type="button" class="tile" data-i="${pecas.indexOf(p)}" data-o="p" style="padding-left:${pad(p)}px">${esc(p.t.trim())}</button>`).join('') || '<p class="mut" style="margin:6px">Todas as peças usadas.</p>';
      sl.innerHTML = sol.map((p, idx) => `<div class="tile-row" draggable="true" data-idx="${idx}"><button type="button" class="tile" data-i="${pecas.indexOf(p)}" data-o="s" style="padding-left:${pad(p)}px">${esc(p.t.trim())}</button><span class="tile-mv"><button type="button" data-mv="-1" data-idx="${idx}" aria-label="Subir linha ${idx + 1}"${idx === 0 ? ' disabled' : ''}>↑</button><button type="button" data-mv="1" data-idx="${idx}" aria-label="Descer linha ${idx + 1}"${idx === sol.length - 1 ? ' disabled' : ''}>↓</button></span></div>`).join('') || '<p class="mut" style="margin:6px">Vazio</p>';
      $$('.tile', el).forEach(b => b.addEventListener('click', () => { if (el.dataset.ok) return; const p = pecas[+b.dataset.i]; sol = b.dataset.o === 'p' ? [...sol, p] : sol.filter(x => x !== p); desenhar(); }));
      $$('[data-mv]', sl).forEach(b => b.addEventListener('click', () => {
        if (el.dataset.ok) return;
        const idx = +b.dataset.idx, to = idx + (+b.dataset.mv);
        if (to < 0 || to >= sol.length) return;
        [sol[idx], sol[to]] = [sol[to], sol[idx]]; desenhar();
      }));
      $$('.tile-row', sl).forEach(row => {
        row.addEventListener('dragstart', e => { if (el.dataset.ok) return e.preventDefault(); dragIdx = +row.dataset.idx; row.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; });
        row.addEventListener('dragend', () => { row.classList.remove('drag'); dragIdx = -1; });
        row.addEventListener('dragover', e => { if (dragIdx >= 0) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; } });
        row.addEventListener('drop', e => {
          e.preventDefault(); const to = +row.dataset.idx;
          if (dragIdx < 0 || dragIdx === to || el.dataset.ok) return;
          const [item] = sol.splice(dragIdx, 1); sol.splice(to, 0, item); dragIdx = -1; desenhar();
        });
      });
    };
    desenhar();
    const pf = $('.pfoot', el);
    $('[data-ver]', el).addEventListener('click', () => {
      const ok = sol.length === s.lines.length && sol.every((p, k) => p.t === s.lines[k]);
      if (ok) {
        el.dataset.ok = 1; SFX('acerto'); $('.fb', el).innerHTML = `<div class="feed ok">Programa montado!${s.e ? `<p>${s.e}</p>` : ''}</div>`;
        if (revisao) revisao(!errou); else ctx.aoConcluir(errou ? Math.round(base / 2) : base, pf);
        contBtn();
      } else {
        errou = true; erro(); SFX('erro');
        const k = sol.findIndex((p, j) => p.t !== s.lines[j]);
        $$('[data-o=s]', el).forEach((b, j) => b.classList.toggle('errado', j === k));
        $('.fb', el).innerHTML = `<div class="feed bad">${k < 0 ? 'Faltam peças.' : `A peça ${k + 1} não está no lugar certo.`} Pense na ordem em que o Python executa.</div>`;
      }
    });
    return;
  }
  if (s.t === 'desafio' || s.t === 'bug') return montarDesafio(s, el, ctx, seguir, base);
}
function descTeste(t) {
  if (t.call) return `${t.call}  →  ${t.expect}`;
  if (t.out !== undefined) return `${t.in && t.in.length ? 'Entrada: ' + t.in.join(' | ') + '\n' : ''}Saída esperada:\n${t.out}`;
  return t.desc || 'verificação';
}
function diffSaida(espRaw, obtRaw) {
  const norm = s => String(s ?? '').replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
  const esp = norm(espRaw), obt = norm(obtRaw);
  const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let dica = '';
  if (obt) {
    if (esp.toLowerCase() === obt.toLowerCase()) dica = 'Quase lá! A diferença está só em maiúsculas/minúsculas.';
    else if (semAcento(esp).toLowerCase() === semAcento(obt).toLowerCase()) dica = 'Quase lá! Confira os acentos e maiúsculas.';
    else if (esp.replace(/\s+/g, '') === obt.replace(/\s+/g, '')) dica = 'Quase lá! O texto está certo, mas há diferença de espaços ou quebras de linha.';
  }
  if (!obt) return { html: '(nada)', dica };
  let i = 0; while (i < esp.length && i < obt.length && esp[i] === obt[i]) i++;
  const okPart = esc(obt.slice(0, i)), badPart = esc(obt.slice(i));
  const html = badPart ? `${okPart}<mark class="diff-bad">${badPart}</mark>` : `${okPart}<mark class="diff-bad">↵</mark>`;
  return { html, dica };
}
function montarDesafio(s, el, ctx, seguir, base) {
  const chave = ctx.chave, usaInput = (s.tests || []).some(t => t.in && t.in.length) || /input\(/.test(s.start || '');
  const vis = (s.tests || []).filter(t => !t.oculto).slice(0, 3);
  const bug = s.t === 'bug';
  el.innerHTML = `<span class="tag${bug ? ' tag-bug' : ''}">${bug ? 'Caça ao bug' : ctx.licao && ctx.licao.boss ? 'Desafio do chefão' : 'Desafio'}</span><div class="des"><div><h3>${esc(s.h || 'Sua vez')}</h3>${bug ? '<p class="bug-aviso"><img src="img/distintivos/d08-lupa.webp" alt=""><span>Este código tem <b>um bug</b>. Rode, leia a mensagem (ou compare a saída) e conserte só o necessário. O Raio-X ajuda a ver onde ele se esconde.</span></p>' : ''}${s.q}
    ${vis.length ? `<p style="margin-bottom:0"><b>Exemplos</b></p><div class="exs">${vis.map(t => `<div class="ex">${esc(descTeste(t))}</div>`).join('')}</div>` : ''}
    <div class="tst" id="tst"></div><div class="ia" id="ia" hidden></div><div class="sol" id="sol"></div></div>
    <div><textarea id="ed" aria-label="Editor de código">${esc(S.codigos[chave] ?? s.start ?? '')}</textarea>${barraSimb()}
    ${usaInput ? `<div class="entr"><label for="entr">Entradas para o botão Rodar (uma por linha)</label><textarea id="entr" spellcheck="false">${esc(((s.tests || [])[0] || {}).in ? s.tests[0].in.join('\n') : '')}</textarea></div>` : ''}
    <div class="bts"><button class="btn lin" data-rodar>Rodar</button><button class="btn pri" data-testar>Testar</button><button class="btn lin" data-raiox title="Ver o código rodando linha por linha">Raio-X</button><button class="btn lin" data-dica>Dica</button><button class="btn lin" data-ia hidden>Perguntar à Jiboia (IA)</button><button class="btn lin" data-sol hidden>Ver solução</button><button class="btn lin" data-reset>Recomeçar</button></div>
    <div class="saida" id="cons"><span class="mut">Escreva seu código e clique em Testar (Ctrl+Enter).</span></div><div class="raiox" id="rx" hidden></div></div></div>
    <div class="pfoot"></div>`;
  let falhas = 0, ultimo = '', viuSol = false, dicas = 0, teveErro = false;
  const ed = criarEditor($('#ed', el), v => { S.codigos[chave] = v; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ok */ } }, () => testar());
  setTimeout(() => ed.refresh(), 30);
  $$('.simb button', el).forEach(b => b.addEventListener('click', () => ed.ins(SIMBOLOS[+b.dataset.s])));
  if (SAMPLE) $('[data-ia]', el).hidden = false;
  const cons = $('#cons', el), tst = $('#tst', el);
  $('[data-rodar]', el).addEventListener('click', async () => {
    cons.textContent = PY.pronto ? 'Rodando…' : 'Carregando o Python (só na primeira vez)…';
    const r = await py({ modo: 'rodar', code: ed.get(), stdin: usaInput ? $('#entr', el).value.split('\n').filter((x, i, a) => i < a.length - 1 || x !== '') : [] });
    mostrarSaida(cons, r); ed.erro(r.erro && r.erro.linha);
  });
  const testar = async () => {
    const bt = $('[data-testar]', el); bt.disabled = true;
    cons.textContent = PY.pronto ? 'Testando…' : 'Carregando o Python (só na primeira vez)…';
    const r = await py({ code: ed.get(), tests: s.tests || [], req: s.req || [] });
    bt.disabled = false;
    if (r.erro) { mostrarSaida(cons, r); return; }
    const primErr = (r.testes || []).find(t => t.erro);
    ed.erro(primErr && primErr.erro.linha);
    const linhas = (r.testes || []).map((t, k) => {
      const src = s.tests[k] || {};
      if (t.ok) return `<div><span class="v">✓</span><span>${t.oculto ? 'Teste oculto' : esc(src.desc || descTeste(src).split('\n')[0])}</span></div>`;
      let det = '';
      if (!t.oculto) {
        if (t.erro) det = `<pre>${esc(t.erro.msg)}${t.erro.linha ? ' (linha ' + t.erro.linha + ')' : ''}\n${esc(t.erro.dica || '')}</pre>`;
        else if (src.call) det = `<pre>${esc(src.call)}\nesperado: ${esc(t.esperado)}\nobtido:   ${esc(t.obtido)}</pre>`;
        else {
          const df = diffSaida(t.esperado, t.obtido);
          det = `<pre>${t.entrada && t.entrada.length ? 'entrada: ' + esc(t.entrada.join(' | ')) + '\n' : ''}esperado:\n${esc(t.esperado)}\nobtido:\n${df.html}</pre>${df.dica ? `<small class="diff-dica">${esc(df.dica)}</small>` : ''}`;
        }
      } else if (t.erro) det = `<pre>${esc(t.erro.tipo)}</pre>`;
      return `<div><span class="x">✗</span><span>${t.oculto ? 'Teste oculto (pense em casos diferentes: zero, negativos, vazio…)' : esc(src.desc || 'Teste ' + (k + 1))}${det}</span></div>`;
    }).concat((r.req || []).map(q => `<div><span class="${q.ok ? 'v' : 'x'}">${q.ok ? '✓' : '✗'}</span><span>${esc(q.msg)}</span></div>`));
    tst.innerHTML = `<p style="margin:12px 0 0"><b>Resultado dos testes</b></p>` + linhas.join('');
    ultimo = semTags(tst.innerHTML);
    const nOk = (r.testes || []).filter(t => t.ok).length;
    if (r.ok) {
      cons.innerHTML = `<span style="color:#7dffb0">Todos os testes passaram!</span>`; SFX('acerto');
      if (!el.dataset.ok) {
        el.dataset.ok = 1; S.st.desafios++; if (teveErro) S.st.bugs++;
        if (ctx.licao && ctx.licao.boss && !viuSol && !dicas) S.badges.raiz = S.badges.raiz || hoje();
        if (viuSol) S.st.sol++;
        ctx.aoConcluir(viuSol ? 5 : base, $('[data-testar]', el));
        $('.pfoot', el).innerHTML = `<button class="btn pri" data-cont>Continuar</button>`; $('[data-cont]', el).addEventListener('click', seguir); $('[data-cont]', el).focus();
      }
    } else {
      teveErro = true; falhas++; if (LIC) LIC.erros++; SFX('erro');
      cons.innerHTML = `<span class="e">${nOk} de ${(r.testes || []).length} testes passaram.</span><span class="d">Leia o primeiro teste que falhou: compare o esperado com o obtido.</span>`;
      if (falhas >= 3 && s.sol) $('[data-sol]', el).hidden = false;
    }
  };
  $('[data-testar]', el).addEventListener('click', testar);
  $('[data-raiox]', el).addEventListener('click', () => raioX($('#rx', el), ed, ed.get(), usaInput ? $('#entr', el).value.split('\n').filter((x, i, a) => i < a.length - 1 || x !== '') : []));
  $('[data-reset]', el).addEventListener('click', () => { ed.set(s.start || ''); ed.erro(null); });
  $('[data-dica]', el).addEventListener('click', () => {
    dicas++; const ia = $('#ia', el); ia.hidden = false;
    const ds = Array.isArray(s.dica) ? s.dica : [s.dica || 'Divida o problema: o que entra, o que sai, e que passos levam de um ao outro?'];
    ia.textContent = ds[Math.min(dicas - 1, ds.length - 1)];
    if (dicas >= ds.length && s.sol) $('[data-sol]', el).hidden = false;
  });
  $('[data-ia]', el).addEventListener('click', () => perguntarJiboia({ enunciado: semTags(s.q), codigo: ed.get(), resultado: ultimo }, $('#ia', el)));
  $('[data-sol]', el).addEventListener('click', () => {
    viuSol = true;
    $('#sol', el).innerHTML = `<div class="feed neutro"><b>Solução comentada.</b><p> Leia, entenda cada linha, depois apague o seu código e reescreva de memória. Copiar não ensina; reescrever, sim.</p>${blocoCodigo(s.sol)}</div>`;
  });
}
function fimLicao(app) {
  const { l } = LIC, primeira = !S.licoes[l.id];
  const perfeita = LIC.erros === 0;
  if (primeira) {
    S.licoes[l.id] = { fim: hoje(), erros: LIC.erros };
    if (perfeita) S.st.perfeitas++;
    l.passos.forEach((s, i) => { if (['quiz', 'prever', 'lacuna', 'parsons'].includes(s.t)) { const k = l.id + ':' + i; if (!S.cards[k]) S.cards[k] = { cx: 0, due: addDias(hoje(), 1) }; } });
    checarMedalhas(); salvar();
  }
  const mi = l.mundo, mundoAgora = mundoFeito(mi), prox = proximaLicao();
  const nCards = l.passos.filter(s => ['quiz', 'prever', 'lacuna', 'parsons'].includes(s.t)).length;
  app.innerHTML = `<div class="player fim"><img class="heroi" src="img/jiboia-comemorando.webp" alt=""><div class="grande">+${LIC.ganho} XP</div><h1>Lição concluída!</h1>
    <p class="mut">${perfeita ? 'Sem nenhum erro. Lição perfeita!' : `Você errou ${LIC.erros} ${LIC.erros === 1 ? 'vez' : 'vezes'} e seguiu em frente: errar e corrigir é como se aprende.`}</p>
    ${primeira && nCards ? `<p>${nCards} ${nCards === 1 ? 'pergunta entra' : 'perguntas entram'} na sua revisão espaçada a partir de amanhã.</p>` : ''}
    <div class="pfoot" style="justify-content:center">${prox ? `<a class="btn pri" href="#licao-${prox.id}">Próxima: ${esc(prox.titulo)}</a>` : ''}<a class="btn lin" href="#${ORIGEM}">${ORIGEM === 'ilha' ? 'Voltar ao acampamento na ilha' : 'Voltar ao mapa'}</a></div></div>`;
  confete(primeira && mundoAgora ? 140 : 70); SFX('licao');
  if (primeira && mundoAgora) { try { sessionStorage.setItem('trilha-festa', String(mi)); } catch (e) { /* ok */ } }
  if (primeira && mundoAgora) setTimeout(() => modal(`<div class="carimbo">${distintivoSVG(mi, true)}</div><h2>Distintivo conquistado!</h2><p>Você desbravou <b>${esc(MUNDOS[mi].nome)}</b>. O distintivo foi costurado no seu Diário de Campo.</p>`), 350);
  LIC = null;
}

/* ---------- REVISÃO (repetição espaçada, caixas de Leitner) ---------- */
const INTERVALOS = [1, 3, 7, 14, 30, 60];
function cartoesDevidos() { const d = hoje(); return Object.entries(S.cards).filter(([k, c]) => c.due <= d && PASSO(k)).map(([k]) => k); }
let REV = null;
function vRevisao(app) {
  if (cartoesDevidos().length) iniciarPy();
  const due = cartoesDevidos();
  const total = Object.keys(S.cards).length;
  if (!REV || !REV.fila.length) REV = { fila: embaralhar(due).slice(0, 15), feitos: 0, acertos: 0, n: 0 };
  if (!REV.fila.length) {
    const prox = Object.values(S.cards).map(c => c.due).sort()[0];
    app.innerHTML = `<div class="player"><h1>Revisão</h1><div class="card vazio" style="margin-top:16px"><img src="img/jiboia-lendo.webp" alt=""><h3>Nada para revisar agora</h3><p>${total ? `Você tem ${total} cartões na memória. O próximo volta em <b>${prox ? pd(prox).toLocaleDateString('pt-BR') : '—'}</b>.` : 'As perguntas das lições que você concluir aparecem aqui, em intervalos cada vez maiores (1, 3, 7, 14, 30 e 60 dias).'}</p>
      <p>Revisar no momento em que você está quase esquecendo é o que transforma estudo em memória de longo prazo.</p><a class="btn pri" href="#mapa">Ir para o mapa</a></div>
      ${total ? caixasHTML() : ''}</div>`;
    return;
  }
  REV.n = REV.fila.length + REV.feitos;
  const k = REV.fila[0], s = PASSO(k), l = LMAP[k.split(':')[0]];
  app.innerHTML = `<div class="player"><div class="phead"><h1 style="font-size:32px;flex:1">Revisão</h1><small class="mut" style="font-weight:800">${REV.feitos + 1} de ${REV.n} · ${esc(MUNDOS[l.mundo].nome)}</small></div>
    <div class="segs" style="margin-top:10px">${Array.from({ length: REV.n }, (x, j) => `<i class="${j < REV.feitos ? 'f' : j === REV.feitos ? 'a' : ''}"></i>`).join('')}</div><div class="passo" id="passo"></div></div>`;
  let respondido = false;
  montarPasso(s, $('#passo'), { chave: k, licao: l }, () => { REV.fila.shift(); REV.feitos++; if (!REV.fila.length) fimRevisao(app); else vRevisao(app); }, ok => {
    if (respondido) return; respondido = true;
    const c = S.cards[k]; S.st.rev++;
    if (ok) { c.cx = Math.min(5, c.cx + 1); c.due = addDias(hoje(), INTERVALOS[c.cx]); REV.acertos++; S.st.revOk++; ganharXP(4, $('#passo')); }
    else { c.cx = 0; c.due = addDias(hoje(), 1); ganharXP(1, $('#passo')); }
    checarMedalhas(); salvar();
  });
  const f = $('#passo [data-focus]'); if (f) f.focus();
}
function caixasHTML() {
  const cx = [0, 0, 0, 0, 0, 0]; Object.values(S.cards).forEach(c => cx[c.cx]++);
  const mx = Math.max(1, ...cx);
  return `<div class="card" style="margin-top:16px"><h3>Seus cartões por caixa</h3><p class="mut" style="margin:.3em 0 10px">Cada acerto empurra o cartão para a caixa seguinte e o intervalo cresce. Um erro devolve para a caixa 1.</p>
  ${cx.map((n, i) => `<div class="rk cx"><b>Caixa ${i + 1}</b><div class="bar"><i style="width:${n / mx * 100}%;background:var(--verde2)"></i></div><span class="xp">${n}</span></div>`).join('')}</div>`;
}
function fimRevisao(app) {
  const r = REV; REV = null;
  app.innerHTML = `<div class="player fim"><div class="grande">${r.acertos}/${r.feitos}</div><h1>Revisão feita!</h1><p class="mut">Os cartões que você acertou só voltam daqui a alguns dias. Os que errou voltam amanhã.</p>${caixasHTML()}<div class="pfoot" style="justify-content:center"><a class="btn pri" href="#mapa">Voltar ao mapa</a></div></div>`;
  cabecalho();
}

/* ---------- PLAYGROUND ---------- */
const EXEMPLOS = window.EXEMPLOS || [{ t: 'Olá', c: 'print("Olá, mundo!")' }];
const ABAS_PG = [['playground', 'Rascunho 1'], ['playground2', 'Rascunho 2'], ['playground3', 'Rascunho 3'], ['pg-nota', 'Nota de campo']];
const abaPg = v => { try { if (v) localStorage.setItem('trilha-pg-aba', v); return localStorage.getItem('trilha-pg-aba') || 'playground'; } catch (e) { return v || 'playground'; } };
function vPlay(app) {
  let k = abaPg(); if (!ABAS_PG.some(a => a[0] === k) || (k === 'pg-nota' && S.codigos['pg-nota'] == null)) k = 'playground';
  const inicial = id => S.codigos[id] ?? (id === 'playground' ? EXEMPLOS[0].c : '# Rascunho livre: teste o que quiser aqui\n');
  const abas = () => ABAS_PG.filter(([id]) => id !== 'pg-nota' || S.codigos['pg-nota'] != null).map(([id, nome]) => `<button type="button" role="tab" class="pg-aba${id === k ? ' on' : ''}" data-aba="${id}" aria-selected="${id === k}">${esc(nome)}</button>`).join('');
  app.innerHTML = `<div class="wrap"><div class="cabeca"><img src="img/jiboia-oculos.webp" alt=""><div><h1>Playground</h1><p class="mut" style="margin:.3em 0 14px">Python 3.14 de verdade no navegador. Teste ideias, quebre coisas, invente. Nada aqui vale nota.</p></div></div>
  <div class="des" style="margin-top:0"><div><div class="pg-abas" role="tablist" aria-label="Rascunhos">${abas()}</div><textarea id="ed" aria-label="Editor de código">${esc(inicial(k))}</textarea>${barraSimb()}
    <div class="bts"><button class="btn pri" data-rodar>Rodar (Ctrl+Enter)</button><button class="btn lin" data-raiox title="Ver o programa rodando linha por linha, com as variáveis">Raio-X</button><label class="sr" for="exs">Exemplos</label><select id="exs"><option value="">Carregar exemplo…</option>${EXEMPLOS.map((e, i) => `<option value="${i}">${esc(e.t)}</option>`).join('')}</select><button class="btn lin" data-ia hidden>Explicar meu erro (IA)</button></div></div>
    <div><div class="entr" style="margin-top:0"><label for="entr">Entradas para input() (uma por linha)</label><textarea id="entr" spellcheck="false">Ana\n7</textarea></div>
    <p style="margin:12px 0 0"><b>Saída</b></p><div class="saida" id="cons"><span class="mut">Clique em Rodar.</span></div><div class="raiox" id="rx" hidden></div><div class="ia" id="ia" hidden></div></div></div></div>`;
  const cons = $('#cons'); let ultimo = '';
  const rodar = async () => {
    cons.textContent = PY.pronto ? 'Rodando…' : 'Carregando o Python (só na primeira vez)…';
    const r = await py({ modo: 'rodar', code: ed.get(), stdin: $('#entr').value.split('\n') });
    mostrarSaida(cons, r); ed.erro(r.erro && r.erro.linha); ultimo = semTags(cons.innerHTML);
    S.st.play++; checarMedalhas(); salvar();
  };
  const ed = criarEditor($('#ed'), v => { S.codigos[k] = v; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ok */ } }, rodar);
  $$('.simb button', app).forEach(b => b.addEventListener('click', () => ed.ins(SIMBOLOS[+b.dataset.s])));
  $('[data-rodar]').addEventListener('click', rodar);
  $('[data-raiox]').addEventListener('click', () => raioX($('#rx'), ed, ed.get(), $('#entr').value.split('\n')));
  $$('[data-aba]', app).forEach(b => b.addEventListener('click', () => {
    if (b.dataset.aba === k) return; k = abaPg(b.dataset.aba); ed.set(inicial(k)); ed.erro(null); ed.linha(null); $('#rx').hidden = true;
    $$('[data-aba]', app).forEach(x => { const on = x.dataset.aba === k; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
  }));
  $('#exs').addEventListener('change', e => { const x = EXEMPLOS[+e.target.value]; if (x) { ed.set(x.c); if (x.in) $('#entr').value = x.in; } e.target.value = ''; });
  if (SAMPLE) { const b = $('[data-ia]'); b.hidden = false; b.addEventListener('click', () => perguntarJiboia({ enunciado: 'Programa livre no playground. Explique o erro ou o comportamento inesperado.', codigo: ed.get(), resultado: ultimo }, $('#ia'))); }
  iniciarPy();
}

/* ---------- RANKING (amigos) ---------- */
let DB = null, USER = null, UID = null, RANK = null, RANK_MODO = 'sem', podeRank = true;
function vRanking(app) {
  app.innerHTML = `<div class="wrap" style="max-width:860px"><div class="mhead"><div><h1>Ranking da turma</h1><p class="mut" style="margin:.3em 0 0">XP de quem estuda nesta página. Zera toda segunda-feira, então sempre dá para alcançar.</p></div>
  <div class="seg-ctrl" role="group" aria-label="Período"><button data-m="sem" aria-pressed="${RANK_MODO === 'sem'}">Esta semana</button><button data-m="tot" aria-pressed="${RANK_MODO === 'tot'}">Geral</button></div></div><div class="card" style="margin-top:16px" id="rk"></div></div>`;
  $$('[data-m]', app).forEach(b => b.addEventListener('click', () => { RANK_MODO = b.dataset.m; vRanking(app); }));
  desenharRank();
}
async function desenharRank() {
  const box = $('#rk'); if (!box) return;
  if (!DB) { box.innerHTML = `<div class="vazio"><h3>Ranking indisponível aqui</h3><p>O ranking entre amigos funciona quando a página é aberta no claude.ai com login. Compartilhe o link com a turma: cada um vê o próprio progresso e o de todos aparece aqui.</p><p>Seu XP desta semana: <b>${S.sem.id === semanaId() ? S.sem.xp : 0}</b></p></div>`; return; }
  if (!RANK) { box.innerHTML = '<p class="vazio">Carregando o ranking…</p>'; return; }
  const sid = semanaId();
  const lista = RANK.map(r => ({ ...r, v: RANK_MODO === 'sem' ? (r.sem === sid ? r.xpSem : 0) : r.xp })).sort((a, b) => b.v - a.v);
  if (!lista.length) { box.innerHTML = '<p class="vazio">Ninguém pontuou ainda. Seja a primeira pessoa!</p>'; return; }
  let nomes = {}; try { nomes = await USER.profiles(lista.map(r => r.uid)); } catch (e) { /* sem nomes */ }
  const mx = Math.max(1, ...lista.map(r => r.v));
  box.innerHTML = lista.map((r, i) => `<div class="rk ${r.uid === UID ? 'eu' : ''}"><span class="pos">${i + 1}</span><span class="av" style="background-image:url(img/rosto-${['feliz', 'animado', 'confiante', 'surpreso', 'pensativo'][i % 5]}.webp)"></span><span data-nome="${i}"></span><div class="bar"><i style="width:${r.v / mx * 100}%"></i></div><span class="xp">${Number(r.v) || 0} XP</span></div>`).join('')
    + (podeRank ? '' : '<p class="mut" style="margin-top:12px">Seu XP não pôde ser publicado no ranking: peça a quem compartilhou a página para te dar permissão de colaborador.</p>');
  lista.forEach((r, i) => { const n = $(`[data-nome="${i}"]`, box); n.textContent = (r.uid === UID ? 'Você' : ((nomes[r.uid] && nomes[r.uid].name) || 'Colega')) + ` · ${NIVEIS[Math.min(NIVEIS.length - 1, Number(r.nivel) || 0)][1]}`; n.style.fontWeight = 700; });
}
// junta o progresso deste navegador com o da conta: nada conquistado em um aparelho se perde no outro
function juntarEstados(a, b) {
  const r = fundir(JSON.parse(JSON.stringify(a)));
  const uniao = k => { r[k] = Object.assign({}, b[k] || {}, a[k] || {}); };
  ['passos', 'licoes', 'badges', 'notas', 'notasOk'].forEach(uniao);
  r.dias = Object.assign({}, b.dias || {}); Object.entries(a.dias || {}).forEach(([d, x]) => { r.dias[d] = Math.max(x || 0, r.dias[d] || 0); });
  r.cards = Object.assign({}, b.cards || {}); Object.entries(a.cards || {}).forEach(([k, c]) => { const o = r.cards[k]; if (!o || (c.cx || 0) > (o.cx || 0) || ((c.cx || 0) === (o.cx || 0) && c.due > o.due)) r.cards[k] = c; });
  r.xp = Math.max(a.xp || 0, b.xp || 0);
  Object.keys(r.st).forEach(k => { r.st[k] = Math.max((a.st || {})[k] || 0, (b.st || {})[k] || 0); });
  const sa = a.streak || {}, sb = b.streak || {};
  r.streak = (sb.ult || '') > (sa.ult || '') || ((sb.ult || '') === (sa.ult || '') && (sb.n || 0) > (sa.n || 0)) ? Object.assign({}, sb) : Object.assign({}, sa);
  r.streak.melhor = Math.max(sa.melhor || 0, sb.melhor || 0);
  const ma = a.sem || {}, mb = b.sem || {};
  r.sem = ma.id === mb.id ? { id: ma.id, xp: Math.max(ma.xp || 0, mb.xp || 0) } : ((ma.id || '') > (mb.id || '') ? ma : mb);
  r.codigos = a.codigos || {};
  return r;
}
async function conectarNuvem() {
  try {
    const c = window.claude; if (!c || !c.use) return;
    [USER, SAMPLE] = await Promise.all([c.use('user'), c.use('sample')]);
    if (SAMPLE) $$('[data-ia]').forEach(b => { b.hidden = false; });
    DB = await c.use('db'); if (!DB || !USER) { DB = null; return; }
    UID = await USER.id(); if (!UID) { DB = null; return; }
    const ref = DB.collection('data/users/' + UID).doc('estado');
    const snap = await Promise.race([ref.get(), new Promise((r, j) => setTimeout(() => j(new Error('tempo')), 10000))]);
    if (snap && snap.exists) {
      const n = snap.data();
      const antes = JSON.stringify(S), junto = juntarEstados(S, fundir(JSON.parse(JSON.stringify(n))));
      if (JSON.stringify(junto) !== antes) { S = junto; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ok */ } toast('Progresso sincronizado com a sua conta.'); rota(); }
    }
    DB.collection('ranking').onSnapshot(sn => { RANK = sn.docs.map(d => d.data()).filter(x => x && x.uid); if (VISTA === 'ranking') desenharRank(); }, () => { RANK = []; });
    enviarNuvem();
  } catch (e) { DB = null; }
}
let enviando = false;
async function enviarNuvem() {
  if (!DB || !UID || enviando) return;
  enviando = true;
  try {
    const { codigos, ...resto } = S;
    await DB.collection('data/users/' + UID).doc('estado').set(JSON.parse(JSON.stringify(resto)));
    if (podeRank) await DB.doc('ranking/' + UID).set({ uid: UID, xp: S.xp, sem: S.sem.id, xpSem: S.sem.xp, nivel: nivel(S.xp).i, streak: streakAtual().n, at: Date.now() }).catch(() => { podeRank = false; });
  } catch (e) { /* fica só local */ }
  enviando = false;
}

/* ---------- DIÁRIO DE EXPLORADOR & CONQUISTAS ---------- */
function vConquistas(app) {
  const nv = nivel(S.xp), lic = Object.keys(S.licoes).length, nNotas = Object.keys(S.notas || {}).length;
  const dias = []; const fimD = hoje(); const ini = addDias(fimD, -(7 * 16 - 1) - ((pd(fimD).getDay() + 6) % 7) + 6);
  for (let d = ini; d <= fimD; d = addDias(d, 1)) dias.push(d);
  const lv = x => !x ? '' : x < 20 ? 'l1' : x < 50 ? 'l2' : x < 100 ? 'l3' : 'l4';
  const nota = NOTAS_CAMPO[DIARIO_IDX] || NOTAS_CAMPO[0];
  const achou = !!(S.notas && S.notas[nota.id]);
  app.innerHTML = `<div class="wrap"><div class="cabeca diario-cab"><img src="img/jiboia-exploradora.webp" alt=""><div><h1>Diário de Exploração</h1><p class="mut" style="margin:.3em 0 0">${esc(nv.nome)} · ${nNotas}/${NOTAS_CAMPO.length} notas de campo · ${nv.prox ? `faltam ${nv.falta} XP para ${esc(nv.prox)}` : 'nível máximo'}</p></div></div>
  <section class="diario-livro" aria-label="Diário de Exploração aberto">
    <div class="diario-pag esq">
      <div class="diario-topo"><h3>Distintivos de Escoteiro</h3><span>${MUNDOS.filter((m, i) => mundoFeito(i)).length}/${MUNDOS.length}</span></div>
      <p class="diario-sub">Cada mundo desbravado costura um distintivo. Acerte todas as revisões dele e a costura fica dourada.</p>
      <img class="adesivo ad-selo" src="img/colagem/selo.webp" alt="">
      <div class="patches">${MUNDOS.map((m, i) => {
        const on = mundoFeito(i), f = m.licoes.filter(l => S.licoes[l.id]).length, dm = on ? dominioMundo(i) : null;
        const est = dm && dm.feito ? 'dom' : on ? 'on' : f ? 'esboco' : 'off';
        const dica = on ? (dm.feito ? ' · dominado na revisão' : ` · revisão ${dm.ok}/${dm.total} para dourar`) : ` · ${f}/${m.licoes.length} lições`;
        return `<a class="patch ${est}" href="#mapa" data-pm="${i}" title="Mundo ${i + 1}: ${esc(m.nome)}${dica}"><span class="patch-arte">${distintivoHTML(i, est)}</span><span>${esc(m.curto || m.nome)}</span></a>`;
      }).join('')}</div>
      <img class="adesivo ad-samambaia" src="img/colagem/samambaia.webp" alt="">
    </div>
    <div class="diario-pag dir">
      <div class="diario-topo"><h3>Notas de Campo</h3><span>pág. ${DIARIO_IDX + 1} de ${NOTAS_CAMPO.length}</span></div>
      <img class="tachinha" src="img/colagem/tachinha.webp" alt="">
      ${achou ? `
        <div class="pol-kraft"><div class="polaroid"><span class="fita f1"></span><span class="fita f2"></span><img src="${esc(nota.img)}" alt=""><em>${esc(nota.legenda)} · ${pd(S.notas[nota.id]).toLocaleDateString('pt-BR')}</em></div></div>
        <h4 class="nota-tit">${esc(nota.titulo)}</h4>
        <p class="nota-txt">${esc(nota.historia)}</p>
        ${blocoCodigo(nota.code)}
        <div class="decifra" data-decifra></div>
        <p class="nota-acoes"><button type="button" class="btn lin" data-testar>Testar no Playground</button></p>
      ` : `
        <div class="pol-kraft"><div class="polaroid vazia"><span class="fita f1"></span><span class="fita f2"></span><div class="pol-q">?</div><em>${esc(nota.local)} · não descoberta</em></div></div>
        <h4 class="nota-tit">Território inexplorado</h4>
        <p class="nota-txt"><b>Pista:</b> ${esc(nota.pista)}</p>
        <p style="margin-top:10px"><a class="btn pri" href="#ilha">Explorar a ilha</a></p>
      `}
      <div class="diario-nav">
        <button type="button" class="folha-btn" data-nav="-1" aria-label="Nota anterior"><img src="img/colagem/seta-esq.webp" alt=""></button>
        <div class="diario-dots">${NOTAS_CAMPO.map((n, k) => `<button type="button" class="${k === DIARIO_IDX ? 'at' : ''} ${S.notas && S.notas[n.id] ? 'ok' : ''} ${S.notasOk && S.notasOk[n.id] ? 'lacre' : ''}" data-dot="${k}" aria-label="Nota ${k + 1}: ${esc(n.local)}"></button>`).join('')}</div>
        <button type="button" class="folha-btn" data-nav="1" aria-label="Próxima nota"><img src="img/colagem/seta-dir.webp" alt=""></button>
      </div>
      <img class="adesivo ad-folha" src="img/colagem/folha-carvalho.webp" alt="">
    </div>
    <div class="fitas-marc" aria-hidden="true"><i style="background:#558b45"></i><i style="background:#e8b339"></i><i style="background:#467aa6"></i></div>
  </section>
  <div class="kpis"><div class="kpi"><b>${S.xp.toLocaleString('pt-BR')}</b><span>XP total</span></div><div class="kpi"><b>${lic}/${LICOES.length}</b><span>lições</span></div><div class="kpi"><b>${nNotas}/${NOTAS_CAMPO.length}</b><span>notas de campo</span></div><div class="kpi"><b>${S.st.desafios}</b><span>desafios aprovados</span></div><div class="kpi"><b>${S.streak.melhor}</b><span>maior sequência</span></div><div class="kpi"><b>${S.st.rev ? Math.round(S.st.revOk / S.st.rev * 100) + '%' : '—'}</b><span>acerto na revisão</span></div></div>
  <section class="card" style="margin-top:16px"><h2>Medalhas de expedição</h2><div class="meds" style="margin-top:12px">${MEDALHAS.map(([id, n, d], i) => `<div class="med ${S.badges[id] ? '' : 'off'}">${MEDALHA_IMG[id] ? `<img class="med-img" src="img/distintivos/${MEDALHA_IMG[id]}.webp" alt="">` : medalhaSVG(i, !!S.badges[id])}<div><b>${esc(n)}</b><small>${esc(d)}${S.badges[id] ? ' · ' + pd(S.badges[id]).toLocaleDateString('pt-BR') : ''}</small></div></div>`).join('')}</div></section>
  <section class="card" style="margin-top:16px"><h2>Seu calendário</h2><p class="mut" style="margin:.3em 0 12px">Últimas 16 semanas. Quanto mais escuro, mais XP no dia.</p><div class="cal" aria-label="Calendário de atividade">${dias.map(d => `<i class="${lv(S.dias[d])}" title="${pd(d).toLocaleDateString('pt-BR')}: ${S.dias[d] || 0} XP"></i>`).join('')}</div></section>
  <section class="card" style="margin-top:16px"><h2>Backup do progresso</h2><p class="mut">Salve uma cópia do seu progresso em arquivo JSON ou restaure em outro computador.</p><div class="bts"><button type="button" class="btn lin" data-exp>Exportar progresso (.json)</button><button type="button" class="btn lin" data-imp>Importar progresso (.json)</button><input type="file" id="impArq" accept=".json,application/json" hidden></div></section>
  <section class="card" style="margin-top:16px"><h2>Zona de perigo</h2><p class="mut">Apagar o progresso salvo neste navegador (útil para emprestar o computador a um amigo).</p><button class="btn lin" data-zerar>Apagar meu progresso</button></section></div>`;
  $$('[data-pm]', app).forEach(a => a.addEventListener('click', () => { MUNDO_SEL = +a.dataset.pm; }));
  $$('[data-nav]', app).forEach(b => b.addEventListener('click', () => { DIARIO_IDX = (DIARIO_IDX + (+b.dataset.nav) + NOTAS_CAMPO.length) % NOTAS_CAMPO.length; vConquistas(app); }));
  $$('[data-dot]', app).forEach(b => b.addEventListener('click', () => { DIARIO_IDX = +b.dataset.dot; vConquistas(app); }));
  if (achou) { decifrar(nota, $('[data-decifra]', app)); $('[data-testar]', app).addEventListener('click', () => testarNota(nota)); }
  $('[data-exp]').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
    a.download = `trilha-python-progresso-${hoje()}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    toast('Backup baixado!');
  });
  const imp = $('#impArq');
  $('[data-imp]').addEventListener('click', () => imp.click());
  imp.addEventListener('change', async () => {
    const f = imp.files && imp.files[0]; imp.value = '';
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!d || typeof d !== 'object' || (!('xp' in d) && !('licoes' in d))) throw new Error('inv');
      S = fundir(d); salvar(); toast('Progresso importado com sucesso!'); rota();
    } catch (e) { toast('Arquivo inválido: escolha um backup exportado da Trilha Python.'); }
  });
  $('[data-zerar]').addEventListener('click', e => {
    const b = e.currentTarget;
    if (b.dataset.conf) { const nome = S.codigos; S = NOVO(); salvar(); toast('Progresso apagado.'); rota(); return; }
    b.dataset.conf = 1; b.textContent = 'Clique de novo para confirmar'; b.classList.add('pri');
  });
}

/* ---------- PLANO ---------- */
function vPlano(app) {
  const P = window.PLANO || { fases: [], links: [] };
  app.innerHTML = `<div class="wrap"><h1>Plano e vídeos</h1><p class="mut" style="margin:.3em 0 0;max-width:70ch">Este jogo cobre os fundamentos. O plano de estudos completo das férias leva você daqui até projetos de portfólio, dados, web e IA.</p>
  ${PLANO_URL ? `<p><a class="btn pri" href="${esc(PLANO_URL)}" target="_blank" rel="noopener">Abrir o plano de estudos completo</a></p>` : ''}
  <div class="grade2"><section class="card"><h2>Como estudar com este jogo</h2>${P.como || ''}</section><aside class="card links"><h3>Links essenciais</h3>${(P.links || []).map(x => `<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}<br><small class="mut">${esc(x.d || '')}</small></a>`).join('')}</aside></div>
  <section class="card vids" style="margin-top:16px"><h2>Vídeos por mundo</h2>${MUNDOS.map((m, i) => `<h3 style="margin-top:14px">${i + 1}. ${esc(m.nome)}</h3>${(m.videos || []).map(x => `<a href="${esc(x.u)}" target="_blank" rel="noopener"><span class="play"><svg viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z"/></svg></span><div>${esc(x.t)}<br><span>${esc(x.d || '')}</span></div></a>`).join('')}`).join('')}</section></div>`;
}

/* ---------- início ---------- */
function iniciar(dados) {
  if (dados && dados.xp) S = juntarEstados(S, fundir(dados));
  window.addEventListener('hashchange', rota);
  const bs = $('#sSom'); if (bs) bs.addEventListener('click', () => { const on = !somLigado(); try { localStorage.setItem('trilha-som', on ? '1' : '0'); } catch (e) { /* ok */ } if (FL && FL.som) FL.som(on); marcarSomChip(); if (on) SFX('clique'); });
  rota();
  // o Python (~10 MB) só começa a baixar quando a pessoa abre uma lição/revisão/playground, ou com o navegador ocioso depois de 8 s
  setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 1)))(() => iniciarPy(), { timeout: 6000 }), 8000);
  setTimeout(conectarNuvem, 50);
  // instalar como app (PWA): só no site publicado em https e fora do claude.ai (lá a página roda num iframe)
  try { if ('serviceWorker' in navigator && window.top === window && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* ok */ }
  try { window.claude && window.claude.hot && window.claude.hot.snapshot && window.claude.hot.snapshot(() => S); } catch (e) { /* ok */ }
}
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(iniciar); else iniciar(window.claude && window.claude.hot && window.claude.hot.data || {});
}
