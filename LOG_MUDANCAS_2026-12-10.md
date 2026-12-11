# Log de Sessão e Mudanças — Trilha Python (10/12/2026)

> Documento gerado para manter contexto completo entre agentes (incluindo Claude). Registra todos os prompts do usuário, diagnósticos, raciocínios de design e alterações técnicas aplicadas nos arquivos do projeto.

---

## Resumo Executivo do Estado Atual

Durante esta sessão, o site **Trilha Python** passou por 4 blocos de melhorias técnicas/pedagógicas e por uma **mudança conceitual completa da ilha 3D**:
- De **"plantar árvores por lição"** (estilo Forest) → para **"Exploração de Ilha / Escoteiro / Acampamento + Diário de Campo"** (alinhado ao mascote jiboia de chapéu/mochila, ao passaporte de selos e às referências visuais enviadas pelo usuário).
- **Compatibilidade preservada:** chave `localStorage` (`trilha-python-v1`), IDs de mundos/lições/passos (`m1`, `m1l1`...), rota `#conquistas` (agora com rótulo **Diário** e alias `#diario`), sem build step, sem `alert`/`confirm`.

### Arquivos modificados nesta sessão
- `site/floresta.js`
- `site/app.js`
- `site/index.html`
- `site/harness.py`
- `site/harness.js` *(regenerado a partir de `site/harness.py`)*

---

## Linha do Tempo da Conversa (Prompts, Raciocínios e Decisões)

### Turno 1
- **Prompt do usuário:** `"como voce melhoraria esse site"`
- **Análise inicial:** Foi feita uma inspeção dos arquivos iniciais (`site/index.html`, `site/app.js`, `site/harness.py`, `site/conteudo1.js`, `site/conteudo3.js`) antes de puxar as alterações mais recentes da ilha 3D. Foram propostas melhorias em pedagogia (modo Raio-X, diff visual, passo `bug`), UX (etapas clicáveis, tema, backup JSON, Parsons), `harness.py` e novos mundos (11+).

---

### Turno 2
- **Prompt do usuário:** `"ele teve varias alterações, reavalie elas agora"`
- **Análise da nova versão:** Os arquivos haviam sido atualizados com o tema noturno **Floresta** (`Fraunces` + `Plus Jakarta Sans`), poses ilustradas da jiboia (`img/jiboia-*.webp`, `img/rosto-*.webp`), ilha 3D em `site/floresta.js` (modos `mini` e `cheia`, `MeshToonMaterial` + `OutlineEffect`, ciclo de luz por horário, píer, farol) e rota `#ilha`.
- **Diagnóstico dividido em 4 blocos:**
  - **Bloco 1 (Bugs/inconsistências na Ilha 3D):**
    1. Em `floresta.js` (`aoTocar`), `if (!cheia)` retornava antes de testar `k >= 0`, tornando `aoClicar` em `vMapa` código morto (clicar numa placa no Hero abria `#ilha` em vez de selecionar o mundo).
    2. `posInicial()` sempre nascia em `dados.atual` (`mundoAtual()`), fazendo a câmera focar na estação seguinte ao concluir a última lição de um mundo e clicar em *"Ver minha árvore na ilha"*.
    3. O sprite 2D da jiboia (`SpriteMaterial`) ignorava luzes 3D e ficava 100% branco à noite (`?hora=22`).
    4. `modal()` e a gaveta `#itGaveta` não fechavam com `Escape` (e `#itGaveta` não fechava ao clicar fora no mapa 3D).
  - **Bloco 2 (Performance e memória WebGL):**
    1. Ondas do mar recalculavam 9.409 vértices + `gMar.computeVertexNormals()` na CPU a cada frame.
    2. `jiboia3d.js` (21 KB, experimento desativado por padrão) era importado estaticamente no topo de `floresta.js`.
    3. `iniciarHero()` mantinha um `requestAnimationFrame` infinito ocioso só para ler `window.scrollY`.
    4. `destruir()` chamava apenas `renderer.dispose()`, sem liberar geometrias/materiais/texturas procedurais.
  - **Bloco 3 (Vida e navegação na Ilha 3D):**
    1. Brotos nas vagas pendentes + destaque nas árvores de chefão *(posteriormente substituído no Turno 6 pelo conceito de névoa + acampamentos + lampiões)*.
    2. Alternador clicável de horário/clima no badge `.ih-hora`.
    3. Seletor de viagem rápida entre mundos em `#ilha`.
  - **Bloco 4 (Pedagogia e motor de exercícios):**
    1. Etapas `.segs` clicáveis na lição.
    2. Diff visual de saída + dica de "quase acerto" em desafios de `print`.
    3. Reordenação (`↑`/`↓` + drag-and-drop) nos exercícios de Parsons.
    4. Diagnósticos específicos traduzidos em `harness.py` (+ regenerar `harness.js`).
    5. Exportar/importar progresso em JSON na aba Conquistas.

