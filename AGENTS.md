# Trilha Python — guia do projeto (para pessoas e IAs)

Site gamificado para aprender Python do zero, em português. HTML/CSS/JS puro, sem build.
O Python roda no navegador via Pyodide (v314.0.8, Python 3.14) dentro de um Web Worker.

Destino principal: GitHub Pages (workflow em .github/workflows/pages.yml publica a pasta site/; veja README.md).
Cópia no claude.ai (pode ficar desatualizada): https://claude.ai/artifact/H8A5D3z9FPAmLERyzGfwDk
Plano de estudos (documento): https://claude.ai/artifact/HM6DCWgxLrEK3EkDSzyxAr

## Estrutura

```
site/
  index.html     casca da página + todo o CSS (tema Cerrado: verde buriti, terra, ipê)
  app.js         motor: estado, XP, níveis, sequência, medalhas, mapa, lições, revisão,
                 playground, ranking, conquistas, worker do Pyodide, tutor de IA
  conteudo1.js   mundos 1–3  (window.MUNDOS)
  conteudo2.js   mundos 4–7
  conteudo3.js   mundos 8–10 + window.EXEMPLOS (playground)
  conteudo4.js   mundos 11 (Dados com SQL, sqlite3) e 12 (Testes automatizados: assert, unittest, TDD). Desafios de teste usam
                 "mutantes": checks que trocam a função certa por uma com bug e exigem que os testes do aluno falhem (MUTANTE,
                 MUTANTE_SUITE). O worker baixa sozinho pacotes que o código importa (loadPackagesFromImports), como o sqlite3.
                 A ilha tem 12 estações (ESTACOES em floresta.js; 11 e 12 no miolo, a trilha termina na última).
                 Distintivos d13-dados e d14-testes foram desenhados por código (ver LOG, Turno 13), não vêm da prancha.
  bugs.js        passos "Caça ao bug" (t: 'bug'), um por mundo, empurrados no FIM de uma lição (não muda as chaves licao:i antigas).
                 São desafios cujo `start` tem exatamente um bug; carregar entre conteudo3.js e app.js. Antes de publicar um bug novo,
                 confira que o `start` FALHA e o `sol` PASSA nos testes (rode o harness.py com py).
  manifest.webmanifest + sw.js  instalar como app (PWA). sw.js é "rede primeiro" (nunca serve versão velha se houver internet)
                 e só é registrado em https fora de iframe (no localhost e no claude.ai fica desligado).
  plano.js       window.PLANO_URL e window.PLANO (aba "Plano")
  harness.py     corretor Python que roda dentro do Pyodide (fonte)
  harness.js     GERADO a partir de harness.py — não edite à mão
  floresta.js    ilha 3D (three.js 0.170 via importmap no index.html). Dois modos: 'mini' (miniatura no topo da aba Trilha,
                 câmera ortográfica; clicar abre a tela da ilha) e 'cheia' (rota #ilha, câmera em perspectiva que segue a jiboia).
                 Relevo por função alt(x,z): grama no platô, praia descendo para dentro do mar transparente (sem borda seca).
                 Visual cartunesco: MeshToonMaterial (3 faixas, GRAD) + OutlineEffect (contorno escuro); materiais sem contorno via semContorno().
                 Escala da ilha: constante K (1.25) multiplica estações, raio, lago e notas; MEIA = meia largura do terreno.
                 Enfeites em grupos (touceira): coqueirais, jardins, rochedos, orla, troncos e cogumelos; 3 árvores por mundo ao lado da
                 estação (a mata já nasce completa); clareira de 2,5 em volta de cada estação para o acampamento; píer andável (PIER/noPier). A jiboia da ilha é o sprite 2D (img/cobra.webp, desenhado por cima de tudo, depthTest off). O modelo 3D de jiboia3d.js é um experimento reprovado pelo dono do projeto; só aparece com ?jiboia3d na URL.
                 Exploração: mundos não concluídos ficam sob névoa (sprites com textura de canvas, nevoaTextura) e placa '?'; a névoa recua
                 com as lições. Acampamento por mundo (plantar): um lampião por lição, bandeirinha na 1ª lição (dourada ao concluir),
                 barraca na metade, fogueira + banco + mochila/lenha ao concluir; lugar() acha espaço fora da trilha e da placa.
                 Fauna (povoar/animarFauna) por mundos concluídos: 1 pato no lago, 2 canoa no píer, 3 raposa, 5 cervo, 7 2º pato, 9 2º cervo.
                 8 notas de campo (SEGREDOS_POS): selo de papel girando + halo; chegar perto chama op.aoSegredo(id).
                 Se falhar (sem WebGL), app.js cai no mapa SVG antigo (desenharMapa)
  modelos.js     GERADO: modelos KayKit (CC0) em GLB base64. O claude.ai não serve .gltf/.bin, por isso o pacote.
                 Fontes em ../fontes-3d/; para trocar modelos, ponha os .gltf/.bin lá e rode `node empacotar-modelos.js`
  img/           jiboia-*.webp (poses do mascote, fundo removido), jiboia-exploradora.webp (cabeçalho do Diário), rosto-*.webp (expressões),
                 compartilhar.jpg (cartão 1200x630 do og:image), icone-192/512.png (ícones do app, feitos do rosto-feliz)
                 og:image e og:url em index.html usam o endereço do GitHub Pages (https://igordev-exe.github.io/Ilha-Python/); se o endereço mudar, troque os dois.
  img/distintivos/ d01..d10 = distintivo de cada mundo (ordem dos mundos, lista DISTINTIVOS em app.js); d11 binóculo e d12 fogueira
                 são as medalhas Naturalista e Cartógrafa (MEDALHA_IMG)
  img/colagem/   adesivos do Diário (washi, tachinha, selo, samambaia, folha, lacre, papel rasgado, setas de folha...)
                 Distintivos e adesivos foram recortados das pranchas em ../fontes-arte/ com ferramentas/recortar-adesivos.py
                 (`listar` mostra os elementos numerados; `cortar` salva os escolhidos em .webp com fundo transparente)
  3d/            forest_texture.png (textura KayKit, citada pelos GLB de modelos.js: não apague)
  3d/tropical/   modelos .glb do Stylized Tropical Island Nature Pack (amostra) + tex/ com os atlas reduzidos para 1024 px
  3d/camp/       Low-Poly Lakeside Campsite Kit (CC0, Code-Built Props): barracas, fogueira, lampião, banco, mochila, lenha, canoa,
                 pato, raposa, cervo, cogumelos, tronco ().
                 Os bichos olham para +z (constante FRENTE). DEITADO = modelos cuja ALTURA é o comprimento (canoa, tronco).
  ../fontes-arte/sem-uso/  arquivos tirados do site em 10/12 (ilha-farol.glb, Bussola.glb, cena-*.webp, adesivos não usados).
  jiboia3d.js    jiboia 3D feita só com código (sem arquivo de modelo): criarJiboia(THREE, {gradiente}) devolve { grupo, atualizar(dt, t, {anda, levantar, pular, calmo}), cabeca }.
                 Corpo = tubo ao longo de uma espinha (pose enrolada parada ou onda rastejando, misturadas), textura de manchas e barriga
                 em canvas; cabeça = esfera deformada com cores por vértice (função deformar/limAmarelo); olhos com íris em canvas e
                 pálpebra que pisca; chapéu (LatheGeometry), folhas, lenço com nó. Frente = +x local; floresta.js gira o grupo no rumo do
                 movimento e, parada, vira de 3/4 para a câmera.
  img/cobra.webp folha da jiboia: 6x6 células de 208x144. Linhas: 0 rasteja p/ direita, 1 p/ esquerda, 2 vindo p/ a câmera,
                 3 parada (direita, esquerda, frente, costas), 4 efeitos (parar, levantar, esconder, virar, pular), 5 subindo (de costas, 6 quadros).
                 Gerada por ferramentas/recortar-jiboia.py a partir da folha de personagem (precisa de Pillow e numpy):
                 py ferramentas/recortar-jiboia.py <folha.webp> site/img/cobra.webp <previa.png>. Ao trocar a folha, mude o ?v= em floresta.js.
fontes-arte/     pranchas originais (distintivos, kit de colagem, kit do diário, jiboia exploradora) de onde saem os recortes
reports/         plano completo em Markdown
research_notes/  pesquisas que embasaram o plano
.claude/launch.json  servidor local (porta 8771)
```

