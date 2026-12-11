// Gera site/modelos.js a partir de fontes-3d/*.gltf (+ .bin). Rode na pasta do projeto: node empacotar-modelos.js
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, 'fontes-3d'), out = {};
for (const f of fs.readdirSync(SRC).filter(f => f.endsWith('.gltf'))) {
  const g = JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));
  const bin = fs.readFileSync(path.join(SRC, g.buffers[0].uri));
  delete g.buffers[0].uri; g.buffers[0].byteLength = bin.length;
  let js = Buffer.from(JSON.stringify(g)); js = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 0x20)]);
  const b = Buffer.concat([bin, Buffer.alloc((4 - bin.length % 4) % 4)]);
  const h = Buffer.alloc(12); h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + js.length + b.length, 8);
  const c1 = Buffer.alloc(8); c1.writeUInt32LE(js.length, 0); c1.writeUInt32LE(0x4E4F534A, 4);
  const c2 = Buffer.alloc(8); c2.writeUInt32LE(b.length, 0); c2.writeUInt32LE(0x004E4942, 4);
  out[f.replace('_Color1.gltf', '')] = Buffer.concat([h, c1, js, c2, b]).toString('base64');
}
fs.writeFileSync(path.join(__dirname, 'site', 'modelos.js'), '// Modelos KayKit Forest Nature Pack (CC0, Kay Lousberg) em GLB base64. Gerado por empacotar-modelos.js.\nexport default ' + JSON.stringify(out) + ';\n');
console.log(Object.keys(out).length + ' modelos');