---

### Turno 3 — Execução do Bloco 1
- **Prompt do usuário:** `"Comece pelo bloco 1."`
- **Mudanças aplicadas:**
  - **`site/floresta.js`:**
    - `aoTocar()`: no modo `!cheia`, se `k >= 0 && k < D.mundos.length`, seleciona `sel = k`, chama `op.aoClicar(k)`, atualiza `estacoesCor()` e `rotulos()`; só abre `#ilha` ao clicar fora das placas.
    - `posInicial()`: no modo `cheia`, usa `dados.sel != null ? dados.sel : dados.atual` para nascer na estação da última lição jogada.
    - `corCobra()`: modula `cobra.material.color` entre `0xffffff` (dia) e `0x88a0c2` (noite), aquecendo para `0xffe0b2` quando a jiboia está perto da `lanterna` da estação atual (`d < 5.2`).
  - **`site/app.js`:**
    - `abrirLicao()`: define `MUNDO_SEL = l.mundo`.
    - `modal()`: fecha com tecla `Escape` e limpa o listener ao fechar.
    - `vIlha()` / `pararHome()`: fecha `#itGaveta` com `Escape` e com `pointerdown` no `#mapa3d` (limpando `ILHA_ESC` em `pararHome()`).
- **Validação:** `node --check site/app.js` e validação de parsing em `site/floresta.js` passaram sem erros.

---

### Turno 4 — Execução dos Blocos 2 e 3
- **Prompt do usuário:** `"2 e 3"`
- **Mudanças aplicadas:**
  - **`site/floresta.js`:**
    - **Ondas na GPU:** `matMar.onBeforeCompile` injeta `uniform float uTime` em `#include <begin_vertex>` com a mesma fórmula de onda (`0.045 * sin(...) + 0.035 * cos(...)`); removido `baseMar` e o loop CPU + `computeVertexNormals()` em `passo()`.
    - **Import dinâmico de `jiboia3d.js`:** removido import estático; carregado via `import('./jiboia3d.js')` apenas quando `?jiboia3d` está na URL.
    - **Dispose completo:** helper `reg(x)` registra todas as geometrias, materiais e texturas procedurais criados em `montar()`, liberados em `destruir()` junto com `map` das placas (sem tocar no `cache` compartilhado dos modelos GLB).
    - **Ciclo de horário clicável (`ciclarHora()`):** cicla `window.HORA_ILHA` entre `['auto', 6.8, 12, 18, 19.5, 22]` (com precedência ajustada em `horaAgora()` para que o clique sobrescreva `?hora=` da URL).
    - **Viagem rápida (`irPara(k, rapido)`):** quando `rapido === true`, move a jiboia direto para a estação `k` com pulinho e a câmera desliza suavemente via `C.alvo.lerp`.
    - *(Também foram implementados brotos e orbe de chefão neste turno, posteriormente evoluídos no Turno 6.)*
  - **`site/app.js`:**
    - `iniciarHero()` / `pararHome()`: trocou o `rAF` infinito por listener `{ passive: true }` de `scroll` (`HERO_SCROLL`) agendando `rAF` sob demanda.
    - `dados3D()`: passou `boss: m.licoes.map(l => !!l.boss)`.
    - Hero (`vMapa`) e `#ilha` (`vIlha`): `.ih-hora` virou botão clicável (`data-hora`) conectado a `FL.ciclarHora()`.
    - `#ilha`: adicionado seletor `#itIr` (`.it-ir`) na barra superior `.it-topo` para viagem rápida, sincronizado com `aoClicar` e `aoPerto`.
  - **`site/index.html`:** estilos para `button.ih-hora`, `.it-hora` e `.it-ir` (incluindo responsivo em `max-width: 600px`).