## Rodar localmente

```
py -3.14 -m http.server 8771 --bind 127.0.0.1 --directory site
```
Abra http://localhost:8771. (Qualquer servidor estático serve; abrir o arquivo direto com file:// não funciona por causa do worker.)

## Regras importantes

- Depois de editar `harness.py`, regenere `harness.js` (dentro de `site/`):
  `node -e "const fs=require('fs');const s=fs.readFileSync('harness.py','utf8');fs.writeFileSync('harness.js','window.HARNESS = '+JSON.stringify(s)+';\n')"`
- Estado do aluno fica em `localStorage` na chave `trilha-python-v1` (campos novos entram em NOVO() e fundir(), como `notas` e `notasOk`). Não mude a chave nem os ids de mundos/lições/passos (`m1`, `m1l1`…), senão o progresso salvo de todo mundo se perde.
- Código dentro do conteúdo usa ``String.raw`` (`const r = String.raw`), então `\n` em código Python fica literal.
- Tipos de passo: `teoria`, `prever`, `quiz`, `lacuna`, `parsons`, `desafio`. Desafios têm testes:
  `{in:[...], out:'...'}` (stdin/stdout), `{call:'f(3)', expect:'6'}`, `{check:'assert ...'}`; `oculto:true` esconde o teste;
  requisitos de AST: `{node:'For'}`, `{call:'print'}`, `{nocall:'max'}`, `{nonode:'While'}`.