- **Validação:** checagem de sintaxe JS passou sem erros.

---

### Turno 5 — Execução do Bloco 4
- **Prompt do usuário:** `"pode ir para o 4"`
- **Mudanças aplicadas:**
  - **`site/harness.py` + `site/harness.js` (regenerado):**
    - Adicionado `re` e função `_dica(nome, msg)` para diagnósticos específicos em português:
      - `SyntaxError`: aspas abertas, `:` faltando, parênteses/colchetes/chaves não fechados, `=` vs `==`.
      - `TypeError`: `not callable` (ex.: `2(x)` ou sobrescrever `print`/`list`), soma `str + int/float`, número errado de argumentos, `not subscriptable`.
      - `AttributeError`: `'NoneType' object` (esquecer `return` ou `lista = lista.sort()`/`append()`).
      - `NameError`: captura `Did you mean: '...'` do Python 3.10+ e traduz (*"Você quis dizer '...'?"*).
      - `ValueError`: conversão inválida de `int`/`float` e erro de desempacotamento (`values to unpack`).
  - **`site/app.js`:**
    - **Etapas `.segs` clicáveis:** adicionado `LIC.max` e `TIPO_ETAPA`; etapas `k <= LIC.max` renderizam como `<button class="seg">` clicáveis com tooltip, permitindo voltar à teoria e retornar ao desafio sem perder código ou duplicar XP.
    - **Diff visual + quase-acerto (`diffSaida`):** destaca o trecho divergente em `<mark class="diff-bad">` e detecta erros só de maiúsculas/minúsculas, acentos ou espaços/quebras de linha (`.diff-dica`).
    - **Reordenação no Parsons:** peças em *Seu programa* agora ficam em `.tile-row` com botões `↑`/`↓` (`data-mv`) e suporte a HTML5 Drag & Drop (`draggable="true"`).
    - **Backup JSON em Conquistas:** seção *Backup do progresso* com botões **Exportar progresso (.json)** e **Importar progresso (.json)** (validado e fundido com `fundir()`).
  - **`site/index.html`:** estilos para `.segs button.seg`, `.tile-row` / `.tile-mv`, `.diff-bad` e `.diff-dica`.
- **Validação:** `node --check site/app.js` e `node --check site/harness.js` passaram sem erros. *(Nota: `py.exe`/`python.exe` não estavam acessíveis dentro do sandbox, então `site/harness.py` foi revisado manualmente linha a linha.)*

---

### Turno 6 — Mudança de Direção Criativa (Exploração da Ilha + Diário de Campo)
- **Prompt do usuário:** `"nao sei se eu gosto da ideia de ''plantar arvores'', parece nada haver com a tematica, talvez seja mais interessante a ideia de *explorar a ilha, como um explorador, a cobra (você) esta descobrindo a ilha, como você propõe implementar isso"`
- **Proposta apresentada:**
  1. Floresta já nasce completa desde o dia 1; mundos não desbravados ficam sob **Névoa de Exploração** e placas `?`.
  2. Progresso por mundo monta o **Acampamento** (lampiões de trilha por lição, bandeirinha, barraca na metade, fogueira acesa + bandeira dourada ao concluir).
  3. **8 Notas de Campo escondidas pela ilha** (segredos que misturam a ilha com curiosidades reais de Python).
  4. Atualização de toda a narrativa/copy.

---

### Turno 7 — Execução do Pacote Completo (Exploração + Diário + Distintivos)
- **Prompt do usuário:** `"Adorei a ideia, toda essa estetica exploração, acampamento, lampião, escoteiro, ele vai ganhando distintivos ao longo do processo, ele pode ter um livro de exploração aonde ele coloca notas de campo, colagens de foto, dessa maneira ludica que voce falou misturando fatos reais com fatos de python, como um diario de explorador, com collage, quero seguir com pacote completo"`
- **Referências visuais enviadas pelo usuário (2 imagens):**
  1. Grade de 12 **distintivos de escoteiro bordados** (costura pontilhada, formas variadas: círculo, hexágono, losango, escudo, triângulo, quadrado arredondado; ícones de Python com folhas, bússola, lupa com bug, lampião com `{ }`, fogueira, encruzilhada, mochila, caderno, chapéu, montanhas, chave+baú, binóculo com estrelas).
  2. **Diário de Explorador aberto** com capa de couro marrom, cantoneiras douradas, 3 fitas marcadoras embaixo, página esquerda com os distintivos bordados (e espaços tracejados vazios para os pendentes) e página direita com colagem estilo **Polaroid presa com fita crepe**, tachinha dourada e anotações de campo.
- **Mudanças aplicadas:**
  - **`site/floresta.js`:**
    - Floresta completa (`grupoMata`) plantada desde o início usando todas as `vagas`.
    - `placaTextura`: novo estado `'desc'` (cinza-musgo escuro com `?`) para mundos futuros intocados.
    - `grupoNevoa`: nuvens baixas translúcidas (`nevoaMats`, adaptadas à luz dia/noite) sobre mundos não concluídos (`k > 0`), diminuindo de opacidade/escala conforme o progresso e sumindo ao concluir o mundo.
    - `grupoExp`: substituiu o pomar de brotos/árvores por:
      - **Lampiões de trilha** (`criarLampiao`, emissive quente à noite) para cada lição concluída.
      - **Bandeirinha** (`criarBandeira`, dourada quando mundo completo) a partir de 1 lição.
      - **Barraca de expedição** (`criarBarraca`, lona cáqui ou verde-musgo) a partir da metade do mundo.
      - **Fogueira acesa** (`criarFogueira`, chama pulsante em `passo()`) ao concluir o mundo.
    - `grupoSeg` (`SEGREDOS_POS`): **8 pontos de descoberta** em coordenadas andáveis (`pier`, `lago`, `praia_so`, `praia_l`, `centro`, `bosque`, `mirante`, `sul`) com cristal/marco dourado girando e flutuando; clicar nele leva a jiboia até lá e aproximar (`d < 1.55` em `#ilha`) dispara `op.aoSegredo(id)`.
    - Ordem de inicialização ajustada para `plantar()` rodar antes de `aplicarLuz()` (garantindo cor correta da névoa no primeiro frame).
  - **`site/app.js`:**
    - Novo campo `S.notas = {}` em `NOVO()` e `fundir()` (retrocompatível).
    - 2 novas medalhas em `MEDALHAS`: `notas4` (*Naturalista*) e `notas8` (*Cartógrafa da ilha*).
    - `NOTAS_CAMPO`: 8 notas completas (local, título, pista, imagem, legenda polaroid, história unindo a ilha + fato real de Python, e snippet de código): *Zen of Python* (`import this`), troca `a, b = b, a`, origem *Monty Python*, separador `1_000_000`, tudo é objeto (`(42).bit_length()`), `for...else`, fatiamento `[::-1]` e PEP 8.
    - `PATCH_FORMAS` + `distintivoSVG(i, on)`: 10 distintivos escoteiros vetoriais em formas variadas com costura pontilhada (e contorno tracejado vazio quando `on === false`).
    - `descobrirNota(id)`: salva em `S.notas[id]`, dá `+15 XP` + confete, atualiza contador `#itNotas` e abre modal estilo Polaroid com link para o Diário.
    - `vConquistas(app)` (acessível por `#conquistas` e alias `#diario`): renderiza o **Livro Aberto de Exploração** (`.diario-livro`) com página esquerda (10 distintivos clicáveis) e página direita (colagem Polaroid com fita crepe, tachinha, texto, código e paginação `← Anterior / Próxima →` + pontinhos de progresso).
    - Narrativa atualizada em `vMapa`, `dados3D`, `vIlha` (incluindo botão `Diário X/8` na barra superior) e `fimLicao` (*"Voltar ao acampamento na ilha"* + modal com `distintivoSVG` ao fechar mundo).
  - **`site/index.html`:**
    - Aba `Conquistas` renomeada para `Diário` (mantendo `href="#conquistas"`).
    - `<meta name="claude:search">` atualizada para a temática de exploração/acampamento/diário.
    - CSS completo do Diário aberto (`.diario-livro`, `.diario-pag`, `.patches`, `.patch`, `.polaroid`, `.fita`, `.tachinha`, `.fitas-marc`, `.diario-nav`, `.folha-btn`, `.diario-dots`, `.nota-modal`, `.it-diario`).