- O site publicado roda no claude.ai: lá ele usa `window.claude` (banco de dados para ranking/sincronização,
  perfil do usuário e o tutor de IA). Localmente essas partes ficam desligadas e o site funciona só com localStorage.
- Scripts externos só de cdnjs / cdn.jsdelivr.net (regra de segurança do claude.ai). Sem `alert`/`confirm`.
- Para republicar no claude.ai, peça ao Claude (ferramenta de artifacts) para publicar a pasta `site/` sobre o artifact existente.

## Tela da ilha (#ilha)

PC: WASD/setas andam (relativo à câmera), Q/E giram, roda do mouse ou +/- dá zoom, clicar no chão leva a jiboia até lá,
Enter entra na estação mais próxima. Celular: tocar no chão anda, arrastar gira, pinça dá zoom. Perto de uma placa aparece
o cartão do mundo (próxima lição / ver lições). Lições abertas pela ilha voltam para a ilha (variável ORIGEM em app.js).

## Visual

Tema único noturno "Floresta": #0A2118 fundo, #2F523E Canópia, #D97D24 Savana (único acento), #BC4D25 Terracota (chefões),
#F9F5EC Areia (texto). Títulos em Fraunces (SOFT 100), texto em Plus Jakarta Sans, código em JetBrains Mono.
Hero da aba Trilha: a própria ilha 3D no mar (floresta.js), com o texto à esquerda; rolar gira a ilha de leve e os cartões surgem com fade. Arrastar gira; clicar numa placa escolhe o mundo. Rótulos só do mundo atual, do selecionado e do que está sob o mouse (evita sobreposição). Logo: rosto da jiboia (img/rosto-feliz.webp). Luz por horário: tabela FASES/ROTEIRO em floresta.js (amanhecer, dia, pôr do sol, anoitecer, noite com vagalumes e lanterna). Para testar um horário: ?hora=19.5 na URL.
O localStorage `trilha-floresta-vista` guarda quais peças do acampamento já apareceram (chaves `k:i` lampião, `b:k` bandeira, `t:k` barraca,
`f:k` fogueira, `n:k` banco, `m:k` mochila/lenha) para animar só as novas.
Na miniatura, o rótulo de uma estação que fica atrás do texto do hero (.ih-txt e .ih-leg) some.