- **Validação:** `node --check site/app.js`, `node --check site/harness.js` e checagem de parsing de `site/floresta.js` passaram com exit code 0.

---

## Notas Técnicas Importantes para o Claude (Próximos Passos / Cuidados)

1. **`AGENTS.md` precisa ser atualizado se desejar refletir o novo conceito:** `AGENTS.md` ainda menciona "Cada lição concluída planta uma árvore" e "pomar 2x3"; agora a floresta nasce cheia e cada lição acende lampiões/monta acampamento + dissipa névoa + há 8 notas de campo em `S.notas`.
2. **Estado salvo (`trilha-python-v1`):**
   - Novo campo opcional: `S.notas` (`{ [id]: 'YYYY-MM-DD' }`).
   - `trilha-floresta-vista` agora guarda chaves `k:i` (lampiões), `b:k` (bandeiras), `t:k` (barracas) e `f:k` (fogueiras) para animar apenas elementos recém-conquistados.
3. **Regra do `harness.py`:** sempre que editar `site/harness.py`, regenerar `site/harness.js`.
4. **Teste visual recomendado:** abrir o servidor local (`py -3.14 -m http.server 8771 --bind 127.0.0.1 --directory site`) e validar visualmente:
   - Hero (`#mapa`): clique nas placas seleciona o mundo; clique no botão de horário alterna fases; névoa nos mundos futuros.
   - Tela cheia (`#ilha`): andar até os brilhos dourados (ex.: ponta do píer) para disparar o modal de Nota de Campo; testar viagem rápida `#itIr` e botão `Diário`.
   - Aba **Diário** (`#conquistas` / `#diario`): checar renderização do livro aberto no desktop e no mobile, distintivos bordados e Polaroids.
   - Lição: testar etapas `.segs` clicáveis, diff visual em desafio com erro de acento/espaço e reordenação `↑`/`↓` no Parsons.

---

### Turno 8 — Revisão com o site rodando + correções e pacote visual (Claude)
- **Problemas vistos rodando o site:** névoa em discos chapados (brancos de dia, azul-escuros à noite); rótulo "Primeiros passos" por cima do título do hero; "1 / 8" no Diário confundido com contagem; "1 dias"; floresta densa demais; AGENTS.md desatualizado.
- **`site/floresta.js`:** ilha 25% maior (constante `K`), 3 árvores por mundo em vez de 6, clareira de 2,5 em volta das estações, menos jardins/moitas; névoa refeita com sprites macios (`nevoaTextura`) que flutuam devagar; acampamento com modelos do Lakeside Campsite Kit (CC0) em `site/3d/camp/` (lampião, barracas, fogueira + banco + mochila/lenha) posicionados por `lugar()`; fauna por mundos concluídos (`povoar`/`animarFauna`: pato, canoa, raposa, cervo); notas de campo com a bússola do JellySquish Forest Pack + brilho; rótulos do hero desviam do texto.
- **`site/app.js` + `site/index.html`:** distintivos ilustrados recortados das referências (`img/distintivos/`), esboço para mundo começado, costura dourada quando o mundo está dominado na revisão (`dominioMundo`); medalhas Naturalista/Cartógrafa com arte própria; colagem no Diário (`img/colagem/`: washi, tachinha, selo, samambaia, folha, papel kraft, setas de folha, lacre); "pág. N de 8"; "1 dia"; notas com mini-desafio "Decifre a nota" (+15 XP, `S.notasOk`) e botão "Testar no Playground"; achar a nota agora dá +5 XP.
- **Ferramenta nova:** `ferramentas/recortar-adesivos.py` (recorta elementos de pranchas com fundo creme). Pranchas originais em `fontes-arte/`.