## Visual da ilha (técnicas usadas)

- Jiboia: sprite com teste de profundidade normal (a mata a esconde de verdade) + "fantasma" filho com depthFunc GREATER,
  que só aparece onde algo está na frente dela (silhueta clássica de jogos), para nunca sumir atrás das árvores.
- Tela cheia usa EffectComposer: PassoCena (desenha com o OutlineEffect) → UnrealBloomPass (forte só à noite) → tilt-shift
  horizontal+vertical (efeito de diorama/miniatura, foco no centro) → gradação (saturação, tom quente no pôr do sol, vinheta) → OutputPass.
  A miniatura do topo não usa pós-processamento (fundo transparente).
- Céu em degradê (esfera com ShaderMaterial: horizonte claro, zênite profundo, disco e halo do sol/lua); a névoa de distância usa a cor do horizonte.
  Não há mais ilha vizinha no horizonte (3d/ilha-farol.glb ficou sem uso).
- Vento: árvores, palmeiras, moitas e flores balançam girando o objeto inteiro (função vento/balancam), para o contorno acompanhar.
- Vagalumes: 22 pontos (14 na miniatura) com ShaderMaterial próprio, âmbar-limão, cada um piscando no seu tempo, perto das árvores.
- Borboletas de dia: o adesivo img/colagem/borboleta.webp cortado em duas asas que batem, voando em volta das flores.
- Efeitos: poeira nos passos da jiboia, faíscas douradas e um leve zoom ao achar uma nota, placa da estação dá um pulinho quando a jiboia chega.
- Notas de campo na ilha: caderneta de explorador 3D (função caderneta: capa de couro, páginas, elástico, emblema, fita) flutuando e girando, com pó dourado subindo; os halos de luz usam halo(cor), sem miolo branco.
- Colisão: a jiboia contorna troncos, palmeiras, moitas, pedras, troncos caídos, barracas e postes das placas (lista solidos/solidosCamp de círculos; função empurrar).
  Indo para um ponto clicado, se ficar presa num obstáculo ela desiste do alvo em vez de empurrar para sempre.
- Placas das estações: o poste fica atrás da tábua (a placa sempre gira para a câmera), sem atravessar o número.
- Polaroids das notas de campo: img/polaroids/*.webp (8 cenas da jiboia, recortadas de fontes-arte/polaroids.jpg), uma por nota (campo img em NOTAS_CAMPO).
- Água estilizada (aguaEstilizada, no mar e no lago): faixas de espuma que correm para a praia (linha da costa calculada no shader com a mesma fórmula de RAIO), rebentação, linha onde o fundo cai, brilhos de sol piscando e anéis de gotas quando chove.
- Clima: chuvaDoDia() sorteia ~22% dos dias pela data (o mesmo dia é igual para todo mundo); ?chuva=1 ou ?chuva=0 força; o botão de nuvem na tela da ilha alterna (window.CHUVA_ILHA).
  Chuva = riscos caindo em volta da câmera, céu e névoa acinzentados, sol fraco, chão molhado, sem borboletas e quase sem vagalumes.
- Som ambiente (só na tela cheia, Web Audio, começa no primeiro clique/tecla): som/praia-tropical (dia), som/praia-calma + som/grilos-noite (noite), som/chuva-rio (chuva).
  Laço sem emenda com fade cruzado de 4 s. Botão de alto-falante silencia; a escolha fica em localStorage 'trilha-som' (chave separada da principal).
  Os originais de 10 min estão em fontes-som/; os do site são trechos de 95 s cortados com ferramentas/cortar-mp3.py (sem recodificar).

## Diário de Campo (#conquistas, alias #diario)

Livro aberto: página esquerda com os distintivos ilustrados (esboço apagado quando o mundo foi começado; costura dourada
quando o mundo está "dominado": todos os cartões de revisão dele na caixa 2 ou mais, função dominioMundo). Página direita com as
8 notas de campo (NOTAS_CAMPO em app.js). Achar uma nota dá +5 XP (S.notas[id] = data); cada nota tem um mini-desafio
"Decifre a nota" (campo pergunta) que vale +15 XP e um lacre de cera (S.notasOk[id] = data). "Testar no Playground" põe o código
da nota no playground. Os comentários do código das notas não podem entregar a resposta da pergunta.

## Playground, Raio-X, sons e qualidade (10/12)
- Playground com 3 rascunhos (S.codigos.playground, playground2, playground3) + aba "Nota de campo" (S.codigos['pg-nota']), que é onde
  "Testar no Playground" da nota escreve; aba ativa em localStorage 'trilha-pg-aba'.
- Raio-X: harness.py tem o modo 'tracar' (sys.settrace) que devolve {passos:[{l, f, v, s, d, ret?, fim?}], saida, erro, cortado}
  (até 400 passos; v = variáveis visíveis em repr curto; s = quanto da saída já tinha saído). raioX() em app.js mostra a linha
  (classe linha-rx no CodeMirror), a tabela de variáveis (as que mudaram ficam douradas) e a saída até aquele passo. Existe no
  Playground e em todo desafio/caça ao bug.
- O código do aluno roda como módulo __main__ de verdade (_como_main no harness.py) e com sys.argv fixo, para unittest.main()
  funcionar.
- Cada teste do corretor roda numa pasta temporária própria (tempfile.mkdtemp + chdir), então arquivos não vazam entre testes.
- SFX(nome) em app.js: sons sintetizados com Web Audio (acerto, erro, nota, carimbo, licao, nivel, clique), nenhum arquivo.
  Mudo único em localStorage 'trilha-som', com botão de alto-falante no cabeçalho (vale também para o som ambiente da ilha).
- Som ambiente da ilha baixa cada camada só quando o horário/clima pedem (peso > 0,05), em vez dos 4 MP3s de uma vez.
- Pyodide não baixa mais no carregamento: começa ao abrir lição/revisão/playground, ou com o navegador ocioso depois de 8 s.
- Qualidade da ilha (floresta.js aplicarQualidade): 2 alta, 1 média (sem tilt-shift, sombra 1024, até 1,25x), 0 leve (sem
  pós-processamento nem sombra, 1x). Preferência em 'trilha-qualidade' (auto|leve|alta); no auto mede 120 quadros depois de
  aquecer e desce um degrau se a média passar de 26 ms, guardando o resultado em 'trilha-qualidade-auto'. Botão de raio no topo
  da ilha liga o modo leve; ?leve na URL força. API: ILHA3D.qualidade(v), ILHA3D.festa(k).
- Ao concluir um mundo, app.js grava sessionStorage 'trilha-festa'; na volta à ilha, festa(k) solta faíscas na estação e a jiboia
  segue para o próximo mundo.
- Sincronização com a conta (conectarNuvem): juntarEstados une os dois progressos (passos, lições, notas, lacres, distintivos,
  dias, cartões na caixa mais alta, maiores contadores). XP fica com o maior valor, não soma.

## Ideias de próximos passos

- Mais lições por mundo, ou mundos 11+ (SQL, pandas, testes).
- Modo escuro/claro manual, sons, animação de subida de nível.
- Exportar/importar progresso em JSON.