### Turno 9 — Bugs visuais e acabamento de jogo (Claude)
- **Bugs:** vagalumes demais e brancos (agora 22, âmbar-limão, piscando um de cada vez); jiboia desenhada por cima das árvores (agora some atrás da mata e aparece como silhueta onde está escondida); ilha do farol no horizonte removida; manchas brancas dos brilhos (novo halo colorido); bússola das notas trocada por selo de papel girando.
- **Estética (pesquisa: silhueta por depth GREATER, bloom, gradação de cor, vinheta, tilt-shift de diorama):** pós-processamento na tela cheia, céu em degradê com sol/lua, vento na vegetação, borboletas de dia, poeira nos passos, faíscas ao achar nota, placa que pula ao chegar, noite mais legível, névoa mais leve.
- Textos da nota do píer e dicas da ilha atualizados (sem farol; "procure os selos de campo").

### Turno 10 — Água, chuva, som e caderneta 3D (Claude)
- Selo girando (PNG) trocado por uma caderneta de explorador 3D flutuando, com pó dourado subindo.
- Água estilizada no mar e no lago: faixas de espuma correndo para a praia, rebentação, linha do fundo, brilhos de sol e anéis de gotas na chuva.
- Dias de chuva aleatórios (~22%, pela data) + botão de nuvem para alternar; céu cinza, sol fraco, chão molhado.
- Som ambiente com os 4 MP3 de uso livre do usuário (praia de dia, praia calma + grilos à noite, chuva/rio), laço sem emenda e botão de mudo.
- Nova ferramenta ferramentas/cortar-mp3.py; originais guardados em fontes-som/.

### Turno 11 — Placas, polaroids e colisão (Claude)
- Poste das placas das estações passou para trás da tábua (não corta mais o número).
- 8 polaroids enviadas pelo usuário recortadas em img/polaroids/ e usadas como foto de cada nota de campo no Diário e no aviso de descoberta.
- Jiboia agora colide com árvores, palmeiras, moitas, pedras, troncos, barracas e postes, deslizando em volta deles.

### Turno 12 — Revisão geral + sugestões do Gemini (Claude)
- Celular: topo da ilha em duas linhas (título não corta mais, zoom some em tela de toque), Trilha mostra a ilha logo na primeira tela.
- Dica da ilha fala em "cadernetas"; nuvens noturnas escuras e translúcidas; miniatura girada para o píer não parecer torre.
- Qualidade automática da ilha (alta/média/leve) + botão de modo leve; som ambiente baixa sob demanda; Pyodide só quando precisa.
- Sincronização com a conta junta os progressos em vez de trocar um pelo outro; testes do corretor isolados em pastas próprias.
- Playground com 3 rascunhos + aba da nota de campo; Raio-X (passo a passo com variáveis) no Playground e nos desafios.
- Efeitos sonoros sintetizados nas lições, notas, lacres e níveis, com botão de som no cabeçalho.
- Novo passo "Caça ao bug" (bugs.js): 10 exercícios, um por mundo, conferidos no harness (bug falha, solução passa).
- Festa na ilha ao concluir um mundo (faíscas na estação e a jiboia segue para o próximo trecho).
- Instalação como app (manifest + service worker rede-primeiro, só em https) e cartão de compartilhamento (og:image).
- Créditos numa linha pequena no rodapé; arquivos sem uso movidos para fontes-arte/sem-uso/ (site de 11 MB para 9,1 MB).

### Turno 13 — Mundos 11 e 12 (Claude)
- Mundo 11, Dados com SQL (sqlite3): tabelas e SELECT, WHERE/ORDER BY com ? (e teste anti SQL injection), COUNT/SUM/AVG/GROUP BY, chefão do caderno de gastos no banco.
- Mundo 12, Testes automatizados: assert, unittest (TestCase, assertEqual, assertRaises), TDD, chefão de senha forte com testes. Os desafios soltam "mutantes" contra os testes do aluno.
- 2 novos passos Caça ao bug (parâmetro do execute sem tupla; teste com valor esperado errado).
- Ilha com 12 estações; distintivos novos d13-dados e d14-testes desenhados com Pillow no estilo bordado.
- Corretor: código roda como __main__ de verdade e com sys.argv fixo (unittest.main() funciona); worker baixa pacotes importados (sqlite3).
- Todos os 156 passos com código conferidos no corretor (exemplos rodam, "preveja" bate, solução passa, código inicial falha).

