# Domine Python do zero em 13 semanas

*Plano de estudos para as férias da UnB entre 2026.2 e 2027.1 (15/12/2026 a 14/03/2027). Montado em 10/12/2026 a partir de pesquisas de ciência da aprendizagem, dados de mercado de 2025–2026 e um catálogo de links abertos e conferidos nessa data. O que não está confirmado aparece marcado como tal.*

Em cerca de **280 horas de estudo efetivo** (uma Semana 0 de preparação e 12 semanas de trabalho), você sai do zero e chega a um perfil competitivo para estágio. Ao final, você escreve programas com funções, classes e testes automatizados, usa Git e ferramentas modernas (uv, ruff, pytest, type hints), analisa dados públicos brasileiros com SQL e pandas e publica um projeto final com IA aplicada.

O plano rende mais do que "assistir a um curso inteiro" por dois motivos. Primeiro, troca horas passivas de vídeo por **recuperação ativa, espaçamento, leitura de código antes da escrita e projetos com feedback**, as técnicas com maior efeito medido na literatura. Segundo, libera a IA em etapas, de tutor que só dá dicas até dupla de programação, na ordem que os estudos de 2023–2026 indicam proteger o aprendizado de iniciantes.

A especialização padrão é **Dados + IA aplicada**, porque estágio em dados/BI é a porta de entrada mais realista no Brasil e em Brasília hoje.

## Resumo executivo: o plano em 5 pontos

- **Calendário fechado.**
  - Semana 0 (15–20/12/2026): instalar tudo, fazer o diagnóstico e criar hábitos.
  - Depois, 12 semanas de 21/12/2026 a 14/03/2027, em 3 fases de 4 semanas. Cada fase termina com uma semana leve (S4; S8, que cai no Carnaval; S12) e uma prova prática de 3 horas sem IA.
  - Natal, Ano-Novo e Carnaval são dias de carga reduzida já planejados.
- **Método baseado em evidência.**
  - Todo dia começa com recuperação: revisão espaçada no Trilha Python e "despejo de memória" do dia anterior. Todo dia termina com um quiz de saída.
  - Cada conceito novo segue Prever → Executar → Investigar → Modificar → Criar (PRIMM).
  - São 4–5 h efetivas por dia, 6 dias por semana, domingo de folga real e 7–9 h de sono.
- **Conteúdo e ferramentas.**
  - **Trilha Python (o site do plano)** [LINK_TRILHA]: os 10 mundos são feitos nas semanas 1–7, e a revisão espaçada é diária do início ao fim.
  - **Curso em Vídeo**, Mundos 1–3 (exercícios #001–#115), é o trilho principal em vídeo.
  - CS50P, Dunossauro, Otávio Miranda e Python Fluente servem para aprofundar.
  - Git, terminal, uv, ruff, pytest e type hints entram na Fase 2.
- **IA com regras por fase.**
  - Fase 1: tutor que só dá dicas.
  - Fase 2: revisor do código que você já escreveu.
  - Fase 3: dupla de programação no modo "gerar e depois compreender".
  - Toda quinta-feira é dia sem IA, porque estudos mostram que IA sem limites piora o desempenho de iniciantes quando a IA é retirada.
- **Mercado e portfólio.**
  - A Fase 3 padrão é **Dados + IA aplicada**: SQL, pandas, visualização e APIs de LLM. Há trilhas alternativas de Backend (FastAPI) e Automação.
  - O plano termina com um projeto final sobre dados públicos brasileiros, com testes, CI, README e um vídeo de 3 minutos.
  - Você também atualiza o LinkedIn e faz uma avaliação final comparada com o diagnóstico da Semana 0.

## Visão geral: 13 semanas, 3 fases, cerca de 280 horas

"Mundo" aparece em dois lugares neste plano. **"Trilha: Mundo N"** é um dos 10 mundos do Trilha Python. **"CeV Mundo N"** é uma playlist do Curso em Vídeo. Não confunda.

| Sem. | Datas | Fase | Tema central | Trilha Python | Projeto da semana | Carga |
|---|---|---|---|---|---|---|
| 0 | ter 15/12 – dom 20/12 | Preparação | Setup, diagnóstico, hábitos, grupo de amigos | Cadastro + 1ª lição (diagnóstico) | "Olá, UnB" + 1º commit | ~10 h |
| 1 | 21/12 – 27/12 | 1 · Fundamentos | print, variáveis, tipos, input, f-strings, if/elif/else | Mundos 1–2 (Primeiros passos, Decisões) | Calculadora de menção + Adivinhe o número | ~20 h (Natal leve) |
| 2 | 28/12 – 03/01 | 1 · Fundamentos | while, for, range, acumuladores, break/continue | Mundo 3 (Repetições) | Jokenpô melhor de 5 + Adivinhe v2 | ~20 h (Ano-Novo leve) |
| 3 | 04/01 – 10/01 | 1 · Fundamentos | Strings, fatias, listas, tuplas, enumerate, zip | Mundos 4–5 (Textos, Listas e tuplas) | Forca + Analisador de texto | ~26 h |
| 4 | 11/01 – 17/01 | 1 · **Semana leve** | Consolidação + **Checkpoint #1** (3 h sem IA) | Sem mundo novo: chefões 1–5 de novo | Jogo da velha | ~15 h |
| 5 | 18/01 – 24/01 | 2 · Estruturas e ferramentas | Dicionários, conjuntos, funções I, terminal, Git | Mundo 6 + 1ª metade do 7 | Task Tracker CLI (em memória) | ~26 h |
| 6 | 25/01 – 31/01 | 2 · Estruturas e ferramentas | Funções II, módulos, exceções, arquivos, uv, ruff, pytest | Fim do Mundo 7 (chefão: CPF) + Mundo 8 | Validador de CPF com pytest + CLI BrasilAPI | ~26 h |
| 7 | 01/02 – 07/02 | 2 · Estruturas e ferramentas | POO, dataclasses, type hints, compreensões, geradores | Mundos 9–10 (Objetos, Python pythônico) | Expense Tracker orientado a objetos | ~26 h |
| 8 | 08/02 – 14/02 | 2 · **Semana leve (Carnaval)** | Git em equipe, CI, depuração + **Checkpoint #2** | Revisão 6–10 + chefões | Conversor de moedas PTAX | ~15 h |
| 9 | 15/02 – 21/02 | 3 · Dados + IA | SQL + pandas | Revisão diária | Inflação e juros (BCB SGS) | ~26 h |
| 10 | 22/02 – 28/02 | 3 · Dados + IA | Visualização, EDA, Streamlit | Revisão diária | EDA Câmara/IBGE + **MVP do projeto final** | ~24 h |
| 11 | 01/03 – 07/03 | 3 · Dados + IA | APIs de LLM, saídas estruturadas, RAG simples | Revisão diária | Projeto final, versão "melhor" | ~26 h |
| 12 | 08/03 – 14/03 | 3 · **Semana de fechamento** | Portfólio, README, LinkedIn, **avaliação final** | Revisão + chefões finais | Projeto final, versão "ótima" + vídeo de 3 min | ~20 h |

A soma dá cerca de 280 horas. É uma estimativa do próprio plano, com base em 4–5 h/dia nos dias normais. Funciona bem acima disso só quem já tem hábito de estudo intenso. Se você só tiver 2–3 h/dia, faça o plano em ritmo de 70%: mantenha os checkpoints e corte primeiro os itens marcados como "opcional".

## Datas da UnB que você não pode perder

As datas abaixo vêm dos calendários oficiais da SAA lidos em 10/12/2026 ([SAA – Calendário Acadêmico de Graduação](https://saa.unb.br/calendario-academico-graduacao/)). Os calendários de matrícula de 2027.1 **ainda não foram publicados**, então as datas de matrícula de fevereiro e março são **estimativas** feitas por analogia com 2026.1. Confira no site da SAA em fevereiro.

| Data | O que acontece | Status |
|---|---|---|
| seg 14/12/2026 | Último dia de aulas de 2026.2 | Confirmado ([PDF 2026.2](https://saa.unb.br/wp-content/uploads/2026/10/2026_2_Calend_Ativ_Grad_02_10_2026.pdf)) |
| até sáb 19/12/2026 | Professores lançam as menções finais no SIGAA; fim do período letivo 2026.2 | Confirmado |
| 22/12 (07h) a 28/12 (23h59) | **Matrícula do Verão 2026.4** (SIGAA > Portal Discente > Ensino > Matrícula on-line > Realizar Matrícula em Turma de Férias). Resultado até as 18h de 30/12 | Confirmado ([PDF 2026.4](https://saa.unb.br/wp-content/uploads/2026/11/2026_4_Calend_Ativ_Grad_04_11_2026.pdf)) |
| 04/01 a 08/01/2027 | Matrícula extraordinária do Verão | Confirmado |
| 11/01 a 17/02/2027 | Aulas do Verão. **Se você se matricular, reduza este plano a cerca de 60% nessas semanas** (veja "Quando algo der errado") | Confirmado |
| 24/12 e 31/12 | Ponto facultativo a partir das 13h → dia leve no plano | Confirmado |
| 25/12 e 01/01 | Natal e Confraternização Universal → folga com "pequi congelado" | Confirmado |
| 08 e 09/02/2027 | Carnaval (ponto facultativo na UnB) → folga ou dia mínimo | Confirmado |
| 10/02/2027 | Quarta-feira de Cinzas (ponto facultativo até 14h) → dia leve | Confirmado |
| ter 23/02/2027 | Início do período letivo 2027.1 | Confirmado ([CEPE 0151/2026](https://saa.unb.br/wp-content/uploads/2026/06/CEPE-0151-2026-Calendarios-2027.pdf)) |
| **~23 a 26/02/2027** | **Matrícula 2027.1** | **Estimativa (não publicada)**: em 2026.1 foi 23–26/02 ([PDF 2026.1](https://saa.unb.br/wp-content/uploads/2026/02/2026_1_Calend_Ativ_Grad_27_02_2026.pdf)) |
| ~01 a 04/03/2027 | Rematrícula 2027.1 | Estimativa |
| ~08 a 12/03/2027 | Matrícula extraordinária 2027.1 | Estimativa |
| seg 15/03/2027 | **Primeiro dia de aulas de 2027.1** (aulas até 16/07/2027, 100 dias letivos) | Confirmado |
| 29/03/2027 | Prazo do pedido de revisão de menção final de 2026.2 | Confirmado |

Um projeto divertido já na Semana 6 é buscar esses feriados pela própria [API de feriados 2027 da BrasilAPI](https://brasilapi.com.br/api/feriados/v1/2027). Em 10/12/2026 ela devolvia o Carnaval em 08/02 e 09/02/2027.

## Por que o plano é assim: a evidência por trás de cada bloco

O plano não segue o modelo "maratona de videoaulas". Cada bloco da rotina corresponde a uma técnica com efeito medido em meta-análises ou em estudos de ensino de programação. As técnicas de prática de programação são inferências a partir de evidências gerais e de matemática/STEM: não existe meta-análise só de cursos de programação para recuperação, espaçamento ou intercalação.

### Testar-se e espaçar rendem mais do que reler (efeitos de g ≈ 0,5 a 0,7)

**A revisão que avaliou 10 técnicas de estudo deu "alta utilidade" a apenas duas: testes práticos (recuperação) e prática distribuída (espaçamento).** Reler, grifar e resumir ficaram com "baixa utilidade" ([Dunlosky et al., 2013](https://doi.org/10.1177/1529100612453266)).

Os números da recuperação:
- Testar-se em vez de reestudar rende **g = 0,50** ([Rowland, 2014](https://doi.org/10.1037/a0037559)) a **g ≈ 0,61** ([Adesope et al., 2017](https://doi.org/10.3102/0034654316689306)).
- Quizzes em sala elevaram o desempenho em **g = 0,50** numa meta-análise de 222 estudos com 48.478 alunos ([Yang et al., 2021](https://doi.org/10.1037/bul0000309)).
- Tentar responder **antes** da aula melhora o aprendizado posterior, mesmo quando a tentativa erra ([Richland, Kornell & Kao, 2009](https://doi.org/10.1037/a0016496)). Por isso o plano faz pré-testes e começa cada aula com "prever a saída".

Os números do espaçamento:
- Espaçar as sessões de recuperação rende **g ≈ 0,74** sobre concentrá-las ([Latimier, Peyre & Ramus, 2021](https://doi.org/10.1007/s10648-020-09572-8)).
- O espaçamento ajuda também habilidades, não só fatos (d ≈ 0,46; [Donovan & Radosevich, 1999](https://doi.org/10.1037/0021-9010.84.5.795)).
- O intervalo ideal cresce com o tempo que você precisa lembrar, e intervalos longos demais custam bem menos do que intervalos curtos demais ([Cepeda et al., 2008](https://doi.org/10.1111/j.1467-9280.2008.02209.x)).

**No plano:**
- Revisão espaçada diária no Trilha Python (sistema Leitner).
- "Despejo de memória" de 5–10 min no início do dia.
- Quiz de saída no fim do dia.
- Prova cumulativa fechada aos sábados.
- **Fila de re-resolução**: refazer do zero, sem olhar a solução antiga, os problemas que custaram caro, em +1 dia, +3–7 dias e +2–3 semanas. Esse calendário é uma heurística; ninguém estudou o espaçamento ideal para re-resolver problemas de código.

**Anki (opcional, para cartões feitos por você).** Se quiser cartões próprios, por exemplo "cartões de bug" para cada erro que tomou mais de 10 minutos:
- Ative o FSRS com retenção desejada entre 0,85 e 0,90 e limite os cartões novos a 10–20 por dia, para manter a revisão em 15–25 min ([manual do Anki](https://docs.ankiweb.net/deck-options.html); [wiki do FSRS](https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-optimal-retention)).
- Faça cartões atômicos, precisos e criados *depois* de entender o assunto ([Matuschak, "How to write good prompts"](https://andymatuschak.org/prompts/)).

### O iniciante aprende mais lendo e completando código antes de escrever do zero

- **Ler e rastrear antes de escrever.** Um estudo multinacional mostrou que muitos alunos terminam a primeira disciplina de programação sem conseguir rastrear nem prever a saída de trechos curtos ([Lister et al., 2004](https://doi.org/10.1145/1041624.1041673)). A habilidade de ler e rastrear código está associada à de escrevê-lo ([Lopez et al., 2008](https://doi.org/10.1145/1404520.1404531)).
- **Exemplos resolvidos com retirada gradual de apoio.** Para iniciantes, estudar exemplos resolvidos vence a resolução de problemas sem guia, porque reduz a carga cognitiva ([Sweller, 1988](https://doi.org/10.1207/s15516709cog1202_4)). Retirar os passos aos poucos (exemplo completo → exemplo com lacunas → problema inteiro) melhora a transferência ([Renkl & Atkinson, 2003](https://doi.org/10.1207/S15326985EP3801_3)).
- **O apoio precisa diminuir.** A ajuda que serve ao novato vira peso quando ele avança ("reversão de expertise"; [Kalyuga et al., 2003](https://doi.org/10.1207/S15326985EP3801_4)). Esse é o mecanismo cognitivo do "tutorial hell": continuar no modo exemplo tempo demais.
- **PRIMM.** Prever, executar, investigar, modificar e criar foi avaliado em 13 escolas com 493 alunos de 11 a 14 anos e trouxe benefício ao progresso. A ressalva é que o estudo foi com adolescentes, não com adultos autodidatas ([Sentance, Waite & Kallia, 2019](https://doi.org/10.1080/08993408.2019.1608781); [resumo prático da Raspberry Pi Foundation](https://static.raspberrypi.org/files/curriculum/quickreads/11-Pedagogy_Summary_PRIMM_V4_2023.pdf)).
- **Problemas de Parsons** (reordenar linhas de código embaralhadas) geraram aprendizado semelhante ao de escrever ou corrigir código, em menos tempo ([Ericson, Margulieux & Rick, 2017](https://doi.org/10.1145/3141880.3141895)). Na versão "faded Parsons", com lacunas nos blocos, foram testados com 237 alunos ([Berkeley ACE Lab](https://acelab.berkeley.edu/projects/faded-parsons)).
- **Rótulos de subobjetivo** ("inicializar acumulador", "atualizar variável do laço") melhoram desempenho e transferência ([Margulieux, Guzdial & Catrambone, 2012](https://doi.org/10.1145/2361276.2361291)).
- **Visualizadores só ajudam com engajamento ativo.** Com ferramentas como o [Python Tutor](https://pythontutor.com/visualize.html), o que conta é como você interage com a visualização (prever, responder, construir), não assistir passivamente ([Hundhausen, Douglas & Stasko, 2002](https://doi.org/10.1006/jvlc.2002.0237)).

**No plano:**
- Nas semanas 1–4, cerca de metade do tempo vai para exemplos, rastreamento e exercícios de completar.
- A partir da Semana 9, o tempo é quase todo de projeto.
- Regra do Python Tutor: **sempre preveja antes de clicar em "Next"**.

### Misturar, explicar e travar de propósito aprofundam o entendimento

- **Intercalar** tipos de problema rende g = 0,42, com efeito maior quando as categorias se confundem facilmente ([Brunmair & Richter, 2019](https://doi.org/10.1037/bul0000209)). Em Python, são exemplos lista vs. tupla vs. set vs. dict, for vs. while e `return` vs. `print`. Intercalar *parece* menos eficaz porque é mais difícil, e por isso os alunos evitam ([Kirk-Johnson, Galla & Fraundorf, 2019](https://doi.org/10.1016/j.cogpsych.2019.101237)).
- **Autoexplicação** ("por que esta linha existe?") rende g = 0,55 ([Bisra et al., 2018](https://doi.org/10.1007/s10648-018-9434-x)).
- **Gerar em vez de só ler** rende d = 0,40 ([Bertsch et al., 2007](https://doi.org/10.3758/BF03193441)). Por isso: digite, nunca cole.
- **Falha produtiva** (tentar antes da instrução e depois comparar com a solução canônica) rende g ≈ 0,36 em conhecimento conceitual, e cerca de 0,58 quando bem implementada. Sem a etapa de consolidação, vira só frustração ([Sinha & Kapur, 2021](https://doi.org/10.3102/00346543211019105)).
- **Programação em dupla** teve efeitos positivos em trabalhos, provas e permanência no curso ([Umapathy & Ritzhaupt, 2017](https://doi.org/10.1145/2996201)).
- **Aprendizagem por projetos** rende d ≈ 0,71 sobre o ensino tradicional ([Chen & Yang, 2019](https://doi.org/10.1016/j.edurev.2018.11.001)), mas para iniciantes precisa de guia ([Kirschner, Sweller & Clark, 2006](https://doi.org/10.1207/s15326985ep4102_1)).
- **Dificuldades desejáveis.** Espaçar, intercalar e testar deixam o estudo *mais difícil na hora* e melhor no longo prazo. O desempenho durante a prática é um mau indicador de aprendizado ([Bjork & Bjork, 2011](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf)).

A meta do plano é acertar cerca de **70–85% dos exercícios de prática**. Essa faixa é uma heurística, não um número medido em estudo. Se você acerta 100%, está fácil demais. Se acerta menos de 60% e não tem caminho para melhorar, a dificuldade deixou de ser desejável.

### Sono, exercício e pausas fazem parte do estudo

- **Memória de trabalho.** Ela guarda cerca de **4 blocos de informação** ([Cowan, 2001](https://doi.org/10.1017/S0140525X01003922)). Por isso, nas semanas 1–4, o plano introduz só **1–2 conceitos novos por dia**.
- **Limite diário de esforço.** A prática deliberada foi descrita como sustentável por um número limitado de horas por dia, cerca de 4 entre profissionais de elite ([Ericsson, Krampe & Tesch-Römer, 1993](https://doi.org/10.1037/0033-295X.100.3.363)). O teto de 4–5 h de trabalho realmente esforçado vem daí. É uma inferência, não um número testado em autodidatas de programação.
- **Pausas.** Num estudo com 87 universitários, pausas **pré-planejadas** (24/6 ou 12/3 minutos) melhoraram o humor e a eficiência em relação a pausas improvisadas ([Biwer et al., 2023](https://pubmed.ncbi.nlm.nih.gov/36859717/)). O método "Flowtime" (trabalhar até o foco cair e pausar proporcionalmente) teve fadiga crescendo mais devagar e produtividade igual ([Smits, Wenzel & de Bruin, 2025](https://www.mdpi.com/2076-328X/15/7/861)). O 25/5 não tem nada de mágico: escolha um formato e mantenha.
- **Sono.**
  - Privação de sono prejudica a codificação de memórias novas no dia seguinte ([Yoo et al., 2007](https://doi.org/10.1038/nn1851)).
  - Dormir logo depois de estudar ajuda a lembrar ([Gais, Lucas & Born, 2006](https://doi.org/10.1101/lm.132106)).
  - Dormir entre duas sessões reduziu a prática necessária para reaprender e melhorou a retenção de longo prazo ([Mazza et al., 2016](https://doi.org/10.1177/0956797616659930)).
  - Um cochilo num dia intenso preservou melhor a retenção do que usar essa hora para estudar mais ([Cousins et al., 2019](https://doi.org/10.1093/sleep/zsy207)).
  - A recomendação para a sua idade é de **7–9 h** por noite ([Hirshkowitz et al., 2015](https://doi.org/10.1016/j.sleh.2014.12.010)).
- **Exercício.**
  - Exercício aeróbico tem efeito positivo na memória ([Roig et al., 2013](https://doi.org/10.1016/j.neubiorev.2013.06.012)).
  - Cerca de **35 min de exercício intervalado 4 horas depois de aprender** melhoraram a retenção medida 48 h depois. O mesmo exercício feito logo após a aula não teve esse efeito ([van Dongen et al., 2016](https://doi.org/10.1016/j.cub.2016.04.071)).
- **Descanso de verdade.** Desligamento psicológico, relaxamento e hobbies no tempo livre predizem recuperação e bem-estar ([Sonnentag & Fritz, 2007](https://doi.org/10.1037/1076-8998.12.3.204)). Daí o **domingo sem código**.

### O hábito leva cerca de 66 dias; planos "se-então", registro e amigos seguram o ritmo

- **Tempo até o hábito.** A mediana foi de **66 dias** (faixa de 18 a 254), e **perder um único dia não atrapalhou** a formação do hábito ([Lally et al., 2010](https://doi.org/10.1002/ejsp.674)). O plano tem 84 dias a partir de 21/12, então o estudo deve ficar automático perto do fim. Até lá, conte com esforço e siga a regra "**nunca falhe dois dias seguidos**".
- **Planos "se-então".** "Se eu terminar o café às 8h, então abro o Trilha e faço a revisão" tem efeito médio-grande no cumprimento de metas: d = 0,65 em 94 testes ([Gollwitzer & Sheeran, 2006](https://doi.org/10.1016/S0065-2601(06)38002-1)).
- **Registro do progresso.** Monitorar o progresso rende d = 0,40, e o efeito é maior quando o progresso é **registrado por escrito ou relatado publicamente** ([Harkin et al., 2016](https://doi.org/10.1037/bul0000025)).
- **Metas e prazos.** Metas específicas e desafiadoras vencem o "faça o seu melhor" ([Locke & Latham, 2002](https://doi.org/10.1037/0003-066X.57.9.705)). Prazos externos regulares funcionam melhor do que prazos que você mesmo escolhe ([Ariely & Wertenbroch, 2002](https://doi.org/10.1111/1467-9280.00441)). Daí os **demo days quinzenais com amigos**.
- **Motivação.** A motivação intrínseca depende de **autonomia, competência e pertencimento** ([Ryan & Deci, 2000](https://doi.org/10.1037/0003-066X.55.1.68)). Recompensas concretas esperadas por cada tarefa corroem essa motivação, enquanto feedback informativo a fortalece ([Deci, Koestner & Ryan, 1999](https://doi.org/10.1037/0033-2909.125.6.627)).
- **Estudar com outras pessoas.**
  - Aprender em pequenos grupos rende d ≈ 0,51 em desempenho e cerca de 0,46 em persistência ([Springer, Stanne & Donovan, 1999](https://doi.org/10.3102/00346543069001021)).
  - Explicar o conteúdo para outra pessoa depois de estudar melhorou o aprendizado tardio ([Fiorella & Mayer, 2013](https://doi.org/10.1016/j.cedpsych.2013.06.001)).
- **Sentir que aprendeu não é aprender.**
  - 84% dos estudantes relatam reler como estratégia ([Karpicke, Butler & Roediger, 2009](https://doi.org/10.1080/09658210802647009)).
  - Aulas ativas ensinam mais, mas *parecem* ensinar menos ([Deslauriers et al., 2019](https://doi.org/10.1073/pnas.1821936116)).
  - Um professor fluente aumenta a *sensação* de aprender, não o aprendizado ([Carpenter et al., 2013](https://doi.org/10.3758/s13423-013-0442-z)).
  - Diários de aprendizagem com perguntas que pedem organização e monitoramento melhoram resultados ([Nückles, Hübner & Renkl, 2009](https://doi.org/10.1016/j.learninstruc.2008.05.002)). É por isso que o seu TIL diário tem perguntas fixas.

### 13 mitos que este plano evita de propósito

| Mito | O que a evidência mostra | Fonte |
|---|---|---|
| "Sou visual, então aprendo com vídeo" | Não há evidência de que adaptar o ensino ao "estilo de aprendizagem" ajude | [Pashler et al., 2008](https://doi.org/10.1111/j.1539-6053.2009.01038.x) |
| "Reler e grifar fixa o conteúdo" | Técnicas de baixa utilidade | [Dunlosky et al., 2013](https://doi.org/10.1177/1529100612453266) |
| "Um hábito se forma em 21 dias" | Mediana de 66 dias (de 18 a 254) | [Lally et al., 2010](https://doi.org/10.1002/ejsp.674) |
| "10.000 horas resolvem tudo" | A prática deliberada explica só 4% da variância de desempenho em educação | [Macnamara et al., 2014](https://doi.org/10.1177/0956797614535810) |
| "Pirâmide de aprendizagem (10% lendo, 90% ensinando)" | Os percentuais não têm origem empírica | [Letrud & Hernes, 2018](https://doi.org/10.1080/2331186X.2018.1518638) |
| "A atenção dura 10 minutos" | Afirmação mal sustentada | [Bradbury, 2016](https://doi.org/10.1152/advan.00109.2016) |
| "Pomodoro tem de ser 25/5" | Pausas planejadas ajudam; o formato exato não importa | [Biwer et al., 2023](https://pubmed.ncbi.nlm.nih.gov/36859717/); [Smits et al., 2025](https://www.mdpi.com/2076-328X/15/7/861) |
| "Entendi o vídeo, então aprendi" | A fluência infla a sensação de saber | [Carpenter et al., 2013](https://doi.org/10.3758/s13423-013-0442-z) |
| "Iniciante aprende melhor descobrindo sozinho" | Orientação explícita vence a descoberta pura | [Kirschner, Sweller & Clark, 2006](https://doi.org/10.1207/s15326985ep4102_1) |
| "Usar IA desde o dia 1 acelera" | Iniciantes com IA sem limites foram pior quando a IA saiu (−17% na prova; 17 pontos a menos em compreensão) | [Bastani et al., 2025](https://doi.org/10.1073/pnas.2422633122); [Anthropic, 2026](https://www.anthropic.com/research/AI-assistance-coding-skills) |
| "Apps de treino cerebral transferem para tudo" | Há pouca transferência para habilidades distantes | [Simons et al., 2016](https://doi.org/10.1177/1529100616661983) |
| "Virar a noite antes do prazo compensa" | Concentrar o estudo perde para espaçar, e o sono perdido prejudica o dia seguinte | [Cepeda et al., 2006](https://doi.org/10.1037/0033-2909.132.3.354); [Yoo et al., 2007](https://doi.org/10.1038/nn1851) |
| "Prêmio para cada tarefa me mantém motivado" | Recompensas esperadas corroem a motivação intrínseca | [Deci, Koestner & Ryan, 1999](https://doi.org/10.1037/0033-2909.125.6.627) |


## A rotina: 4–5 horas efetivas por dia, 6 dias por semana

### O dia normal, bloco a bloco

Os horários são sugestões. Coloque o bloco de conceito novo no seu horário de pico de energia e deixe a revisão para os momentos de energia mais baixa. No verão de Brasília, as tardes são quentes e têm chuva frequente, então dividir o estudo entre manhã e fim de tarde costuma funcionar bem. Isso é uma inferência sobre o contexto, não um resultado de estudo.

| Bloco | Horário sugerido | Duração | O que fazer |
|---|---|---|---|
| Aquecimento | 8h00 | 15–20 min | Revisão espaçada do Trilha Python (Leitner) e "despejo de memória": escreva num arquivo em branco, sem consultar, o que aprendeu ontem, com sintaxe |
| Bloco 1 · conceito novo | 8h20 | 75–90 min | Aula-padrão PRIMM (abaixo), com 1–2 conceitos no máximo nas semanas 1–4 |
| Pausa | 9h50 | 15–20 min | Andar, beber água, ficar longe de telas |
| Bloco 2 · prática | 10h10 | 75–90 min | Desafios do Trilha, exercícios do Curso em Vídeo, 1 conjunto misturado de 3–5 problemas e itens da fila de re-resolução |
| Almoço e descanso | 11h40 | 60–90 min | Cochilo opcional de 10–30 min |
| Bloco 3 · projeto | 13h30 ou 16h | 60–90 min | Projeto da semana, seguindo as regras de IA da fase |
| Fechamento | depois do bloco 3 | 10–15 min | Quiz de saída (preveja sua nota antes), TIL do dia, 3–8 itens novos de revisão e a primeira tarefa de amanhã |
| Exercício | 17h–18h | 30–40 min | Aeróbico (caminhada, corrida, bike, natação), cerca de 4 h depois do bloco da manhã |
| Noite (opcional) | antes de dormir | 10–15 min | Revisão leve (reler o TIL ou fazer algumas revisões), nunca conteúdo novo |

**Total efetivo:** cerca de 4h a 5h. Passar de 5 h de trabalho *esforçado* não compensa. Se sobrar disposição, faça só trabalho leve: ler documentação, assistir a uma palestra, organizar anotações.

### Dias leves, dias mínimos e feriados

- **Dia leve (cerca de 2 h).** Aquecimento de 15 min, um bloco de 60–75 min de prática ou revisão, 30 min de projeto e 10 min de fechamento. Vale para 24/12, 31/12, 10/02 e para as semanas leves (S4, S8, S12).
- **Dia mínimo (cerca de 20 min).** Revisão do Trilha e um problema resolvido. **Conta para a ofensiva.** Use em dias ruins, de viagem ou de doença. Ele protege a continuidade, e um único dia perdido não prejudica o hábito ([Lally et al., 2010](https://doi.org/10.1002/ejsp.674)).
- **Folga com "pequi congelado".** Todo domingo, além de 25/12, 01/01, 08/02 e 09/02. Planeje os congelamentos de antemão, em vez de quebrar a ofensiva sem querer.

### A aula-padrão PRIMM, de 60–90 minutos

Use este roteiro sempre que um conceito novo aparecer, sobretudo nas semanas 1–7.

1. **Prever (5 min).** Leia um trecho de 5–15 linhas, como o exemplo da lição do Trilha ou do vídeo, e escreva no papel a saída esperada, sem executar.
2. **Executar (2 min).** Rode o trecho e compare com a sua previsão.
3. **Investigar (10–15 min).** Execute passo a passo no Python Tutor. Escreva um comentário com *por que* em cada linha, por exemplo `# uso set porque só importa pertencer, e a busca é O(1)`. Responda a 3 perguntas, como "e se n = 0?" ou "qual variável é o acumulador?".
4. **Modificar (15 min).** Faça 2–3 mudanças de dificuldade crescente, como trocar soma por média ou validar a entrada.
5. **Criar (20–30 min).** Escreva, num arquivo em branco, um programa novo que use o conceito. Antes, nas semanas 1–3, faça 1–2 exercícios de completar ou de Parsons: embaralhe as linhas de uma solução e reordene.
6. **Recuperar (5 min).** Escreva 2–3 itens de revisão e uma linha no TIL.

Nas suas anotações, guarde um **molde com rótulos** para cada padrão. Exemplo do padrão acumulador: (1) inicializar o resultado; (2) percorrer os dados; (3) testar a condição; (4) atualizar o resultado; (5) devolver ou mostrar o resultado. Criar seus próprios rótulos pode funcionar ainda melhor ([Morrison et al., via CORE](https://core.ac.uk/works/77773088)).

### O ritmo da semana

| Dia | Foco | Ritual especial |
|---|---|---|
| Segunda | Conceito novo + projeto | Definir a meta da semana no Trilha e escrever 3 planos "se-então" |
| Terça | Conceito novo + prática | — |
| Quarta | Conceito novo + prática | **Programação em dupla** com um amigo (60–90 min, trocando piloto e navegador a cada 15–20 min) |
| Quinta | **Dia sem IA** | Nenhuma IA, nem o tutor do site. **Kata misturado cronometrado**: 5 problemas sem rótulo, em que você precisa escolher a ferramenta certa |
| Sexta | Conceito novo + chefão | Enfrentar o chefão do mundo no Trilha e fechar a versão da semana do projeto |
| Sábado | **Revisão semanal** (60–90 min) + entrega | Prova cumulativa fechada (20–30 min); revisar o registro de erros; **"ensine um amigo"** (explicar o conceito mais difícil da semana ou gravar um vídeo de 5–10 min); **demo day** em semanas pares; planejar a próxima semana |
| Domingo | **Folga real** | Sem código. Use um pequi congelado |

### Cinco regras de ouro contra o "tutorial hell"

1. **Janela de luta.** Diante de um problema novo, insista sozinho por 15–25 min (Fase 1) ou 30–45 min (Fase 3) antes de pedir ajuda, anotando as tentativas. Esses tempos são heurísticos.
2. **Escada de dicas**, nesta ordem:
   1. Releia o enunciado e escreva casos de teste.
   2. Rastreie à mão ou no Python Tutor.
   3. Consulte a documentação.
   4. Peça uma *dica*, não código, ao tutor.
   5. Leia a solução, feche e refaça de memória no dia seguinte, comparando por escrito a sua tentativa com a solução.
3. **Proporção vídeo:código de no máximo 1:2** a partir da Semana 3.
4. **"Feche a aba e reconstrua".** Depois de qualquer tutorial, refaça o projeto do zero no dia seguinte, sem o vídeo, e acrescente 2 funcionalidades que o tutorial não tinha.
5. **"Eu sei X" só vale** se você (a) escreve do zero sem consulta, (b) explica *por que* funciona e (c) resolve um problema inédito com isso. Se a recuperação de ontem ficou abaixo de cerca de 70%, não comece conceito novo: consolide primeiro.

**Protocolo do patinho de borracha (para depurar):**
1. Diga o comportamento esperado e o real.
2. Explique o código linha a linha, em voz alta ou por escrito.
3. Formule uma hipótese.
4. Teste a hipótese com `print` ou com o depurador.
5. Só então pesquise ou pergunte à IA.

O mecanismo por trás disso é a autoexplicação. Não existe estudo controlado do "patinho" em si.

## IA no estudo: tutor, depois revisor, depois dupla

### O que os estudos de 2023–2026 mostram

As evidências apontam na mesma direção: **IA melhora o desempenho imediato, mas muitas vezes não melhora, e às vezes piora, o aprendizado durável, sobretudo quando é usada para obter respostas.**

- **Anthropic, janeiro de 2026.** Num experimento controlado com 52 engenheiros, a maioria júnior, aprendendo a biblioteca assíncrona Trio:
  - O grupo com IA fez **cerca de 50% no teste de compreensão, contra cerca de 67%** de quem programou à mão (d = 0,738; p = 0,01), uma diferença de "duas notas".
  - A maior diferença apareceu em **depuração**.
  - O ganho de velocidade não foi estatisticamente significativo.
  - Quem usou o padrão "gerar e depois compreender" fez cerca de 86%; quem só delegou fez cerca de 39%.
  - O teste foi aplicado logo após a tarefa, sem medir retenção de longo prazo.
  - Fontes: [Anthropic](https://www.anthropic.com/research/AI-assistance-coding-skills); [arXiv 2601.20245](https://arxiv.org/abs/2601.20245).
- **PNAS 2025.** Num experimento de campo com cerca de 1.000 alunos do ensino médio na Turquia (matemática):
  - O GPT sem restrições elevou o desempenho na prática em 48%, mas os alunos foram **17% piores que o grupo controle na prova sem IA**.
  - Um "GPT Tutor" que só dava dicas elevou a prática em 127% e empatou com o controle na prova.
  - Os alunos superestimaram o quanto aprenderam.
  - Fonte: [Bastani et al., 2025](https://doi.org/10.1073/pnas.2422633122).
- **Iniciantes em Python com Codex.** Com 69 iniciantes de 10 a 17 anos, a vantagem do grupo com IA na retenção após uma semana **não foi significativa**, e quem já sabia mais se beneficiou mais ([Kazemitabaar et al., 2023](https://arxiv.org/abs/2302.07427)).
- **Substituir vs. complementar.** Em experimentos de aprender a programar, usar o LLM para *substituir* atividades (gerar soluções) deu um entendimento mais raso. Usá-lo para *complementar* (pedir explicações) melhorou o entendimento. LLMs ajudaram quem tinha mais base e **prejudicaram quem tinha menos**. As versões do preprint diferem na conclusão geral ([Lehmann, Cornelius & Sting, arXiv 2409.09047](https://arxiv.org/abs/2409.09047)).
- **"Preguiça metacognitiva".** O ChatGPT melhorou as notas da tarefa, mas não o conhecimento nem a transferência ([Fan et al., 2025](https://arxiv.org/abs/2412.09315)). Uma revisão de 2025 sobre IA generativa no ensino de programação conclui que os ganhos de aprendizado são **mistos**, e que alunos mais fracos tendem a aceitar a saída da IA sem entender ([revisão ep-journals, 2025](https://www.ep-journals.org/articles/generative-ai-in-programming-education-a-review-of-learning-support-774a8ca0/pdf)).

Você começa do zero, que é justamente o grupo em que os danos são maiores. Ao mesmo tempo, o mercado exige fluência com IA. Em 2026, 66% dos desenvolvedores usam agentes de código e 93% dizem que a saída da IA precisa de verificação de fonte antes de merecer confiança ([Stack Overflow, out/2026](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)). A solução é **liberar a IA aos poucos**, como se faz com os exemplos resolvidos.

### Regras por fase

| Fase | Semanas | Papel da IA | Pode | Não pode |
|---|---|---|---|---|
| **1 · Tutor** | 1–4 | Professor socrático que só dá dicas, como o tutor do Trilha Python | Explicar uma mensagem de erro *depois* de você formular uma hipótese; explicar um conceito de outro jeito; gerar exercícios extras e quizzes de "prever a saída"; testar você sobre o conteúdo de ontem; conferir a sua autoexplicação | Autocompletar de IA no editor (deixe o Copilot e similares **desligados**); pedir a solução; colar código |
| **2 · Revisor** | 5–8 | Revisor de código | Tudo da Fase 1, mais **revisão do seu código depois que ele funciona** ("o que não é pythônico? que casos de borda quebram?"); sugerir casos de teste, que *você* escreve | Colar sugestões. Redigite cada mudança e saiba explicar cada linha |
| **3 · Dupla** | 9–12 | Programador parceiro no modo "gerar e depois compreender" | Gerar código repetitivo (configuração de argparse, esqueleto de testes, layout do Streamlit); explicar uma biblioteca nova; discutir alternativas de projeto | Entregar código que você não sabe explicar. Lógica central, depuração e testes começam por você, e cada linha gerada recebe um comentário `# por quê` |

**Regras que valem em todas as fases:**
- Respeite a janela de luta antes de pedir ajuda.
- **Quinta-feira sem IA**, com um kata cronometrado que funciona como "prova de transferência".
- **Depuração começa por você**, porque foi onde a diferença do estudo da Anthropic foi maior.
- Todo problema resolvido com ajuda da IA vai para a **fila de re-resolução** e é refeito sem IA 2–7 dias depois.

### O prompt do tutor e o diário de uso de IA

Salve este prompt no assistente que você usar fora do Trilha:

> *"Você é meu tutor de Python. Nunca escreva a solução completa. Faça perguntas socráticas, dê no máximo uma dica por vez, e me peça para prever a saída antes de explicar. Se eu pedir código, mostre apenas um exemplo análogo, não a solução do meu exercício."*

No TIL diário, marque cada uso de IA como **dica**, **explicação** ou **código**. Se "código" passar de cerca de 20% dos usos numa semana, volte às regras da Fase 1 por uma semana. O limite de 20% é heurístico.

## Mercado 2026–2030: Python abre a porta; SQL, testes e capacidade de verificar fazem você entrar

### Python lidera os rankings, mas sozinho não diferencia ninguém

No fim de 2026, Python está entre os primeiros em todos os índices:
- **1º no TIOBE** em novembro de 2026, com 20,86% ([TechRepublic, nov/2026](https://www.techrepublic.com/de/article/news-tiobe-november-2026-java-overtakes-cpp/)).
- **1º no ranking de empregos do IEEE Spectrum 2025**, encerrando quatro anos de SQL no topo ([i-programmer](https://i-programmer.info/news/99-professional/18338-python-supreme-in-era-of-ai.html)).
- Cerca de **58% de uso** na pesquisa Stack Overflow 2026, empatado com SQL e HTML/CSS e atrás de JavaScript (62%). Python é a linguagem que os desenvolvedores mais querem usar no próximo ano (33,4%), segundo o resumo da TechRepublic ([Stack Overflow, 06/10/2026](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/); [TechRepublic](https://www.techrepublic.com/article/news-stack-overflow-2026-javascript-rust-python/)).
- No GitHub, TypeScript passou Python em contribuidores mensais em agosto de 2025. Python segue em 2º e cresceu 118% na comunidade em 2026.
- O mesmo relatório mostra que o **Brasil tem 10,2 milhões de desenvolvedores (4º país)** e que **mais de 40% dos pull requests começaram de um rascunho de agente de IA** em setembro de 2026, contra 17% em março ([GitHub Octoverse 2026](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).

Duas conclusões para você:
- **Concorrência.** Metade dos usuários de Python tem até 2 anos de experiência profissional, então a entrada está cheia de iniciantes ([JetBrains/PSF 2024](https://lp.jetbrains.com/python-developers-survey-2024/)).
- **Papel do júnior.** Quando agentes escrevem o primeiro rascunho, o valor do júnior passa a ser **ler, testar, depurar e integrar**. Por isso o plano insiste em rastreamento, pytest e "explique cada linha".

A tendência técnica até 2030 reforça essa direção:
- O Python 3.14 (outubro de 2025) trouxe a versão sem GIL ("free-threaded") com suporte oficial, mas opcional, e um JIT experimental desligado por padrão ([python.org](https://python.org/downloads/release/python-3140); [What's New 3.14](https://docs.python.org/3/whatsnew/3.14.html)).
- As ferramentas que estão dominando o ecossistema são escritas em Rust: [uv](https://docs.astral.sh/uv/), [ruff](https://docs.astral.sh/ruff/) e [Polars](https://pola.rs/).
- Python tende a seguir como a **linguagem que orquestra dados e IA**. Tipagem, testes e domínio das ferramentas envelhecem melhor do que decorar sintaxe.

### No Brasil, a porta de entrada é estágio, de preferência em dados/BI

- **Peso do estágio.** No Brasil, **31% das vagas de tecnologia são de nível júnior** (incluindo estágio e aprendiz), 59% pedem pleno ou sênior, e **o estágio responde por 39% das entradas na área** (estudo Inteli + WKS sobre cerca de 20 mil vagas de abril a junho de 2025, publicado em 2026; [Descomplica, 14/08/2026](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)).
- **Funções em alta.** O Guia Salarial Robert Half 2027 (novembro de 2026) lista **analista de dados e BI** entre as funções mais procuradas. Ciência e engenharia de dados, automação e IA generativa estão entre as habilidades que elevam salário, e **41% dos empregadores já pagam mais por experiência com IA generativa** ([O Hoje, 22/11/2026](https://ohoje.com/2026/11/22/profissionais-de-ti-podem-ganhar-ate-r-282-mil-por-mes-em-2027-aponta-guia-salarial/)).
- **Brasília.** Órgãos federais, empresas públicas e fornecedores de tecnologia para governo contratam muitos estagiários. Um exemplo: a Mirante Tecnologia tinha 83 vagas abertas, pelo menos 7 ligadas a IA ([IT Forum](https://itforum.com.br/?p=9626388)). O HUB-UnB mantém um programa de Residência em TIC ([edital HUB-UnB](https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-centro-oeste/hub-unb/ensino-e-pesquisa/pesquisa/residencia-em-tecnologia-da-informacao-e-comunicacao-tic/edital-projeto_residencia_em_tic_53-docx.pdf)).
- **Déficit de profissionais.** O Brasil formou cerca de 464 mil profissionais de TIC entre 2019 e 2024, para uma demanda de 665 mil, um déficit de 30,2%. Mas a maior parte do crescimento recente veio fora da CLT ([Brasscom via DCD](https://www.datacenterdynamics.com/br/not%C3%ADcias/relat%C3%B3rio-da-brasscom-projeta-33-mil-novas-vagas-clt-no-setor-de-tic-no-brasil-at%C3%A9-2026/)).

**Leitura por carreira, para quem está começando.** É uma síntese, não um dado medido.
- **Dados/BI:** em alta, e a melhor porta de entrada.
- **Engenharia de dados:** em alta, mas com poucas vagas realmente júnior.
- **Engenharia de IA/LLM:** a que mais cresce, mas concentrada em perfis sêniores; funciona melhor como camada sobre dados ou backend.
- **Backend:** demanda estável e entrada concorrida.
- **Automação:** útil em estágios e no setor público, mas raramente é uma carreira sozinha.
- **QA:** teste automatizado vale mais do que teste manual.

### Ranking de habilidades para estágio e júnior (síntese de 2026)

| # | Habilidade | Por quê (dado e data) | Onde entra no plano |
|---|---|---|---|
| 1 | **Python básico + resolução de problemas** | Base de tudo; Python é 1º no ranking de empregos do IEEE 2025 ([i-programmer](https://i-programmer.info/news/99-professional/18338-python-supreme-in-era-of-ai.html)) | S1–S8 |
| 2 | **SQL** | 58% de uso no SO 2026 ([SO](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)); aparece em mais da metade das vagas de engenharia de dados, numa amostra pequena de jul/2026 ([moderndataengineering.dev](https://moderndataengineering.dev/docs/career/skills-in-demand)) | S9, aprofundado no semestre |
| 3 | **Git/GitHub + terminal** | Pressuposto em quase toda vaga; é o canal do seu portfólio | S0, S5, S8 |
| 4 | **pandas/NumPy + visualização + notebooks** (+ Power BI para BI) | pandas (80%) e NumPy (75%) lideram as bibliotecas de dados na pesquisa ([JetBrains/PSF 2024](https://lp.jetbrains.com/python-developers-survey-2024/)); analista de dados/BI em alta ([Robert Half 2027](https://ohoje.com/2026/11/22/profissionais-de-ti-podem-ganhar-ate-r-282-mil-por-mes-em-2027-aponta-guia-salarial/)) | S9–S10 |
| 5 | **HTTP e APIs** (consumir com requests; criar com FastAPI + Pydantic) | FastAPI 38%, Django 35%, Flask 34% ([JetBrains/PSF 2024](https://lp.jetbrains.com/python-developers-survey-2024/)) | S5–S6 (consumir); trilha Backend |
| 6 | **Testes e qualidade**: pytest, type hints, ruff, uv | 53% usam pytest e **36% não testam nada**, então testar é um diferencial barato ([JetBrains/PSF 2024](https://lp.jetbrains.com/python-developers-survey-2024/)) | S6–S8 e todos os projetos depois |
| 7 | **Docker + CI básico** | 53% rodam código em containers; GitHub Actions é o CI mais usado (35%) ([JetBrains/PSF 2024](https://lp.jetbrains.com/python-developers-survey-2024/)) | CI na S8; Docker no semestre |
| 8 | **Fundamentos de uma nuvem** (AWS primeiro) | AWS aparece em 11,3% de 360 mil vagas ([Qarera, 2026](https://www.qarera.com/reports/most-in-demand-skills-2026)) | Semestre 2027.1 |
| 9 | **Aplicações com LLM**: APIs, saídas estruturadas, RAG, chamada de ferramentas/MCP, avaliações | "IA" é a habilidade mais pedida em 2026 ([Qarera](https://www.qarera.com/reports/most-in-demand-skills-2026)); vagas que mencionam IA oferecem mais de R$10 mil duas vezes mais (16,2% vs. 8,1%) ([Descomplica](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)) | S11 |
| — | **Inglês técnico** (transversal) | Entre as vagas com salário informado, 46,2% das que pedem inglês ficam na faixa de R$5–10 mil, contra 22,3% das que não pedem ([Descomplica](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)) | Todo dia: docs em inglês, README bilíngue |

O ranking é uma síntese dos dados acima: não existe base de vagas brasileiras com porcentagem por ferramenta. Frameworks como LangChain valem menos do que entender a API e os padrões por baixo deles, porque frameworks mudam rápido.

### Salários e bolsas, com data e fonte

| Posição | Valor | Fonte e data |
|---|---|---|
| Estágio em órgão federal (IN 213/2019), graduação | R$787,98 (4 h/dia) ou R$1.125,69 (6 h/dia) | [Edital ITI 01/2026](https://www.gov.br/iti/pt-br/canais_atendimento/Edital_01_2026.pdf) |
| Estágio no CADE (coordenação de TI) | R$1.055,89 (4 h) ou R$1.508,42 (6 h) | [CADE](https://www.gov.br/cade/pt-br/assuntos/noticias/cade-abre-duas-vagas-de-estagio-para-coordenacao-geral-de-tecnologia-da-informacao-cgti) |
| Estágio na Dataprev (sede em Brasília, seleção via CIEE) | Bolsa de R$1.575,60; cerca de R$2,4 mil com benefícios | [Engenharia 360, 2026](https://engenharia360.com/vagas-de-estagio-dataprev-em-2026/) |
| Estágio de TI (boletim do IFB) | R$1.386,73/mês | [IFB, fev/2026](https://www.ifb.edu.br/attachments/article/45851/Boletim%20de%20Est%C3%A1gio%2007.2026_Semana%2016.02.2026%20a%2020.02.2026.pdf) |
| Desenvolvedor Python (média nacional, CBO 3171-10) | R$6.103,56/mês | [Salario.com.br](https://www.salario.com.br/profissao/desenvolvedor-python-cbo-317110/) (data não clara) |
| Profissionais de dados | De cerca de R$4 mil (júnior) a R$17 mil (sênior) | [Data Hackers](https://www.datahackers.news/p/data-science-o-que-e-quanto-ganha) (sem data; tratar como antigo) |
| Cientista de dados | R$14.700–24.600 (mediana de R$19.100) | [Robert Half 2026 via Canaltech](https://canaltech.com.br/mercado/salario-de-r-19-mil-guia-mostra-as-profissoes-de-tecnologia-em-alta-em-2026/) |
| Engenheiro(a) de IA | Até R$28.200 | [Robert Half 2027, nov/2026](https://ohoje.com/2026/11/22/profissionais-de-ti-podem-ganhar-ate-r-282-mil-por-mes-em-2027-aponta-guia-salarial/) |
| Dev brasileiro experiente em empresa estrangeira (remoto) | Média de US$110.140/ano | [TI Inside, pesquisa TechFX de nov–dez/2024](https://tiinside.com.br/25/08/2025/eua-lideram-contratacoes-de-devs-brasileiros-com-salarios-de-ate-us-110-mil-por-ano/) |

**Escada aproximada, com fontes fracas.** Estágio de R$1,1 a 2,4 mil; júnior de cerca de R$3 a 6 mil; pleno de R$7 a 12 mil; especialista em dados ou IA de R$15 a 28 mil. As faixas de júnior e pleno são uma síntese grosseira: não se encontrou uma tabela confiável de 2026 por nível para Python no Brasil.

**Trabalho remoto em dados.** Na pesquisa State of Data Brazil 2025, 39,6% dos profissionais de dados trabalham 100% remotos, e 98% usam IA todo dia como ferramenta de produtividade ([Bain/Data Hackers, abr/2026](https://www.bain.com/pt-br/insights/state-of-data-2025/)).

### A IA cortou vagas júnior nos EUA, e o Brasil tende a seguir com atraso

- **Contratação de jovens.** O Stanford Digital Economy Lab mostra que, em agosto de 2026, o emprego de pessoas de 22 a 25 anos nas ocupações mais expostas à IA (desenvolvedores de software entre as mais afetadas) estava **cerca de 19% abaixo da tendência** dos colegas menos expostos. O ajuste veio por **menos contratações de jovens**, não por demissões. Os autores tratam o resultado como descritivo, não causal, e uma atualização de fevereiro de 2026 mostra que juros e o momento econômico também pesam ([Stanford DEL, ago/2026](https://digitaleconomy.stanford.edu/news/canariesaug26/); [Stanford DEL, fev/2026](https://digitaleconomy.stanford.edu/news/canaries-interest-rates-and-timinga-more-on-recent-drivers-of-employment-changes-for-young-workers)).
- **Vagas por nível nos EUA.** No 1º trimestre de 2026, só **4,5% das vagas de desenvolvimento de software eram de entrada**, contra 69,3% para sêniores ([Indeed Hiring Lab, 23/07/2026](https://hiringlab.indeed.com/2026/07/23/the-labor-market-is-tilting-toward-seniority/)).
- **Brasil.** O sinal é mais fraco aqui: 31% das vagas são júnior ou estágio.

**O que fazer a respeito, e como este plano responde:**
1. **Mostre sinais "de sênior" cedo:** testes, type hints, CI, README com decisões de projeto e um registro honesto de como usou IA e do que rejeitou.
2. **Treine leitura e depuração de código alheio.** É o que sobra para humanos quando agentes escrevem o primeiro rascunho.
3. **Tenha conhecimento de domínio:** finanças públicas, economia, administração pública. Projetos com dados do BCB, do IBGE e da Câmara falam a língua dos empregadores de Brasília.
4. **Comunicação e inglês.** Comunicação é a soft skill mais citada nas vagas brasileiras, em 21% delas ([Descomplica](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)).
5. **Use IA com verificação**, não como piloto automático.

### Certificações valem pouco; portfólio e explicação valem muito

- **Certificações.** Na classificação do Indeed, vagas de entrada (0–1 ano) **não exigem certificações** ([Indeed Hiring Lab](https://hiringlab.indeed.com/2026/07/23/the-labor-market-is-tilting-toward-seniority/)). Trate certificados como opcionais: os gratuitos do CS50P e do freeCodeCamp são bons marcos pessoais. Um certificado de fundamentos de nuvem pode ajudar depois, em filtros automáticos de currículo, mas nunca substitui projetos.
- **Entrevistas.** Em 2026, empresas menores e startups mudaram mais do que as Big Techs, trocando parte do LeetCode por exercícios práticos: estender um repositório, depurar, implementar uma funcionalidade, muitas vezes com IA permitida e com a obrigação de explicar o que a IA fez ([Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/how-genai-changes-tech-hiring); [DEV Community](https://dev.to/pickuma/getting-hired-as-a-junior-engineer-in-2026-what-actually-changed-with-ai-1o15), fonte secundária). Bancos e Big Tech ainda cobram algoritmos, então pratique algoritmos com moderação no semestre.

### Por que a trilha padrão da Fase 3 é Dados + IA aplicada

Quatro fatos convergem:
1. Estágio é a principal porta de entrada no Brasil (39% das entradas).
2. Analista de dados/BI está entre as funções em alta.
3. pandas e SQL estão entre as ferramentas mais adotadas e pedidas.
4. Experiência com IA generativa já tem prêmio salarial para 41% dos empregadores.

Dados também encaixa no perfil de Brasília: órgãos públicos, bancos e empresas públicas valorizam SQL, análise de dados e automação com Python. A camada de IA na Semana 11 é pequena de propósito: você aprende a usar LLMs **em cima** de dados e código que entende, que é como o mercado contrata juniores.

**As alternativas também são boas.** Escolha **Backend (FastAPI)** se gosta mais de construir sistemas do que de analisar números. Escolha **Automação** se o seu objetivo imediato é ganhar tempo no estágio ou no laboratório. As duas estão descritas depois do cronograma.

## Cronograma semana a semana

**Como ler cada semana:**
- **Assistir** e **Ler** trazem links de um clique.
- **Praticar** é o volume de exercícios.
- **Dever de casa** é o que vai para o GitHub e recebe nota pela rubrica abaixo.
- **Checkpoint** é o teste que você precisa passar antes de avançar.
- **Diversão** é a camada de jogo com os amigos.

O Trilha Python (o site do plano) está em [LINK_TRILHA].

**Exercícios do Curso em Vídeo.** Tente cada exercício antes de ver o vídeo da solução. Assista à solução só depois, para comparar. A distribuição dos exercícios por aula segue a numeração das playlists (CeV Mundo 1: #001–#035; CeV Mundo 2: #036–#071; CeV Mundo 3: #072–#115); confira o título de cada vídeo.

**Rubrica-padrão do dever de casa (10 pontos):**

| Item | Pontos |
|---|---|
| Exercícios mínimos feitos, com tentativa antes de ver a solução | 3 |
| Projeto da semana funcionando nos casos de teste combinados | 3 |
| Qualidade: nomes claros, comentários "por quê", e, a partir da S6, ruff limpo e testes | 2 |
| TIL em pelo menos 5 dias + registro de erros atualizado | 1 |
| Commits diários com mensagens descritivas | 1 |

Nota ≥ 7 é aprovado. Abaixo disso, a pendência vai para a próxima semana leve. A partir da Semana 5, peça a um amigo que corrija o seu dever enquanto você corrige o dele: é revisão por pares.

---

### Semana 0 · ter 15/12 a dom 20/12/2026: preparação, diagnóstico e hábitos

**Carga:** cerca de 10 h, ou 1,5–2 h por dia. As menções de 2026.2 ainda estão saindo, então pegue leve.

- **Objetivos:** deixar o ambiente pronto; medir o ponto de partida; desenhar a rotina; montar o grupo de amigos.
- **Setup (checklist):**
  1. Crie sua conta no **Trilha Python (o site do plano)** [LINK_TRILHA]. Ele roda Python de verdade no navegador, sem instalar nada.
  2. Instale uma versão atual do Python: 3.14 ou mais nova. A documentação oficial já está na 3.15.3. Instale também o VS Code com a extensão Python, seguindo o [tutorial oficial do VS Code para Python](https://code.visualstudio.com/docs/python/python-tutorial).
  3. Crie uma conta no GitHub e um repositório `python-ferias-2027`. Faça o ["Olá, Mundo" do GitHub em português](https://docs.github.com/pt/get-started/using-github/hello-world).
  4. Crie os arquivos `TIL.md` (diário) e `erros.md` (registro de erros). Se quiser, instale o Anki com FSRS.
  5. **Desligue qualquer autocompletar de IA no editor**, como Copilot e similares, até a Semana 8.
- **Diagnóstico (60 min):**
  1. Faça a primeira lição do Mundo 1 da Trilha, sem ajuda.
  2. Faça um pré-teste de "prever a saída" com 10 trechos curtos tirados das lições do Trilha. Errar é esperado: tentar antes de aprender melhora o aprendizado ([Richland et al., 2009](https://doi.org/10.1037/a0016496)).
  3. Registre no `TIL.md` as horas livres reais por dia, o seu horário de pico, a sua confiança de 1 a 5 e a nota do pré-teste. Ela será comparada na Semana 12.
- **Hábitos:**
  - Escreva 3 planos "se-então". Exemplos:
    - *"Quando eu terminar o café (8h), abro o Trilha e faço a revisão."*
    - *"Se eu travar por 25 min, sigo a escada de dicas."*
    - *"Se eu perder um dia, no dia seguinte faço o dia mínimo."*
  - Fixe local e horário de estudo.
  - Combine com 1–3 amigos a dupla de quarta e os demo days de sábado.
- **Assistir:** [CeV Mundo 1](https://www.youtube.com/playlist?list=PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6), aula #01, para motivação. Opcional, em inglês: [Programming with Mosh — Python em 1 hora](https://www.youtube.com/watch?v=kqtD5dpn9C8), como panorama.
- **Ler:** as seções "Por que o plano é assim" e "IA no estudo" deste documento, e o capítulo 1 do [tutorial oficial em português](https://docs.python.org/pt-br/3/tutorial/).
- **Praticar:** só o diagnóstico.
- **Dever de casa:**
  1. `python --version` funcionando no terminal do VS Code.
  2. Repositório criado, com um README de 5 linhas ("Meu plano de férias").
  3. `TIL.md` com o diagnóstico.
  4. Os 3 planos "se-então".
  5. Decisão registrada sobre o Verão 2026.4: a matrícula abre em 22/12, às 07h.
- **Projeto da semana: "Olá, UnB".** É um exercício de usar e modificar código. Copie, rode e depois altere:

  ```python
  from datetime import date
  nome = input("Seu nome: ")
  faltam = (date(2027, 3, 15) - date.today()).days
  print(f"Olá, {nome}! Faltam {faltam} dias para o início de 2027.1.")
  ```

  Modifique o programa para perguntar também o seu curso e a sua meta para as férias. Faça commit e push.
- **Checkpoint:** o script roda no VS Code e no playground do Trilha, o commit aparece no GitHub e a rotina está escrita.
- **Diversão:** monte o seu grupo no ranking de amigos do Trilha, dê um nome à "guilda" e combine uma **meta coletiva** para as férias, por exemplo "o grupo resolve 300 desafios até o Carnaval".

---

### Semana 1 · seg 21/12 a dom 27/12: primeiros passos e decisões (Fase 1)

**Carga:** cerca de 20 h. Dia 24/12 é leve (só manhã); dia 25/12 é folga com pequi congelado.

- **Objetivos:** print, variáveis, tipos (int, float, str, bool), operadores, input e conversão de tipos, f-strings; if/elif/else, operadores de comparação e lógicos; ler um traceback simples.
- **Trilha Python:** **Mundo 1 (Primeiros passos)** e **Mundo 2 (Decisões)**, com os chefões.
- **Assistir:**
  - [CeV Mundo 1](https://www.youtube.com/playlist?list=PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6), aulas #04–#11 (48 vídeos, cerca de 10,6 h no total, mas boa parte são soluções de exercícios, que você só vê depois de tentar).
  - Opcional, em inglês: [CS50P](https://cs50.harvard.edu/python/), Lecture 0 (Functions, Variables) e Lecture 1 (Conditionals), na [playlist oficial](https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V).
- **Ler:**
  - [Tutorial oficial pt-br](https://docs.python.org/pt-br/3/tutorial/), cap. 3 (introdução informal) e a seção sobre `if` do cap. 4.
  - [Pense em Python](https://penseallen.github.io/PensePython2e/), caps. 1, 2 e 5 (condicionais).
- **Praticar:**
  - CeV **#001–#035**: mínimo de 25, sempre tentando antes da solução.
  - 5 exercícios com `if` no [Python Tutor](https://pythontutor.com/visualize.html), prevendo cada passo.
  - Opcional: [CS50P Problem Set 0](https://cs50.harvard.edu/python/psets/).
- **Dever de casa:**
  - Pasta `semana01/` com 25 ou mais exercícios.
  - `calculadora_mencao.py`: lê uma nota de 0 a 10 e converte para menção da UnB (SS, MS, MM, MI, II, SR; confira as faixas no regulamento da UnB).
  - Arquivo `TESTES.md` com uma tabela de 6 entradas e as saídas esperadas, incluindo as bordas: 0, 10 e a nota exata de cada fronteira.
  - TIL de 5 dias e commits diários.
- **Projeto da semana: "Adivinhe o número" v1**, baseado na [especificação do roadmap.sh](https://roadmap.sh/python/projects). O computador sorteia um número com `random`; você tem 3 tentativas e recebe "maior/menor" a cada uma. Junto vai a calculadora de menção.
- **Checkpoint** (40 min, sem consulta e sem IA):
  - (a) Prever a saída de 5 trechos com if/elif e f-strings.
  - (b) Escrever do zero um programa que lê 3 notas e mostra a média e a situação.
  - (c) Explicar em voz alta a diferença entre `=` e `==`.
  - **Passa** com 4 de 5 previsões certas e o programa correto em 3 casos de teste.
  - Opcional: o "Teste Python Mundo 1" do [site do Curso em Vídeo](https://www.cursoemvideo.com/curso/python-3-mundo-1/).
- **Diversão:**
  - "**Chefões de Natal**": vença os chefões dos Mundos 1 e 2 da Trilha antes de 24/12.
  - Desafio no grupo: "quem prevê mais saídas certas", com 10 trechos e sem rodar.
  - Pequi congelado reservado para 25/12.

---

### Semana 2 · seg 28/12 a dom 03/01/2027: repetições sem medo (Fase 1)

**Carga:** cerca de 20 h. Dia 31/12 é leve; dia 01/01 é folga.

- **Objetivos:** while, for, range, contadores, acumuladores, flags, break/continue, validação de entrada, laços aninhados simples; **tabelas de rastreamento** (o valor de cada variável a cada volta do laço).
- **Trilha Python:** **Mundo 3 (Repetições)**, com o chefão.
- **Assistir:**
  - [CeV Mundo 2](https://www.youtube.com/playlist?list=PLHz_AreHm4dk_nZHmxxf_J0WRAqy5Czye), aulas #12–#15: condições aninhadas, for, while, interrompendo while (42 vídeos, cerca de 9,7 h).
  - Opcional: CS50P Lecture 2 (Loops) na [playlist do CS50P](https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V).
- **Ler:** [Pense em Python](https://penseallen.github.io/PensePython2e/), cap. 7 (Iteração), e as seções sobre `for`, `range`, `break` e `continue` do cap. 4 do [tutorial pt-br](https://docs.python.org/pt-br/3/tutorial/).
- **Praticar:**
  - CeV **#036–#071**: mínimo de 24 dos 36. Os que sobrarem vão para a Semana 4.
  - 3 tabelas de rastreamento por dia.
  - 5 problemas da categoria Iniciante do beecrowd (antigo URI, com enunciados em português). O site bloqueou a verificação automática; procure "beecrowd" no buscador.
  - Opcional: [CS50P Problem Set 2](https://cs50.harvard.edu/python/psets/).
- **Dever de casa:**
  - `semana02/` com os exercícios.
  - `rastreamentos.md` com 10 tabelas.
  - **Re-resolução**: o #071 (Simulador de Caixa Eletrônico) refeito do zero 3 dias depois, sem olhar a versão anterior.
  - TIL.
- **Projeto da semana:**
  - "**Jokenpô melhor de 5**": `random`, `while` e placar.
  - "**Adivinhe o número v2**": tentativas ilimitadas, contador de tentativas e níveis de dificuldade.
- **Checkpoint** (45 min, sem IA):
  - (a) Tabela de rastreamento de um laço aninhado 3×3.
  - (b) Programa que lê números até o usuário digitar 0 e mostra soma, média, maior e menor.
  - (c) Explicar quando usar for e quando usar while.
  - **Passa** se (b) funciona em 3 entradas, incluindo o caso "0 logo de cara".
- **Diversão:**
  - "**Desafio de Réveillon**": uma contagem regressiva para 2027 em Python (`while` + `time.sleep`) para rodar à meia-noite com a família.
  - Dupla na quarta, 30/12.
  - **Demo day no sábado, 02/01**: cada um mostra seu jogo.

---

### Semana 3 · seg 04/01 a dom 10/01: textos, listas e tuplas (Fase 1)

**Carga:** cerca de 26 h.

- **Objetivos:**
  - Strings como sequências: índices, fatias, métodos (`upper`, `strip`, `split`, `join`, `replace`, `find`, `count`) e imutabilidade.
  - Listas: `append`, `insert`, `pop`, `remove`, `in`, `sort` vs. `sorted`.
  - Tuplas e desempacotamento; `enumerate` e `zip`; listas de listas.
  - **Aliasing** (`b = a` não copia a lista).
- **Trilha Python:** **Mundo 4 (Textos)** e **Mundo 5 (Listas e tuplas)**.
- **Assistir:**
  - [CeV Mundo 3](https://www.youtube.com/playlist?list=PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH), aulas #16–#18: tuplas e listas, partes 1 e 2.
  - Se precisar, reveja a aula #09 (manipulando texto) do [CeV Mundo 1](https://www.youtube.com/playlist?list=PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6).
  - Opcional, em inglês: os vídeos de strings e listas da [playlist de iniciantes do Corey Schafer](https://www.youtube.com/playlist?list=PL-osiE80TeTskrapNbzXhwoFUiLCjGgY7).
- **Ler:** [Pense em Python](https://penseallen.github.io/PensePython2e/), caps. 8 (Strings), 10 (Listas) e 12 (Tuplas); seções sobre listas e tuplas do cap. 5 do [tutorial pt-br](https://docs.python.org/pt-br/3/tutorial/).
- **Praticar:**
  - CeV **#072–#089**.
  - 3 sessões de [Python Tutor](https://pythontutor.com/visualize.html) sobre mutação e aliasing, desenhando antes o diagrama nomes → setas → objetos.
  - **Primeira lista intercalada**: 5 problemas sem rótulo, em que você decide entre string, lista ou tupla e entre for e while.
  - 5 katas 8 kyu no [Codewars](https://www.codewars.com/).
  - **Parsons caseiro**: embaralhe as linhas de 2 soluções suas e reordene.
- **Dever de casa:**
  - `semana03/` com os exercícios.
  - `analisador_texto.py`: conta palavras e vogais, acha a palavra mais longa, inverte a frase e detecta palíndromo ignorando espaços e maiúsculas.
  - 5 "cartões de bug", se você usa Anki.
  - TIL.
- **Projeto da semana:** **Forca** no terminal, com uma lista de palavras de um tema seu (por exemplo, disciplinas do seu curso), junto com o analisador de texto.
- **Checkpoint** (45 min, sem IA):
  - (a) Prever 6 saídas, como `'Brasília'[::-1]`, `[1, 2, 3][1:]` e `lista = lista.sort()` seguido de `lista[0]`.
  - (b) Escrever o detector de palíndromo do zero.
  - (c) Desenhar o diagrama de memória de `a = [1, 2]; b = a; b.append(3)`.
  - **Passa** com ≥5 de 6, (b) correto em 4 casos e o diagrama certo.
- **Diversão:**
  - **Torneio de forca**: cada amigo monta uma lista de palavras para os outros.
  - "**Boss rush**": refaça os chefões dos Mundos 1–3 da Trilha sem dicas.

---

### Semana 4 · seg 11/01 a dom 17/01: semana leve, consolidação e Checkpoint #1 (Fase 1)

**Carga:** cerca de 15 h, uns 60% do normal. Se você entrou no Verão, as aulas começam em 11/01.

- **Objetivos:** consolidar os Mundos 1–5 da Trilha; zerar as pendências e a fila de re-resolução; fazer a primeira prova prática; descansar.
- **Trilha Python:** **nenhum mundo novo**. Refaça os chefões dos Mundos 1–5 sem dicas e mantenha a revisão diária em dia.
- **Assistir:** nada obrigatório. Reveja só as aulas dos 2 tópicos com mais entradas no seu `erros.md`.
- **Ler:** releia o seu TIL inteiro e marque o que você ainda não sabe explicar.
- **Praticar:** os exercícios do CeV que ficaram pendentes; 2 listas intercaladas; 5 problemas do beecrowd.
- **Dever de casa:** "**Fase 1 em retrospecto**", uma página no repositório com:
  - o que funcionou;
  - as 3 maiores fraquezas;
  - as métricas da fase (dias cumpridos, notas das provas de sábado, % de "pedi código");
  - a meta da Fase 2.
- **Projeto da semana:** **Jogo da velha** para 2 jogadores (lista de listas, laço, verificação de vitória e de empate).
- **Checkpoint #1, prova prática de 3 h** (sábado, 16/01):
  - **Regras:** sem IA, consultando apenas o [tutorial oficial](https://docs.python.org/pt-br/3/tutorial/).
  - **Especificação, "Diário de classe":**
    - ler nomes e notas até o usuário digitar "fim";
    - calcular média, menção, maior e menor nota;
    - listar os alunos acima da média;
    - menu com opções;
    - entradas inválidas não podem derrubar o programa.
  - **Rubrica (10 pontos):**
    - funciona: 4
    - trata entradas inválidas: 2
    - código legível: 2
    - `TESTES.md` com casos de teste: 2
  - **Passa com 7 ou mais.** Se não passar, refaça a Semana 3 em versão compacta (3 dias) antes de seguir.
- **Diversão:**
  - **Demo day** no sábado com o jogo da velha.
  - "**Ranking de melhoria pessoal**": cada um compara as próprias métricas com as da Semana 1. Quem mais melhorou escolhe o desafio da próxima semana.

---

### Semana 5 · seg 18/01 a dom 24/01: dicionários, conjuntos, funções e terminal (Fase 2)

**Carga:** cerca de 26 h.

- **Objetivos:**
  - `dict` (`get`, `items`, iteração, dicionário de listas, lista de dicionários) e `set` (pertencimento, união, interseção).
  - **Escolher a estrutura certa** para cada problema.
  - `def` e `return`, parâmetros, docstrings.
  - Terminal básico (navegar, criar pastas, rodar scripts).
  - **Git pela linha de comando**: `init`, `add`, `commit`, `log`, `push`, `branch`.
- **Trilha Python:** **Mundo 6 (Dicionários e conjuntos)** completo e a **primeira metade do Mundo 7 (Funções)**: def/return e parâmetros.
- **Assistir:**
  - [CeV Mundo 3](https://www.youtube.com/playlist?list=PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH), aulas #19–#21: dicionários e funções, partes 1 e 2.
  - [Curso gratuito de Git e GitHub, de Tiago Matos](https://www.youtube.com/playlist?list=PLcoYAcR89n-qbO7YAVj5S0alABLis_QVU): 15 vídeos, cerca de 2,5 h, atualizado em janeiro de 2026.
  - A aula 1 (shell) do [Missing Semester 2026](https://www.youtube.com/playlist?list=PLyzOVJj3bHQunmnnTXrNbZnBaCA-ieK4L) do MIT, em inglês.
  - Opcional: CS50P Lecture 4 (Libraries), que apresenta `requests` e APIs e prepara a Semana 6.
- **Ler:**
  - [Pense em Python](https://penseallen.github.io/PensePython2e/), caps. 11 (Dicionários), 3 e 6 (Funções).
  - [Pro Git em português](https://git-scm.com/book/pt-br/v2), caps. 1–2.
  - Seções sobre dicionários, conjuntos e definição de funções do [tutorial pt-br](https://docs.python.org/pt-br/3/tutorial/).
- **Praticar:**
  - CeV **#090–#106**.
  - Níveis introdutórios do [Learn Git Branching em português](https://learngitbranching.js.org/?locale=pt_BR).
  - 5 exercícios de dicionários e conjuntos na [trilha Python do Exercism](https://exercism.org/tracks/python), que tem testes automáticos e mentoria.
  - Uma lista intercalada por dia, escolhendo entre lista, tupla, set e dict.
- **Dever de casa:**
  - `semana05/` com os exercícios.
  - `contador_palavras.py` com a função `contar_palavras(texto) -> dict` e 3 `assert`.
  - **A partir daqui, o repositório é gerenciado só pelo terminal**: um commit por dia de estudo, com mensagens que dizem o que mudou.
- **Projeto da semana: "Task Tracker" (CLI)**, seguindo a [especificação do roadmap.sh](https://roadmap.sh/python/projects):
  - adicionar, atualizar e remover tarefas;
  - marcar como "em andamento" ou "feita";
  - listar por status.
  
  As tarefas ficam num dicionário, ainda **em memória**. A persistência em JSON entra na Semana 6.
- **Checkpoint** (45 min, sem IA):
  - (a) Escrever `contar_palavras` do zero.
  - (b) Prever 5 saídas com dict e set, incluindo `d = {}; d['a'] += 1`.
  - (c) No terminal: criar uma pasta, iniciar um repositório, fazer 2 commits e mostrar `git log --oneline`.
  - **Passa** com tudo correto.
- **Diversão:**
  - "**Caça ao KeyError**": cada um transforma uma armadilha de dicionário num desafio para o grupo.
  - Dupla de quarta no Task Tracker.
  - Confira o progresso da meta coletiva.

---

### Semana 6 · seg 25/01 a dom 31/01: funções a fundo, erros, arquivos e ferramentas profissionais (Fase 2)

**Carga:** cerca de 26 h.

- **Objetivos:**
  - Escopo; **bug do argumento padrão mutável** (`def f(x, acc=[])`); `lambda` e `key=`; recursão.
  - Módulos e `if __name__ == "__main__"`.
  - `try`/`except`/`else`/`finally` e `raise`.
  - `with open`, CSV e JSON.
  - `requests` para consumir APIs.
  - **Ambiente com uv**, **ruff** (lint e formatação) e **pytest**.
- **Trilha Python:** **fim do Mundo 7 (Funções)**: escopo, lambda/key, recursão e o **chefão, o validador de CPF**. Depois, o **Mundo 8 (Erros e arquivos)**.
- **Assistir:**
  - [CeV Mundo 3](https://www.youtube.com/playlist?list=PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH), aulas #22–#23: módulos e pacotes; erros e exceções.
  - [Otávio Miranda, "Ambiente Python Moderno 2025: UV, Ruff, Pyright, pyproject.toml e VS Code"](https://www.youtube.com/watch?v=HuAc85cLRx0), 37 min.
  - [Dunossauro, "Pytest: uma introdução" (Live de Python #167)](https://www.youtube.com/watch?v=MjQCvJmc31A): a primeira hora basta.
  - Opcional: CS50P Lectures 3 (Exceptions), 5 (Unit Tests) e 6 (File I/O).
- **Ler:**
  - Caps. 6 (Módulos), 8 (Erros e exceções) e 12 (Ambientes virtuais) do [tutorial pt-br](https://docs.python.org/pt-br/3/tutorial/).
  - [uv: "Working on projects"](https://docs.astral.sh/uv/guides/projects/), o [tutorial do Ruff](https://docs.astral.sh/ruff/tutorial/) e o [Get Started do pytest](https://docs.pytest.org/en/stable/getting-started.html).
  - [Pense em Python](https://penseallen.github.io/PensePython2e/), cap. 14 (Arquivos).
- **Praticar:**
  - CeV **#107–#115**.
  - 5 exercícios do [Exercism](https://exercism.org/tracks/python) sobre funções e exceções.
  - Transforme 5 exercícios antigos em funções e escreva testes pytest para eles.
- **Dever de casa:**
  - Projeto `validador-cpf/` criado com `uv init`, contendo:
    - `cpf.py` com as funções `limpar`, `calcular_digitos` e `validar`;
    - `test_cpf.py` com 6 ou mais testes: CPFs válidos, inválidos, com pontuação e com todos os dígitos iguais;
    - `ruff check` sem avisos.
  - **Task Tracker v2** com persistência em JSON e tratamento de erros: arquivo ausente, JSON corrompido, id inexistente.
- **Projeto da semana: "Consulta BrasilAPI" (CLI)**:
  - `python consulta.py cep 70910900` usa a [API de CEP](https://brasilapi.com.br/api/cep/v2/70910900) (o CEP do campus Darcy Ribeiro).
  - `python consulta.py feriados 2027` usa a [API de feriados](https://brasilapi.com.br/api/feriados/v1/2027).
  - Use `requests` com `try`/`except` para tratar falha de rede e CEP inexistente.
  - Salve o resultado em JSON ou CSV.
- **Checkpoint** (60 min, sem IA):
  - (a) Implementar `validar_cpf` do zero com 4 testes pytest passando.
  - (b) Prever 4 saídas sobre escopo e o argumento padrão mutável.
  - (c) Ler um traceback e apontar a linha e o tipo do erro.
  - **Passa** com os testes verdes e ≥3 de 4 em (b).
- **Diversão:**
  - **Corrida do chefão do CPF**: o primeiro do grupo a passar todos os testes do chefão sem dicas escolhe o tema do próximo demo day.
  - **Demo day no sábado, 30/01**, com as CLIs.
  - "**Chefão secreto**": o dia 1 do [Advent of Code 2026](https://adventofcode.com/2026). O criador pede que não se use IA ([About](https://adventofcode.com/2026/about)).

---

### Semana 7 · seg 01/02 a dom 07/02: objetos e Python pythônico (Fase 2)

**Carga:** cerca de 26 h.

- **Objetivos:**
  - Classes, `__init__`, atributos e métodos; `__str__`, `__repr__`, `__eq__`, `__len__`.
  - Herança vs. composição, e quando usar cada uma; **dataclasses**.
  - Compreensões de lista, dicionário e conjunto; geradores e `yield`; decoradores simples.
  - Biblioteca padrão útil: `collections.Counter`, `defaultdict`, `pathlib`, `datetime`.
  - **Type hints** em funções e classes, conferidos com pyright ou mypy.
- **Trilha Python:** **Mundo 9 (Objetos)** e **Mundo 10 (Python pythônico)**. Com isso você **fecha os 10 mundos**.
- **Assistir:**
  - [Otávio Miranda, "Python Orientado a Objetos"](https://www.youtube.com/playlist?list=PLbIBj8vQhvm34qAAEEH_PdL2tMG9rz-P7): 12 vídeos, incluindo dataclasses.
  - Os primeiros 3–4 vídeos do [curso de Type Hints de Otávio Miranda](https://www.youtube.com/playlist?list=PLbIBj8vQhvm04EuddtleOAoEmfU9vwQlN).
  - A parte de geradores da ["Trilogia das funções" do Dunossauro](https://www.youtube.com/playlist?list=PLOQgLBuj2-3LqssmOySRIAr5JFoVH7DK0).
  - Opcional: as primeiras aulas do [CeV Python POO (o "Mundo 4")](https://www.youtube.com/playlist?list=PLHz_AreHm4dn_RXXoa3Ameh77f95Hgwv3), e CS50P Lectures 8 (OOP) e 9 (Et Cetera: sets, type hints, docstrings, compreensões, geradores).
- **Ler:**
  - [Python Fluente, 2ª ed.](https://pythonfluente.com/2/), grátis em português: cap. 1 (o modelo de dados) e cap. 5 (fábricas de classes de dados).
  - Cap. 9 (Classes) e o trecho sobre compreensões de lista do cap. 5 do [tutorial pt-br](https://docs.python.org/pt-br/3/tutorial/).
  - [Pense em Python](https://penseallen.github.io/PensePython2e/), caps. 15–18.
- **Praticar:**
  - 6 exercícios do [Exercism](https://exercism.org/tracks/python) sobre classes, compreensões e geradores.
  - **Refatoração pythônica**: reescreva 3 exercícios antigos usando compreensões, `enumerate` e `Counter`, e explique por escrito o que melhorou.
  - Adicione type hints ao validador de CPF e rode o checador de tipos.
- **Dever de casa: `expense-tracker/`**, seguindo a [especificação de Expense Tracker do roadmap.sh](https://roadmap.sh/python/projects):
  - dataclass `Despesa`;
  - classe `Carteira` com adicionar, remover, listar e resumo por mês;
  - exportação para CSV;
  - 8 ou mais testes pytest;
  - type hints completos e ruff limpo;
  - README com instruções de uso.
- **Projeto da semana:** o Expense Tracker orientado a objetos. Alternativa divertida: **Blackjack (21)** com as classes `Carta`, `Baralho` e `Mao`.
- **Checkpoint** (60 min, sem IA):
  - (a) Uma dataclass `Disciplina` (código, nome, créditos, nota) e uma classe `Historico` que calcula a média ponderada por créditos, com 3 testes.
  - (b) Reescrever 3 laços como compreensões.
  - (c) Escrever um gerador que lê um arquivo linha a linha.
  - **Passa** com os testes verdes e (b) e (c) corretos.
- **Diversão:**
  - **Festa dos 10 mundos**: chamada de vídeo do grupo ao fechar a Trilha.
  - "**Refatoração relâmpago**": cada um traz o código mais feio que escreveu até agora, e a dupla o deixa pythônico em 15 min.

---

### Semana 8 · seg 08/02 a dom 14/02: Carnaval leve, Git em equipe, qualidade e Checkpoint #2 (Fase 2)

**Carga:** cerca de 15 h.
- 08–09/02: folga ou dia mínimo (pequi congelado).
- 10/02: dia leve.
- 11–13/02: dias normais com carga leve.

- **Objetivos:**
  - **Git colaborativo**: branch, merge, pull request e resolução de conflito.
  - **GitHub Actions** rodando pytest e ruff a cada push.
  - Depurador do VS Code.
  - Consolidar os Mundos 6–10 da Trilha e **escolher a trilha da Fase 3**.
- **Trilha Python:** revisão dos Mundos 6–10 e os chefões de novo, sem dicas. Comece pelo CPF.
- **Assistir:**
  - Do [Missing Semester 2026](https://www.youtube.com/playlist?list=PLyzOVJj3bHQunmnnTXrNbZnBaCA-ieK4L): as aulas "Version Control and Git", "Debugging and Profiling" e "Code Quality".
  - Opcional: [Dunossauro, "GitHub Actions" (Live #170)](https://www.youtube.com/watch?v=L1f6N6NcgPw).
- **Ler:** [Pro Git pt-br](https://git-scm.com/book/pt-br/v2), cap. 3 (ramificação), e [Python debugging in VS Code](https://code.visualstudio.com/docs/python/debugging).
- **Praticar:**
  - Os níveis de ramificação e merge do [Learn Git Branching](https://learngitbranching.js.org/?locale=pt_BR).
  - Abra um PR no repositório de um amigo e revise o PR dele.
  - Opcional: CS50P Lecture 7 (Regular Expressions).
- **Dever de casa:**
  - CI verde no `expense-tracker`, com o selo de status no README.
  - **Um PR seu revisado por um amigo e um PR dele revisado por você**, com pelo menos 3 comentários úteis.
  - "**Fase 2 em retrospecto**" com a **escolha justificada da trilha da Fase 3**.
- **Projeto da semana: "Conversor de moedas PTAX"**. Uma CLI que busca a cotação do dólar numa data pela [API PTAX do Banco Central (Olinda)](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/) e converte valores. Fins de semana e feriados não têm cotação; use a [API de feriados da BrasilAPI](https://brasilapi.com.br/api/feriados/v1/2027) para avisar o usuário.
- **Checkpoint #2, prova prática de 3 h** (sábado, 13/02, sem IA):
  - **Especificação, "Agenda de estudos":** CLI com dataclasses, persistência em JSON, 5 ou mais testes pytest, tratamento de erros e type hints.
  - **Rubrica:** a mesma do Checkpoint #1, mais 2 pontos por testes. Total de 12; **passa com 8 ou mais**.
- **Diversão:**
  - "**Code Jam de Carnaval**": 2 h no sábado, com o grupo montando junto um mini-jogo de terminal. Cada pessoa escreve uma classe, e tudo se integra por pull requests.
  - Dias 2–3 do [Advent of Code 2026](https://adventofcode.com/2026) como chefões opcionais.

---

### Semana 9 · seg 15/02 a dom 21/02: SQL e pandas com dados do Banco Central (Fase 3: Dados + IA)

**Carga:** cerca de 26 h.

- **Objetivos:**
  - SQL: `SELECT`, `WHERE`, `ORDER BY`, `GROUP BY`, `JOIN`, agregações. Use SQLite pela biblioteca `sqlite3`.
  - NumPy básico.
  - pandas: Series, DataFrame, leitura de CSV e JSON, filtros, `groupby` e datas.
  - Notebooks no VS Code.
  - Consumir a API SGS do Banco Central.
- **Trilha Python:** revisão diária (Leitner) de 10–15 min, para manter os 10 mundos vivos, e o playground para testar trechos.
- **Assistir:**
  - [Programação Dinâmica, "Análise de Dados em Python"](https://www.youtube.com/playlist?list=PL5TJqBvpXQv5N3iV68bGBkea0HjMk98lR): 26 vídeos, cerca de 8,4 h, com dados do ENEM. Faça as 10 primeiras aulas.
  - As aulas de SELECT, WHERE, GROUP BY e JOIN do [curso de SQL de Otávio Miranda](https://www.youtube.com/playlist?list=PLbIBj8vQhvm2WT-pjGS5x7zUzmh4VgvRk).
  - Opcional: [Hashtag, "Pandas Python"](https://www.youtube.com/playlist?list=PLpdAy0tYrnKwBTr4Ouo3LBeT6ZXgOgi7h).
- **Ler:**
  - [Python for Data Analysis, 3E (Wes McKinney)](https://wesmckinney.com/book/), grátis em inglês: caps. 4–6 (NumPy, introdução ao pandas, carregamento de dados).
  - [Tutoriais oficiais do pandas](https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html).
- **Praticar:**
  - [SQLBolt](https://sqlbolt.com/), lições interativas.
  - Os cursos [Pandas](https://www.kaggle.com/learn/pandas) e [Intro to SQL](https://www.kaggle.com/learn/intro-to-sql) do Kaggle Learn.
  - Como chefão de SQL, o [SQL Murder Mystery](https://mystery.knightlab.com/).
- **Dever de casa:**
  - Notebook `ipca-selic.ipynb`:
    - baixar as séries do SGS: [433 (IPCA mensal)](https://api.bcb.gov.br/dados/serie/bcdata.sgs.433/dados/ultimos/3?formato=json) e 11 (Selic), trocando o número na mesma URL;
    - salvar os dados em SQLite;
    - responder 5 perguntas em SQL e as **mesmas 5 em pandas**, por exemplo "IPCA acumulado por ano" e "mês de maior inflação desde 2015";
    - concluir em 5 frases.
  - **Especificação do projeto final** (uma página, com as metas bom, melhor e ótimo; veja a seção de projetos).
- **Projeto da semana:** "**Inflação e juros desde 2015**", o notebook acima.
- **Checkpoint** (60 min, sem IA, só com a documentação): dado um CSV novo (os feriados de 2027 salvos da BrasilAPI), responder 4 perguntas com pandas e 2 com SQL. **Passa** com 5 de 6.
- **Diversão:**
  - "**Liga do SQL**": o grupo resolve o SQL Murder Mystery em equipes, com cronômetro.
  - Desafio "**SQL ou pandas?**": a mesma pergunta resolvida nos dois, e o grupo vota na solução mais legível.

---

### Semana 10 · seg 22/02 a dom 28/02: visualização, EDA e MVP do projeto final (Fase 3)

**Carga:** cerca de 24 h. **Atenção à matrícula de 2027.1**, provavelmente em 23–26/02 (estimativa; confira no site da SAA).

- **Objetivos:**
  - matplotlib e seaborn: linha, barra, histograma, e escolher o gráfico certo.
  - Análise exploratória: valores ausentes, tipos e outliers.
  - Estatística descritiva.
  - Dashboard em **Streamlit**.
- **Assistir:**
  - [Corey Schafer, "Matplotlib Tutorials"](https://www.youtube.com/playlist?list=PL-osiE80TeTvipOqomVEeZ1HRrcEvtZB_): 10 vídeos.
  - [Hashtag, "Curso de Streamlit"](https://www.youtube.com/playlist?list=PLpdAy0tYrnKyEqDC6ymS4MQaAOnDXCUY0): 4 vídeos.
  - O resto da playlist da Programação Dinâmica.
- **Ler:**
  - [McKinney 3E](https://wesmckinney.com/book/), caps. 7–10: limpeza, transformação, gráficos e agregação.
  - O [Quick start do Matplotlib](https://matplotlib.org/stable/users/explain/quick_start.html) e o [tutorial do seaborn](https://seaborn.pydata.org/tutorial.html).
  - [Estatística na Khan Academy, em português](https://pt.khanacademy.org/math/statistics-probability): estatística descritiva.
- **Praticar:**
  - [Kaggle Data Visualization](https://www.kaggle.com/learn/data-visualization).
  - Duas EDAs rápidas: a [API da Câmara, com os deputados do DF](https://dadosabertos.camara.leg.br/api/v2/deputados?siglaUf=DF&itens=2) (tire o `itens=2` para trazer todos), e a [API de nomes do IBGE](https://servicodados.ibge.gov.br/api/v2/censos/nomes/maria).
- **Dever de casa:**
  - Notebook `camara-df.ipynb` com 3 gráficos comentados.
  - **MVP do projeto final rodando localmente**: é a meta "bom".
- **Projeto da semana: MVP do "Painel de dados públicos"** em [Streamlit](https://www.streamlit.io/):
  - pelo menos 2 fontes (BCB + IBGE ou Câmara);
  - filtros;
  - 3 gráficos;
  - os dados vêm de funções testadas.
- **Checkpoint:**
  - o MVP sobe do zero num ambiente limpo (`uv sync` e `streamlit run`);
  - o README traz o passo a passo;
  - você explica cada gráfico em uma frase.
- **Diversão:**
  - **Demo day do MVP** (sábado, 27/02), com votação de "gráfico mais claro".
  - Desafio "**gráfico ruim → gráfico bom**": cada um traz um gráfico enganoso para o grupo consertar.

---

### Semana 11 · seg 01/03 a dom 07/03: IA aplicada ao seu projeto (Fase 3)

**Carga:** cerca de 26 h. A rematrícula de 2027.1 deve cair em ~01–04/03 (estimativa).

- **Objetivos:**
  - Intuição de como LLMs funcionam.
  - Chamar uma API de LLM em Python, com prompts que levam contexto.
  - **Saídas estruturadas** (JSON validado com Pydantic).
  - **RAG simples**: dividir documentos, buscar trechos, responder citando a fonte.
  - Custo e limites; **mini-avaliação** com casos de teste.
  - Uso responsável de agentes de código: a IA na Fase 3.
- **Assistir:**
  - [Andrej Karpathy, "[1hr Talk] Intro to Large Language Models"](https://www.youtube.com/watch?v=zjkBMFhNj_g): 59 min.
  - A aula "Agentic Coding" do [Missing Semester 2026](https://www.youtube.com/playlist?list=PLyzOVJj3bHQunmnnTXrNbZnBaCA-ieK4L).
  - Opcional: [Otávio Miranda, "LangChain e LangGraph com Python"](https://www.youtube.com/playlist?list=PLbIBj8vQhvm09IqqLYIwLF5dGrcbJzFZc), só **depois** de fazer sem framework.
- **Ler e fazer:**
  - Nos [cursos da Anthropic no GitHub](https://github.com/anthropics/courses): "Anthropic API fundamentals" e o [tutorial interativo de engenharia de prompt](https://github.com/anthropics/prompt-eng-interactive-tutorial).
  - O [curso de LLMs da Hugging Face em português](https://huggingface.co/learn/llm-course/pt/chapter1/1), cap. 1.
  - As lições de prompts e RAG de ["Generative AI for Beginners" da Microsoft](https://github.com/microsoft/generative-ai-for-beginners), que tem tradução pt-BR no README.
  - ["Building effective agents" (Anthropic)](https://www.anthropic.com/research/building-effective-agents).
- **Praticar:** uma **mini-avaliação** com 10 perguntas, numa tabela "entrada → saída esperada → acertou?", e compare 2 versões de prompt.
- **Dever de casa:**
  - Módulo `ia.py` no projeto final, com a função `resumir_serie(df) -> Resumo`. `Resumo` é um modelo Pydantic com um resumo textual que **cita os números** da série.
  - 5 ou mais testes, usando um *mock* da API para não gastar.
  - `DECISOES.md` dizendo onde a IA ajudou e o que você rejeitou.
  - APIs de LLM costumam ser pagas por uso: confira os preços e limites atuais e **defina um teto de gasto** antes de começar.
- **Projeto da semana: projeto final, versão "melhor"**. Duas opções:
  - o painel com um botão "explique este gráfico" que chama o LLM;
  - um **assistente RAG sobre documentos da UnB**, como o calendário acadêmico e os regulamentos em PDF, que responde citando o trecho.
- **Checkpoint:**
  - explique em 3 min, sem slides, como o seu módulo de IA funciona e **onde ele pode errar**;
  - 5 de 5 testes verdes;
  - sem chave de API, o app mostra uma mensagem de erro amigável em vez de quebrar.
- **Diversão:** "**Batalha de prompts**": o grupo cria 10 perguntas-armadilha sobre os dados e vê qual app erra menos. É uma avaliação coletiva.

---

### Semana 12 · seg 08/03 a dom 14/03: portfólio, LinkedIn e avaliação final (Fase 3)

**Carga:** cerca de 20 h. A matrícula extraordinária deve cair em ~08–12/03 (estimativa). Domingo, 14/03, é para descansar antes das aulas.

- **Objetivos:**
  - Deixar 3 ou 4 repositórios apresentáveis.
  - **Publicar o projeto final**.
  - README de cerca de 500 palavras e vídeo de até 3 min (rubrica do CS50P).
  - Atualizar o LinkedIn.
  - Fazer a avaliação final e escrever o plano do semestre.
- **Assistir:** nada novo. Como "aula de formatura", opcional: [Dunossauro, "Novidades do Python 3.15" (Live #307)](https://www.youtube.com/watch?v=1XdSQRfAa4I).
- **Ler:** as [regras do projeto final do CS50P](https://cs50.harvard.edu/python/project/) e exemplos de README em [awesome-readme](https://github.com/matiassingers/awesome-readme).
- **Praticar:** revisão cumulativa no Trilha; refaça do zero os 5 itens mais difíceis do seu `erros.md`.
- **Dever de casa:**
  - Checklist de portfólio completo (seção "GitHub e README").
  - Post no LinkedIn com um GIF ou vídeo do projeto.
  - "**Relatório final**", comparando as métricas da Semana 0 com as da Semana 12.
- **Projeto da semana: projeto final, versão "ótima"**: deploy, testes, CI, README e vídeo.
- **Avaliação final** (sábado, 13/03):
  1. **Prova prática de 3 h sem IA**, a partir de uma especificação nova (por exemplo, "Biblioteca da turma": empréstimos com classes, JSON, relatório em CSV e testes).
  2. **Prova fechada de 30 itens** (prever saídas e explicar conceitos) cobrindo os 10 mundos da Trilha.
  3. **Demo do projeto final** para o grupo.
  4. **Comparação** com o diagnóstico da Semana 0 e com os Checkpoints #1 e #2.

  Critério: **70% ou mais** em (1) e em (2).
- **Diversão:**
  - "**Formatura da Trilha**": sessão online com as demos de todos.
  - Prêmios simbólicos **surpresa**, não prometidos antes, para preservar a motivação intrínseca.
  - "**Chefão final**": os dias 1–5 do [Advent of Code 2026](https://adventofcode.com/2026), sem IA.

---

### Trilhas alternativas para as semanas 9–12

As semanas 1–8 são iguais para todos. A partir da Semana 9, troque a trilha padrão por uma das duas abaixo. Os rituais, checkpoints e entregas (MVP na S10, versão "melhor" na S11, versão "ótima" e avaliação final na S12) continuam os mesmos.

| Semana | **Backend/APIs com FastAPI** | **Automação** |
|---|---|---|
| **9** | HTTP com o [MDN, Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview); o [tutorial do FastAPI em português](https://fastapi.tiangolo.com/pt/tutorial/) (primeiros passos, parâmetros, corpo com Pydantic); as aulas iniciais do [FastAPI do Zero (Dunossauro)](https://fastapidozero.dunossauro.com/estavel/). Projeto: API "**Feriados & CEP**", que encapsula a BrasilAPI com cache e testes usando TestClient. | Arquivos e planilhas: [Automate the Boring Stuff, 3ª ed.](https://automatetheboringstuff.com/), nos capítulos de arquivos e Excel; [pathlib](https://docs.python.org/3/library/pathlib.html); [openpyxl](https://openpyxl.readthedocs.io/en/stable/tutorial.html). Projeto: **organizador de downloads** por tipo e data, com relatório em Excel. |
| **10** | Banco de dados: [SQLBolt](https://sqlbolt.com/); as aulas de CRUD e banco do FastAPI do Zero; [Dunossauro, SQLAlchemy](https://www.youtube.com/playlist?list=PLOQgLBuj2-3IFQw1PvImi9iMDZrX6v_4_). Projeto (MVP): **Todo List API** com SQLite, seguindo a [especificação do roadmap.sh](https://roadmap.sh/python/projects). | Web: [Requests](https://requests.readthedocs.io/en/latest/user/quickstart/); [Beautiful Soup](https://www.crummy.com/software/BeautifulSoup/bs4/doc/); [Playwright](https://playwright.dev/python/docs/intro) para páginas dinâmicas; [Dunossauro, Web Scraping](https://www.youtube.com/playlist?list=PLOQgLBuj2-3K2IUFOEF0YG6T9fEJwqhJo). Projeto (MVP): **coletor de vagas de estágio**, seguindo a especificação "Python Job Listings Scraper" do [roadmap.sh](https://roadmap.sh/python/projects) e respeitando os termos de uso dos sites. |
| **11** | Autenticação e Docker: as aulas de JWT e de Docker + PostgreSQL do FastAPI do Zero; a [trilha "Get started with Docker containers"](https://docs.docker.com/learn/paths/get-started-with-docker-containers/). IA: um endpoint que chama um LLM com saída estruturada. | CLIs: [Typer](https://typer.tiangolo.com/tutorial/) + [Rich](https://rich.readthedocs.io/en/latest/); [Dunossauro, CLIs](https://www.youtube.com/playlist?list=PLOQgLBuj2-3IvU8rfQdwfiAwf180Vr_o-). Opcional: [Hashtag, PyAutoGUI](https://www.youtube.com/playlist?list=PLpdAy0tYrnKySJiD-7rOdwBS7HCMPMDqP). IA: classificar e resumir os itens coletados com um LLM. |
| **12** | CI com [Dunossauro, GitHub Actions](https://www.youtube.com/watch?v=L1f6N6NcgPw); deploy; README, vídeo e avaliação final. | Projeto final "**Robô de relatórios**": coleta dados do BCB e da Câmara toda semana, gera um Excel e um resumo, roda como CLI, tem testes, README e vídeo. |
| Vídeos de apoio | [Dunossauro, Curso de FastAPI 2025](https://www.youtube.com/playlist?list=PLOQgLBuj2-3KT9ZWvPmaGFQ0KjIez0403) (15 vídeos, cerca de 25,8 h; assista seletivamente); [Hashtag, FastAPI](https://www.youtube.com/playlist?list=PLpdAy0tYrnKy3TvpCT-x7kGqMQ5grk1Xq) (cerca de 6,3 h). O FastAPI do Zero usa **Poetry**, não uv: siga o curso como está ou adapte. | Livro grátis com projetos curtos: [The Big Book of Small Python Projects](https://inventwithpython.com/bigbookpython/). |

## A escada de projetos até o projeto final

### 12 degraus, do "Olá, UnB" ao painel com IA

Cada projeto reaproveita o anterior e acrescenta **uma** dificuldade nova. Isso segue a lógica "usar → modificar → criar" ([Lee et al., 2011](https://doi.org/10.1145/1929887.1929902)) e a retirada gradual de apoio. A partir da Semana 5, os projetos partem de uma **especificação escrita**, não de um vídeo.

| Sem. | Projeto | Conceito novo | Dados/API | Entrega mínima |
|---|---|---|---|---|
| 0 | Olá, UnB | Executar e modificar código | — | Script + 1º commit |
| 1 | Calculadora de menção + Adivinhe o número v1 | if/elif, `random` | — | `TESTES.md` com 6 casos |
| 2 | Jokenpô melhor de 5 + Adivinhe v2 | Laços, placar | — | Jogo jogável + tabela de rastreamento |
| 3 | Forca + Analisador de texto | Strings e listas | Lista de palavras sua | 4 casos de teste do palíndromo |
| 4 | Jogo da velha | Lista de listas | — | Vitória e empate detectados |
| 5 | Task Tracker v1 | Dicionários, funções | — | CRUD em memória |
| 6 | Validador de CPF + Task Tracker v2 + Consulta BrasilAPI | Exceções, arquivos, pytest, uv, ruff | [BrasilAPI](https://brasilapi.com.br/api/feriados/v1/2027) | 6 ou mais testes verdes |
| 7 | Expense Tracker POO (ou Blackjack) | Classes, dataclasses, type hints | CSV | 8 ou mais testes + README |
| 8 | Conversor PTAX | Git em equipe, CI | [BCB PTAX](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/) | CI verde + PR revisado |
| 9 | Inflação e juros desde 2015 | SQL + pandas | [BCB SGS](https://api.bcb.gov.br/dados/serie/bcdata.sgs.433/dados/ultimos/3?formato=json) | Notebook com 5 perguntas × 2 |
| 10 | EDA Câmara/IBGE + **MVP do projeto final** | Visualização, Streamlit | [Câmara](https://dadosabertos.camara.leg.br/api/v2/deputados?siglaUf=DF&itens=2), [IBGE](https://servicodados.ibge.gov.br/api/v1/localidades/estados) | App local funcionando |
| 11 | Projeto final, versão "melhor" | LLM, saída estruturada, RAG | Seus dados + documentos | Módulo de IA testado com mock |
| 12 | Projeto final, versão "ótima" | Deploy, portfólio | — | Deploy + README + vídeo de 3 min |

**Notas sobre as APIs:**
- A série 433 do SGS é o IPCA mensal, e a 11 é a Selic.
- A URL verificada usa `ultimos/3`. Para períodos longos, use os parâmetros de data descritos na documentação do SGS.
- A Selic é diária: agregue por mês com pandas antes de comparar com o IPCA.

**Outras fontes boas para variar:**
- [Senado (senadores em exercício)](https://legis.senado.leg.br/dadosabertos/senador/lista/atual.json).
- [Open-Meteo para o tempo em Brasília](https://api.open-meteo.com/v1/forecast?latitude=-15.78&longitude=-47.93&current=temperature_2m). A API do INMET devolveu resposta vazia no teste de 10/12/2026, mas os [dados históricos do INMET](https://portal.inmet.gov.br/dadoshistoricos) estão no ar.
- [dados.gov.br](https://dados.gov.br/), [Base dos Dados](https://basedosdados.org/), [Brasil.IO](https://brasil.io/datasets/) e o portal de dados abertos da UnB, [dados.unb.br](https://dados.unb.br/).

### O projeto final: especificação e rubrica

O formato adapta as regras do projeto final do CS50P ([CS50P Final Project](https://cs50.harvard.edu/python/project/)):
- `main` e pelo menos 3 funções próprias;
- pelo menos 3 funções testadas com pytest (aqui você vai além: **10 ou mais testes**);
- dependências declaradas (`pyproject.toml` do uv ou `requirements.txt`);
- README de "cerca de 500 palavras" explicando cada arquivo e as decisões de projeto;
- **vídeo de até 3 minutos**.

Aproveite e envie o projeto ao CS50P depois, se quiser o certificado gratuito (veja "Depois das férias").

**Três ideias para a trilha padrão (escolha uma ou proponha a sua; autonomia importa):**
1. **Observatório Econômico**: painel com IPCA, Selic e câmbio (BCB) e um botão "explique este gráfico" que usa um LLM com saída estruturada.
2. **Assistente do Calendário UnB**: um RAG sobre os PDFs do calendário acadêmico e dos regulamentos, que responde citando o trecho e a página. Os PDFs da SAA são uma ótima fonte para começar ([SAA](https://saa.unb.br/calendario-academico-graduacao/)).
3. **Painel da Câmara: deputados do DF**: perfis, partidos e dados da API da Câmara, com um resumo gerado por IA e as fontes citadas.

**Metas em três níveis:**

| Nível | Quando | O que precisa ter |
|---|---|---|
| **Bom** | S10 | App local com 2 fontes de dados, 3 gráficos e funções de dados testadas |
| **Melhor** | S11 | Módulo de IA com saída estruturada, testes com mock, CI verde, `DECISOES.md` |
| **Ótimo** | S12 | Deploy público, mini-avaliação de 10 perguntas documentada, README completo, vídeo de 3 min, seção "o que eu faria diferente" |

**Rubrica do projeto final (100 pontos):**

| Critério | Pontos |
|---|---|
| Funciona e resolve um problema real | 25 |
| Qualidade do código (type hints, ruff, funções pequenas, nomes claros) | 15 |
| Testes + CI | 15 |
| Uso correto de dados reais (fonte, data de coleta, limpeza) | 15 |
| IA aplicada com verificação (avaliação, limites, custo) | 10 |
| README + vídeo | 15 |
| Decisões e limitações honestas | 5 |

### GitHub e README que um recrutador consegue ler em 2 minutos

O que faz um projeto júnior se destacar, segundo as notas de pesquisa (é inferência; não há fonte de 2026 sobre isso):
- **dados locais reais**, em vez de Titanic ou Iris;
- testes e CI;
- uma demo publicada;
- decisões explicadas;
- uma seção honesta de "o que eu faria diferente".

**Modelo de README** (veja exemplos em [awesome-readme](https://github.com/matiassingers/awesome-readme)):

```markdown
# Nome do projeto — uma frase dizendo o que ele faz
![GIF ou print do app]
## Por que existe        (o problema, para quem)
## Como rodar            (uv sync; uv run ...; link da demo)
## Como testar           (uv run pytest; selo do CI)
## Dados e fontes        (links das APIs + data de coleta)
## Decisões de projeto   (o que escolhi e por quê; alternativas descartadas)
## Uso de IA             (onde ajudou, o que verifiquei, o que rejeitei)
## Limitações e próximos passos
```

**Checklist do portfólio (Semana 12):**
- Perfil do GitHub com README de apresentação e **3–4 repositórios fixados**: projeto final, Expense Tracker, Validador de CPF e Inflação e juros.
- Todos com README nesse formato, testes e licença.
- Histórico de commits diário desde a Semana 0, que é prova de consistência.
- README em português **e** em inglês, pelo menos no projeto final, por causa do prêmio salarial do inglês.

### LinkedIn em 30 minutos

- **Título:** "Estudante de [curso] na UnB | Python · SQL · pandas · dados públicos".
- **Sobre:** três frases.
  1. O que você constrói.
  2. As ferramentas que usa (pytest, CI, Streamlit, LLMs com verificação).
  3. O que procura (estágio em dados/BI ou desenvolvimento em Brasília ou remoto).
- **Projetos:** os 3–4 repositórios, com o link da demo.
- **Post de lançamento:** o vídeo de 3 min e um parágrafo sobre o que aprendeu com o projeto, incluindo um erro e como o resolveu. Se puder, publique também uma versão em inglês.

## Gamificação e jogo social, sem cair nas armadilhas

### O que a pesquisa diz sobre XP, ranking e ofensiva

**Efeito médio.** Gamificar o aprendizado tem efeito positivo, mas pequeno: g = 0,49 em resultados cognitivos, 0,36 em motivação e 0,25 em comportamento, com motivação e comportamento menos estáveis. **Narrativa e interação social**, sobretudo competição combinada com colaboração, foram os elementos que mais ajudaram no comportamento ([Sailer & Homner, 2020](https://doi.org/10.1007/s10648-019-09498-w)).

**O que pode dar errado:**
- **Mais quantidade, não mais motivação.** Pontos, níveis e rankings aumentaram a quantidade de tarefas feitas, mas não a motivação intrínseca nem a sensação de competência ([Mekler et al., 2017](https://doi.org/10.1016/j.chb.2015.08.048)).
- **Efeito contrário.** Num curso de 16 semanas, emblemas, ranking e moedas **reduziram** a motivação intrínseca, e isso derrubou a nota da prova final. O desenho do estudo misturou vários elementos ao mesmo tempo ([Hanus & Fox, 2015](https://dblp.org/rec/journals/ce/HanusF15)).

**Ofensivas.** Nos dados do próprio Duolingo, quem chega a 7 dias de ofensiva tem 2,4 vezes mais chance de voltar no dia seguinte ([Duolingo](https://blog.duolingo.com/improving-the-streak)). Permitir congelamentos da ofensiva foi tratado como "folga" embutida no sistema ([Duolingo](https://blog.duolingo.com/how-duolingo-streak-builds-habit)).

**A lição.** Use XP, chefões e ofensiva como **feedback de domínio** e como **cola social**. Nunca os trate como pagamento por volume.

### Como jogar o Trilha Python com amigos

- **Narrativa.** As férias são uma jornada de 10 mundos com chefões. Os Checkpoints #1 e #2 são as "masmorras" do fim de cada fase, e o projeto final é o **chefão final**.
- **Grupo de 2 a 6 pessoas**, com uma **meta coletiva**: por exemplo, 300 desafios resolvidos pelo grupo até o Carnaval. Cada demo day mostra o progresso rumo à meta.
- **Rituais cooperativos:**
  - a dupla das quartas;
  - os demo days quinzenais;
  - a Liga do SQL (S9);
  - a Batalha de prompts (S11);
  - o Code Jam de Carnaval (S8);
  - a revisão de código por pares a partir da S5.
- **Desafios competitivos leves:**
  - corrida do chefão do CPF;
  - "quem prevê mais saídas";
  - torneio de forca.
  
  São sempre **opcionais** e curtos.
- **Metas semanais de XP ligadas a domínio**: "100% dos desafios dos mundos da semana + revisão em dia em 5 ou mais dias", e não "X pontos". Se você se pegar fazendo desafios fáceis só para subir XP, **corte essa fonte de XP para si mesmo**. É o sinal clássico de que a recompensa está tomando o lugar do interesse ([Deci, Koestner & Ryan, 1999](https://doi.org/10.1037/0033-2909.125.6.627)).
- **O tutor de IA do site só dá dicas.** Esse é o mesmo princípio do "GPT Tutor" que preservou o desempenho na prova no estudo da PNAS. Mesmo assim, ele fica desligado nas quintas-feiras.

### Regras do ranking semanal e dos pequis congelados

1. O ranking de amigos é **voluntário** e **zera toda semana**. Ninguém carrega derrota de uma semana para a outra.
2. Além do 1º lugar em XP, celebre **"maior melhora em relação à semana anterior"** e **"mais dias com o mínimo cumprido"**. Assim quem começou depois também pode ganhar.
3. Ninguém é exposto ou cobrado em público por estar no fim da lista. Se o ranking começar a desanimar alguém, troquem por "melhor marca pessoal".
4. **Pequis congelados planejados**: todo domingo, 25/12, 01/01, 08/02 e 09/02. Pense na ofensiva como **semanal**: cumprir o mínimo em 5 ou mais dos 7 dias já é uma semana vencida.
5. **"Nunca falhe dois dias seguidos."** Perder um dia não atrapalha o hábito ([Lally et al., 2010](https://doi.org/10.1002/ejsp.674)). Perder o segundo é o que costuma virar abandono.
6. **Prêmios concretos só de surpresa**: uma pizza do grupo quando a meta coletiva bate, a formatura da S12. Nada de "se fizer X ganha Y" para cada tarefa.

## Medindo o progresso: checklist semanal e métricas

### Checklist de sábado (10 itens)

- [ ] Cumpri o mínimo em pelo menos 5 dos 7 dias.
- [ ] A revisão espaçada do Trilha ficou em dia em 5 ou mais dias.
- [ ] Previ minha nota na prova cumulativa fechada, fiz a prova, tirei 70% ou mais e anotei a diferença entre o previsto e o real.
- [ ] Passei no checkpoint da semana.
- [ ] O dever de casa está no GitHub, com nota 7 ou mais na rubrica.
- [ ] O projeto da semana tem README (e testes, a partir da S6).
- [ ] Fiz a quinta sem IA, e "pedi código" ficou em até 20% dos usos de IA.
- [ ] Ensinei alguém ou gravei uma explicação de 5–10 min.
- [ ] Dormi 7 h ou mais em média e me exercitei 4 ou mais vezes.
- [ ] Atualizei o `erros.md` e escolhi as 2 fraquezas que vou treinar na próxima semana.

### Painel de métricas e metas

| Métrica | Como medir | Meta |
|---|---|---|
| Dias com o mínimo cumprido | Contagem semanal | 5 ou mais de 7 |
| Horas de estudo efetivo | Registro simples no TIL | 24–30 h (semana normal); 12–18 h (semana leve) |
| Nota da prova cumulativa | Sábado, sem consulta | 70% ou mais, em alta |
| Erro de calibração | Nota prevista − nota real | Cair para 10 pontos ou menos |
| Fila de re-resolução | Itens refeitos sem olhar | 80% ou mais aprovados |
| "Pedi código" à IA | Diário de IA | ~0% na Fase 1; até 20% depois |
| Commits | GitHub | 1 ou mais por dia de estudo |
| Vídeo : código | Registro no TIL | No máximo 1:2 a partir da S3 |
| Sono | Média semanal | 7 h ou mais |

### Modelos de TIL e de registro de erros

```markdown
## TIL — 05/01/2027   (5–10 min, escrito ANTES de olhar as anotações)
1. Três coisas que aprendi: ...
2. Um "por quê": por que `lista.sort()` devolve None? ...
3. O que me confundiu / bug do dia + causa: ...
4. Confiança (1–5): strings 4 · listas 3 · aliasing 2
5. IA hoje: dica 2 · explicação 1 · código 0
6. Primeira tarefa de amanhã: refazer o palíndromo sem olhar
```

```markdown
## erros.md
| Data | Erro | Causa | Como evitar | Re-resolver em |
| 06/01 | IndexError no laço | range(len(x)+1) | usar enumerate / testar borda | 09/01, 16/01 |
```

Escrever o progresso e mostrá-lo ao grupo é o que amplia o efeito do monitoramento ([Harkin et al., 2016](https://doi.org/10.1037/bul0000025)). Perguntas fixas no diário, que pedem organização, elaboração e monitoramento, funcionam melhor do que um diário livre ([Nückles et al., 2009](https://doi.org/10.1016/j.learninstruc.2008.05.002)).

## Quando algo der errado

| Situação | Sinais | O que fazer |
|---|---|---|
| **Atrasado 1 a 3 dias** | Pendências se acumulando | Não tente compensar com maratona, porque concentrar o estudo rende menos. Corte primeiro os itens "opcional", mantenha o checkpoint e recupere na próxima semana leve. Prioridade: mundos da Trilha > exercícios mínimos do CeV > projeto na versão "bom". |
| **Atrasado mais de 1 semana** | Checkpoint reprovado ou fase estourada | Replaneje, mas **as Fases 1 e 2 ficam inteiras**: são a base de tudo. Encurte a Fase 3 (faça só Dados, sem a semana de IA, ou leve a IA para o semestre). Checkpoint não se pula, se refaz. |
| **Matriculado no Verão 2026.4** | Aulas de 11/01 a 17/02 | Rode o plano a cerca de 60% nas semanas 4–8: mantenha os mundos da Trilha, os exercícios mínimos e os checkpoints, e corte os opcionais e metade do projeto. Estenda a Fase 3 por 3–4 semanas em março e abril, no ritmo do semestre. |
| **Desmotivação** | Adiar o início, abrir o site e fechar | Volte ao **dia mínimo** por 2–3 dias. Troque o tema do projeto por algo que você queira de verdade (autonomia). Marque uma sessão em dupla (pertencimento). Olhe o painel de métricas desde a Semana 0 (competência). Conte ao grupo. |
| **"Tutorial hell"** | Mais horas de vídeo do que de código; "entendo, mas não consigo fazer do zero" | Proporção vídeo:código de no máximo 1:2. "Feche a aba e reconstrua". Projetos só por especificação. Use exercícios de completar ou de Parsons como degrau intermediário. |
| **Travado num problema** | Mais de 25 min sem avanço | Escada de dicas, depois o patinho de borracha, depois a dica do tutor. Leia a solução, feche, e refaça amanhã. |
| **Dependência de IA** | "Pedi código" acima de 20% ou travar nas quintas | Uma semana inteira com as regras da Fase 1. Coloque na fila de re-resolução tudo o que a IA resolveu. |
| **Ofensiva quebrada** | Dois dias perdidos | Recomece hoje com o dia mínimo. Um dia não atrapalha o hábito; o que importa é não perder o terceiro. |
| **Burnout** | 3 ou mais dias com pavor de estudar, notas caindo apesar das horas, sono abaixo de 7 h | **Semana leve imediata** (50–60% da carga), 1–2 dias sem código, com desligamento total, descanso e hobbies ([Sonnentag & Fritz, 2007](https://doi.org/10.1037/1076-8998.12.3.204)). Volte pelo dia mínimo. |

## Depois das férias: manter e avançar em 2027.1

As aulas de 2027.1 vão de 15/03 a 16/07/2027.

**Ritmo de manutenção:**
- 10–15 min por dia de revisão no Trilha.
- 5–8 h por semana de estudo, que é o realista com disciplinas.
- **Um projeto pequeno por mês**.
- Domingo continua sendo de folga.

**Prioridades do semestre**, na ordem do ranking de mercado:
1. **SQL a fundo**, com o [CS50 SQL](https://cs50.harvard.edu/sql/) e o [PostgreSQL Exercises](https://pgexercises.com/).
2. **Docker e fundamentos de nuvem**, pela trilha [Docker Learn](https://docs.docker.com/learn/paths/get-started-with-docker-containers/).
3. **Inglês técnico todo dia**: ler documentação e escrever os READMEs em inglês.
4. **Fundamentos de computação** com o [CS50x](https://cs50.harvard.edu/x/) ou o [CS50x em português](https://cs50.ly/pt), e o livro [Problem Solving with Algorithms and Data Structures using Python](https://runestone.academy/ns/books/published/pythonds3/index.html).
5. **Python Fluente**, um capítulo a cada duas semanas ([pythonfluente.com](https://pythonfluente.com/2/)).

**Certificados gratuitos, se quiser um marco:**
- O **CS50P** dá certificado grátis com 70% ou mais em cada problema e no projeto final ([CS50P certificate](https://cs50.harvard.edu/python/certificate/)). A página do projeto final indicava prazo em 30/06/2027.
- O **freeCodeCamp** tem uma certificação Python nova e gratuita: 5 projetos e uma prova de 50 questões ([anúncio de dez/2025](https://www.freecodecamp.org/news/freecodecamps-new-python-certification-is-now-live/)).

**Estágio:**
- Comece a se candidatar a partir do 2º ou 3º semestre.
- Onde procurar:
  - órgãos federais (bolsas pela IN 213/2019) e CADE;
  - Dataprev (seleção via CIEE);
  - empresas públicas e bancos;
  - fornecedores de tecnologia para governo;
  - a Residência em TIC do HUB-UnB.
- Na entrevista, prepare-se para **explicar** os seus projetos, inclusive o uso de IA. Pratique algoritmos com moderação, 1–2 problemas por semana, pelo [NeetCode Roadmap](https://neetcode.io/roadmap) ou pelo [Tech Interview Handbook](https://www.techinterviewhandbook.org/), para processos de bancos e de Big Tech.

**Comunidade:**
- Entre no Telegram do [GruPy-DF](https://t.me/grupydf) e do [PyData BSB](https://t.me/PyDataBSB).
- Acompanhe o [@pythonbrasil](https://t.me/pythonbrasil) e a lista de [comunidades locais](https://python.org.br/comunidades-locais).
- A Python Brasil 2026 foi em Florianópolis ([site](https://2026.pythonbrasil.org.br/)). A sede da edição de 2027 **ainda não foi anunciada**.
- Meta do semestre: **um pull request aceito** num projeto de código aberto, encontrado via [goodfirstissue.dev](https://goodfirstissue.dev/) ou [up-for-grabs.net](https://up-for-grabs.net/).

## Catálogo de recursos (um clique)

Todos os links abaixo foram abertos e conferidos em 10/12/2026 pelas notas de pesquisa. Contagens de vídeos e durações são aproximadas, porque playlists mudam. **Grátis** significa acesso gratuito ao conteúdo; o certificado pode ser pago.

### Em português

**O site do plano**
- **Trilha Python (o site do plano)** — [LINK_TRILHA] — Python de verdade no navegador:
  - 10 mundos com lições e desafios corrigidos automaticamente;
  - XP, níveis, ofensiva com "pequi congelado";
  - revisão espaçada (Leitner), playground e ranking de amigos;
  - tutor de IA que só dá dicas.
  
  Grátis · uso diário.

**Trilho principal em vídeo (do zero)**
- [Curso em Vídeo, Python Mundo 1](https://www.youtube.com/playlist?list=PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6) — fundamentos, aulas #01–#11 e exercícios #001–#035. Grátis · 48 vídeos, cerca de 10,6 h.
- [Curso em Vídeo, Python Mundo 2](https://www.youtube.com/playlist?list=PLHz_AreHm4dk_nZHmxxf_J0WRAqy5Czye) — estruturas de controle, aulas #12–#15 e exercícios #036–#071. Grátis · 42 vídeos, cerca de 9,7 h.
- [Curso em Vídeo, Python Mundo 3](https://www.youtube.com/playlist?list=PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH) — tuplas, listas, dicionários, funções, módulos e exceções; aulas #16–#23 e exercícios #072–#115. Grátis · 51 vídeos, cerca de 14,5 h.
- [Curso em Vídeo, Python POO (o "Mundo 4")](https://www.youtube.com/playlist?list=PLHz_AreHm4dn_RXXoa3Ameh77f95Hgwv3) — orientação a objetos, ainda recebendo aulas em dezembro de 2026. Grátis · 54 vídeos, cerca de 22 h.
- Site do Curso em Vídeo — [Mundo 1](https://www.cursoemvideo.com/curso/python-3-mundo-1/), [Mundo 2](https://www.cursoemvideo.com/curso/python-3-mundo-2/), [Mundo 3](https://www.cursoemvideo.com/curso/python-3-mundo-3/) e [Mundo 4](https://www.cursoemvideo.com/curso/python-3-mundo-4-40-horas/) — aulas, exercícios e o "Teste Python" de cada Mundo. Grátis com cadastro; certificado pago.
- Atenção: o Curso em Vídeo foi gravado há anos e usa IDLE/PyCharm. Os conceitos continuam valendo, mas as ferramentas modernas (uv, ruff, pytest, type hints) vêm de outras fontes deste catálogo.

**Revisões rápidas e alternativas**
- [Hashtag, Curso de Python 2025](https://www.youtube.com/playlist?list=PLpdAy0tYrnKyjl4SSIkt0l6DFzMVmtfLd) — curso relâmpago do básico. Grátis · 10 vídeos, cerca de 3,8 h.
- [Dunossauro, Curso introdutório de Python](https://www.youtube.com/watch?v=yTQDbqmv8Ho) — aula única, de 2020. Grátis · 4h15.
- [Dunossauro, "Quer aprender python?"](https://www.youtube.com/playlist?list=PLOQgLBuj2-3LwyKrvIde88moVcFWAN2Xz) — curadoria para iniciantes. Grátis · 8 vídeos.
- [Otávio Miranda, Curso de Python (2019)](https://www.youtube.com/playlist?list=PLbIBj8vQhvm0ayQsrhEf-7-8JAj-MwmPr) — do ambiente até POO. Grátis · 49 vídeos, cerca de 16,4 h.
- [Didática Tech, Python para Iniciantes](https://www.youtube.com/playlist?list=PLyqOvdQmGdTSEPnO0DKgHlkXb8x3cyglD) — usa Anaconda/Jupyter. Grátis · 14 vídeos, cerca de 2,9 h.
- [CS50x em português](https://cs50.ly/pt) — o curso de ciência da computação de Harvard (C, Python, SQL, web), em playlist em português. Grátis · 13 vídeos.
- [CC50 (Fundação Estudar)](https://www.estudarfora.org.br/cursos/cc50/) — a versão brasileira do CS50. Grátis.
- [USP/Coursera, Introdução à Ciência da Computação com Python, Parte 1](https://www.coursera.org/learn/ciencia-computacao-python-conceitos) e [Parte 2](https://www.coursera.org/learn/ciencia-computacao-python-conceitos-2) — rigor acadêmico e exercícios corrigidos automaticamente. Os materiais e o certificado podem exigir a opção paga; há auxílio financeiro · cerca de 4 semanas × 10 h por parte.
- [Alura, Formação Linguagem Python](https://www.alura.com.br/formacao-linguagem-python) — trilha estruturada. Pago.

**Livros e documentação**
- [Tutorial oficial do Python em português](https://docs.python.org/pt-br/3/tutorial/) — a referência de base, atualizado para a 3.15. Grátis.
- [Pense em Python (2ª ed.)](https://penseallen.github.io/PensePython2e/) e [a versão mdBook](https://pense-python.caravela.club/) — pensar como cientista da computação; 19 capítulos. Grátis.
- [Python Fluente, 2ª ed. (Luciano Ramalho)](https://pythonfluente.com/2/) — o livro avançado de referência, completo e oficial em português; cobre até o Python 3.10/3.11. Grátis.
- [Introdução à Programação com Python (Nilo Menezes)](https://python.nilo.pro.br/) — livro pago, mas o site dá grátis as soluções de todos os exercícios.
- [Pro Git em português](https://git-scm.com/book/pt-br/v2) — o livro de Git. Grátis.

**Ferramentas: terminal, Git, ambiente, testes e tipos**
- [Otávio Miranda, Ambiente Python Moderno 2025 (uv, Ruff, Pyright, pyproject, VS Code)](https://www.youtube.com/watch?v=HuAc85cLRx0) — o setup profissional atual. Grátis · 37 min.
- [Otávio Miranda, venv + VS Code no Windows](https://www.youtube.com/watch?v=m1TYpvIYm74) — ambiente virtual passo a passo. Grátis · 7 min.
- [Tiago Matos, Curso gratuito de Git e GitHub](https://www.youtube.com/playlist?list=PLcoYAcR89n-qbO7YAVj5S0alABLis_QVU) — Git na prática, atualizado em janeiro de 2026. Grátis · 15 vídeos, cerca de 2,5 h.
- [Curso em Vídeo, Git e GitHub](https://www.youtube.com/playlist?list=PLHz_AreHm4dm7ZULPAmadvNhH6vk9oNZA) — pelo GitHub Desktop, sem terminal; de 2020. Grátis · 13 vídeos, cerca de 8,1 h.
- [Learn Git Branching (pt_BR)](https://learngitbranching.js.org/?locale=pt_BR) — Git interativo e visual. Grátis.
- [GitHub Docs, "Olá, Mundo"](https://docs.github.com/pt/get-started/using-github/hello-world) — primeiro repositório. Grátis.
- Dunossauro sobre testes: [Pytest, uma introdução (#167)](https://www.youtube.com/watch?v=MjQCvJmc31A), 1h58, e [Fixtures (#168)](https://www.youtube.com/watch?v=sidi9Z_IkLU), 1h52. Grátis.
- Dunossauro sobre empacotamento e CI: [pyproject.toml (#257)](https://www.youtube.com/watch?v=6p1HKaHrk0Y), 2h12; [GitHub Actions (#170)](https://www.youtube.com/watch?v=L1f6N6NcgPw), 1h59; [Construindo um pacote Python do zero](https://www.youtube.com/playlist?list=PLOQgLBuj2-3LiHhK1upnjpHiFzcJ472QS), 13 vídeos. Grátis.
- [Otávio Miranda, Curso de Type Hints](https://www.youtube.com/playlist?list=PLbIBj8vQhvm04EuddtleOAoEmfU9vwQlN) — do básico ao avançado. Grátis · 19 vídeos, cerca de 11,5 h.
- [Otávio Miranda, Logging no Python](https://www.youtube.com/playlist?list=PLbIBj8vQhvm28qR-yvWP3JELGelWxsxaI) — curso completo, atualizado em 2026. Grátis · 19 vídeos.

**Intermediário e pythônico**
- [Dunossauro, Minissérie pythônica: Funções](https://www.youtube.com/playlist?list=PLOQgLBuj2-3LRIKxqcse1EL4hXhUFuHsR) — argumentos, empacotamento, `partial`, funções aninhadas. Grátis · 10 vídeos.
- [Dunossauro, Trilogia das funções](https://www.youtube.com/playlist?list=PLOQgLBuj2-3LqssmOySRIAr5JFoVH7DK0) — geradores, corrotinas, funções como objetos (fevereiro de 2026). Grátis · 3 lives.
- [Dunossauro, Python collections](https://www.youtube.com/playlist?list=PLOQgLBuj2-3KkZPqnuv5LVuf-lBtWPkf7) — Grátis · 5 lives.
- [Dunossauro, Python dataclasses](https://www.youtube.com/playlist?list=PLOQgLBuj2-3L5jkw26QitAF_sfcYXyHjf) — de 2018; os conceitos continuam valendo. Grátis · 3 vídeos.
- [Dunossauro, Orientação a objetos (Lives #61–#70)](https://www.youtube.com/playlist?list=PLOQgLBuj2-3L_L6ahsBVA_SzuGtKre3OK) — herança, composição, métodos mágicos, ABCs. Grátis · cerca de 8,9 h.
- [Otávio Miranda, Python POO](https://www.youtube.com/playlist?list=PLbIBj8vQhvm34qAAEEH_PdL2tMG9rz-P7) — inclui dataclasses e metaclasses. Grátis · 12 vídeos.
- [Otávio Miranda, Expressões regulares](https://www.youtube.com/playlist?list=PLbIBj8vQhvm1VnTa2Np5vDzCxVtyaYLMr) — Grátis · 14 vídeos.
- [Pythonando, playlist Python](https://www.youtube.com/playlist?list=PL3gEA6Xsr_el4nYUy_aF13bMWg5o9nxM8) — métodos mágicos, stubs, Streamlit; ativa em 2026. Grátis · 68 vídeos.
- [Dunossauro, Novidades do Python 3.15 (#307)](https://www.youtube.com/watch?v=1XdSQRfAa4I) — de setembro de 2026. Grátis · 2h09.

**Avançado**
- [Dunossauro, Padrões de projeto](https://www.youtube.com/playlist?list=PLOQgLBuj2-3IPHFlBmqhtbM4vLJg9tob4) — Grátis · 12 vídeos, cerca de 15 h.
- [Dunossauro, Paralelismo e concorrência](https://www.youtube.com/playlist?list=PLOQgLBuj2-3KU6TnzJQJVfL5aiaOQuZ4o) — threads, multiprocessing, asyncio. Grátis · 12 vídeos, cerca de 13,1 h.
- [Dunossauro, Geradores e corrotinas (AsyncIO)](https://www.youtube.com/playlist?list=PLOQgLBuj2-3J4IRxalwXhRMU6UPoaigf9) — Grátis · 4 lives.
- [Dunossauro, WSGI, ASGI e servidores (#301)](https://www.youtube.com/watch?v=EupE5tPh5ds) — Grátis.
- [Otávio Miranda, Programação concorrente](https://www.youtube.com/playlist?list=PLbIBj8vQhvm0YZFsgLK4Fhc0a1kRxj_xx) — Grátis · 8 vídeos, cerca de 6 h.

**Dados**
- [Programação Dinâmica, Análise de Dados em Python](https://www.youtube.com/playlist?list=PL5TJqBvpXQv5N3iV68bGBkea0HjMk98lR) — com dados reais do ENEM. Grátis · 26 vídeos, cerca de 8,4 h.
- [Programação Dinâmica, Dicas de Pandas](https://www.youtube.com/playlist?list=PL5TJqBvpXQv6SSsEgQrNwpOLTupXPuiMQ) — Grátis · 21 vídeos.
- [Hashtag, Pandas Python](https://www.youtube.com/playlist?list=PLpdAy0tYrnKwBTr4Ouo3LBeT6ZXgOgi7h) — Grátis · 16 vídeos, cerca de 13,2 h.
- [Otávio Miranda, SQL com MySQL](https://www.youtube.com/playlist?list=PLbIBj8vQhvm2WT-pjGS5x7zUzmh4VgvRk) — Grátis · 25 vídeos, cerca de 5,4 h.
- [Hashtag, Curso de Streamlit](https://www.youtube.com/playlist?list=PLpdAy0tYrnKyEqDC6ymS4MQaAOnDXCUY0) — dashboards. Grátis · 4 vídeos.
- [Khan Academy, Estatística e probabilidade](https://pt.khanacademy.org/math/statistics-probability) — Grátis.
- [Didática Tech, Python para Machine Learning e Análise de Dados](https://www.youtube.com/playlist?list=PLyqOvdQmGdTR46HUxDA6Ymv4DGsIjvTQ-) — Grátis · 29 vídeos.
- [Programação Dinâmica, Machine Learning em Python](https://www.youtube.com/playlist?list=PL5TJqBvpXQv5CBxLkdqmou_86syFK7U3Q) — Grátis · 14 vídeos.

**Backend e web**
- [FastAPI do Zero (Dunossauro), edição 2026](https://fastapidozero.dunossauro.com/estavel/) — o melhor curso gratuito de backend moderno em português: CRUD, Alembic, JWT, async, Docker, CI e deploy. Usa Poetry. Grátis · 14 aulas + projeto.
- [Dunossauro, Curso de FastAPI 2025 (vídeo)](https://www.youtube.com/playlist?list=PLOQgLBuj2-3KT9ZWvPmaGFQ0KjIez0403) — Grátis · 15 vídeos, cerca de 25,8 h.
- [Hashtag, Curso de FastAPI](https://www.youtube.com/playlist?list=PLpdAy0tYrnKy3TvpCT-x7kGqMQ5grk1Xq) — Grátis · 10 vídeos, cerca de 6,3 h.
- [Documentação do FastAPI em português](https://fastapi.tiangolo.com/pt/) e o [tutorial](https://fastapi.tiangolo.com/pt/tutorial/) — Grátis.
- [Django Girls Tutorial (pt)](https://tutorial.djangogirls.org/pt/), [tutorial oficial do Django (pt-br)](https://docs.djangoproject.com/pt-br/stable/intro/tutorial01/) e [MDN Django (pt-BR)](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Extensions/Server-side/Django) — Grátis.
- [Pythonando, Django](https://www.youtube.com/playlist?list=PL3gEA6Xsr_el-1m_ew_kwPVGgDiG1nwY-) — ativa em 2026. Grátis · 74 vídeos.
- [Jefferson Lobato, Curso de Django](https://www.youtube.com/playlist?list=PLLVddSbilcumgeyk0z6ko5U_FYPfbRO2C) — projeto completo. Grátis · 26 vídeos, cerca de 9,6 h.
- [Dunossauro, SQLAlchemy](https://www.youtube.com/playlist?list=PLOQgLBuj2-3IFQw1PvImi9iMDZrX6v_4_) — inclui Alembic. Grátis · 4 lives.

**Automação**
- [Dunossauro, Web Scraping com Python](https://www.youtube.com/playlist?list=PLOQgLBuj2-3K2IUFOEF0YG6T9fEJwqhJo) — Requests, BeautifulSoup, Selenium, Scrapy. Grátis · 8 lives.
- [Dunossauro, CLIs](https://www.youtube.com/playlist?list=PLOQgLBuj2-3IvU8rfQdwfiAwf180Vr_o-) — argparse, Click, Fire. Grátis.
- [Hashtag, Automações com PyAutoGUI](https://www.youtube.com/playlist?list=PLpdAy0tYrnKySJiD-7rOdwBS7HCMPMDqP) — Grátis · 3 vídeos.
- [Dunossauro, 30 dias de Python (2026)](https://www.youtube.com/playlist?list=PLOQgLBuj2-3J6hIY4PZ13BWOqoJ9zDUq3) — temas variados, incluindo NLP com Polars. Grátis · 13 vídeos.

**IA e LLMs em português**
- [Hugging Face, LLM Course em português](https://huggingface.co/learn/llm-course/pt/chapter1/1) — Grátis.
- Microsoft "for Beginners" com tradução pt-BR no README:
  - [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) — 21 lições;
  - [AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners) — 18 lições;
  - [MCP for Beginners](https://github.com/microsoft/mcp-for-beginners);
  - [ML for Beginners](https://github.com/microsoft/ML-For-Beginners) — 26 lições.

  Grátis.
- [Otávio Miranda, LangChain e LangGraph com Python](https://www.youtube.com/playlist?list=PLbIBj8vQhvm09IqqLYIwLF5dGrcbJzFZc) — Grátis · 12 vídeos, cerca de 6,2 h.

**Prática em português**
- Exercícios #001–#115 do Curso em Vídeo (nas playlists e no site acima).
- [Python Tutor](https://pythontutor.com/visualize.html) — visualiza a execução passo a passo (interface em inglês). Grátis.
- [OBI, Pratique](https://olimpiada.ic.unicamp.br/pratique/) — problemas de provas anteriores da Olimpíada Brasileira de Informática. Grátis.
- [Soluções do livro do Nilo Menezes](https://python.nilo.pro.br/) — Grátis.
- **beecrowd** (antigo URI Online Judge) — juiz online com enunciados em português e uma categoria "Iniciante". O site bloqueou a verificação automática; procure "beecrowd" no buscador. Grátis.

**Comunidades**
- [Python Brasil](https://python.org.br/) e a lista de [comunidades locais](https://python.org.br/comunidades-locais).
- Telegram: [@pythonbrasil](https://t.me/pythonbrasil) (cerca de 23,9 mil inscritos), [GruPy-DF](https://t.me/grupydf) (cerca de 550 membros), [PyData BSB](https://t.me/PyDataBSB) (cerca de 920 membros) e [PyLadies Brasil](https://t.me/pyladiesbrasil).
- [Python Brasil 2026](https://2026.pythonbrasil.org.br/) — evento nacional anual. A sede de 2027 ainda não foi anunciada.

### Internacionais (em inglês; use legendas automáticas em português se precisar)

**Cursos de base**
- [CS50P, Harvard](https://cs50.harvard.edu/python/) — o melhor curso introdutório gratuito: 10 semanas (de funções a OOP) com projeto final. Tem [problem sets](https://cs50.harvard.edu/python/psets/) com correção automática, uma [playlist](https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V) e uma [versão em vídeo único](https://www.youtube.com/watch?v=nLRL_NcnK-4) (15h57). Roda no navegador pelo [cs50.dev](https://cs50.dev/). Grátis; certificado do edX pago.
- [Helsinki Python MOOC 2026](https://programming-26.mooc.fi/) — 14 partes, introdutório e avançado, com testes automáticos (TMC). **A edição 2026 fica aberta até o fim de 2026**. A [edição 2025](https://programming-25.mooc.fi/) continua no ar, e uma edição 2027 não foi verificada. Grátis.
- [freeCodeCamp, certificação Python](https://www.freecodecamp.org/learn/python-v9/) — editor no navegador, 5 projetos e prova de 50 questões ([anúncio](https://www.freecodecamp.org/news/freecodecamps-new-python-certification-is-now-live/)). Grátis.
- [Python for Everybody (Dr. Chuck)](https://www.py4e.com/) — Grátis.
- [MIT 6.100L (Fall 2022)](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/) — introdução a CS com Python, com [playlist](https://www.youtube.com/playlist?list=PLUl4u3cNGP62A-ynp6v6-LGBCzeH3VAQB). Grátis · 26 vídeos.
- [Kaggle Learn: Python](https://www.kaggle.com/learn/python) — micro-curso em notebooks. Grátis.
- [The Python Tutorial (inglês)](https://docs.python.org/3/tutorial/index.html) — Grátis.

**Vídeos e canais**
- Corey Schafer: [Beginner Tutorials](https://www.youtube.com/playlist?list=PL-osiE80TeTskrapNbzXhwoFUiLCjGgY7) (26) e [Python Tutorials](https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU) (158). Grátis.
- Programming with Mosh: [em 1 hora](https://www.youtube.com/watch?v=kqtD5dpn9C8) e [curso completo de 6h14](https://www.youtube.com/watch?v=_uQrJ0TkZlc). Grátis.
- [freeCodeCamp, Learn Python (Mike Dane)](https://www.youtube.com/watch?v=rfscVS0vtbw) — Grátis · 4h26.
- [Socratica, Python](https://www.youtube.com/playlist?list=PLi01XoE8jYohWFPpC17Z-wWhPOSuh8Er-) — Grátis · 64 vídeos.
- Intermediário e avançado: [ArjanCodes](https://www.youtube.com/@ArjanCodes) (design), [mCoding](https://www.youtube.com/@mCoding) (internals) e [anthonywritescode](https://www.youtube.com/@anthonywritescode) (ferramentas). Grátis.

**Livros gratuitos**
- [Automate the Boring Stuff, 3ª ed.](https://automatetheboringstuff.com/) — automação prática; livre para ler online. Grátis.
- [Think Python, 3ª ed.](https://allendowney.github.io/ThinkPython/) — inteiro em Jupyter. Grátis.
- [Beyond the Basic Stuff with Python](https://inventwithpython.com/beyond/) — a ponte para o intermediário. Grátis.
- [The Big Book of Small Python Projects](https://inventwithpython.com/bigbookpython/) — projetos curtos e divertidos. Grátis.
- [Test-Driven Development with Python](https://www.obeythetestinggoat.com/pages/book.html) e [Architecture Patterns with Python](https://www.cosmicpython.com/) — Grátis online.
- [Composing Programs (CS 61A)](https://www.composingprograms.com/) — abstração e recursão. Grátis.
- [PEP 8](https://peps.python.org/pep-0008/) e [The Hitchhiker's Guide to Python](https://docs.python-guide.org/) — estilo e boas práticas. Grátis.

**Pagos, como referência**
- [Effective Python, 3ª ed.](https://effectivepython.com/) — 125 itens.
- [Python Crash Course, 3ª ed.](https://nostarch.com/python-crash-course-3rd-edition) — US$39,99 (e-book) ou US$49,99 (impresso + e-book); [recursos grátis](https://ehmatthes.github.io/pcc_3e/).
- [Python Morsels](https://www.pythonmorsels.com/) — teste de 7 dias.
- [Boot.dev](https://www.boot.dev/pricing) — gamificado; mostrou desconto de 55% para o Brasil.
- [Real Python](https://realpython.com/start-here/) — muitos tutoriais grátis; parte do conteúdo é paga.

**Ferramentas profissionais**
- [Missing Semester 2026 (MIT)](https://missing.csail.mit.edu/2026/) — shell, Git, depuração, empacotamento, qualidade de código e "Agentic Coding". Tem [playlist](https://www.youtube.com/playlist?list=PLyzOVJj3bHQunmnnTXrNbZnBaCA-ieK4L) e [tradução comunitária em português](https://missing.csail.mit.edu/), não revisada pelos autores. Grátis · 9 aulas.
- [The Linux Command Line (livro)](https://linuxcommand.org/tlcl.php) e [OverTheWire Bandit](https://overthewire.org/wargames/bandit/) — o terminal na forma de jogo. Grátis.
- VS Code: [Python](https://code.visualstudio.com/docs/python/python-tutorial) e [debugging](https://code.visualstudio.com/docs/python/debugging). Grátis.
- uv: [Getting started](https://docs.astral.sh/uv/getting-started/) e [Projects](https://docs.astral.sh/uv/guides/projects/). Ruff: [tutorial](https://docs.astral.sh/ruff/tutorial/). Checadores de tipos: [ty](https://docs.astral.sh/ty/), [mypy](https://mypy.readthedocs.io/en/stable/getting_started.html) e [Pyright](https://microsoft.github.io/pyright/). Também o [pre-commit](https://pre-commit.com/). Grátis.
- pytest: [Get Started](https://docs.pytest.org/en/stable/getting-started.html) e o [tutorial do Real Python](https://realpython.com/pytest-python-testing/). Grátis.
- Real Python: [ambientes virtuais](https://realpython.com/python-virtual-environments-a-primer/) e [type checking](https://realpython.com/python-type-checking/). Grátis.
- [pdb](https://docs.python.org/3/library/pdb.html) — o depurador da biblioteca padrão. Grátis.

**Prática e desafios**
- [Exercism, trilha Python](https://exercism.org/tracks/python) — 146 exercícios com mentoria humana e uma [árvore de conceitos](https://exercism.org/tracks/python/concepts). Grátis.
- [Codewars](https://www.codewars.com/), [HackerRank Python](https://www.hackerrank.com/domains/python), [CodingBat](https://codingbat.com/python), [Edabit](https://edabit.com/challenges/python3), [Practice Python](https://www.practicepython.org/) e [CheckiO](https://py.checkio.org/) — Grátis (alguns têm planos pagos).
- [Python Koans](https://github.com/gregmalcolm/python_koans) — aprender por testes. Grátis.
- [Advent of Code 2026](https://adventofcode.com/2026) — puzzles de dezembro (formato curto até "meados de dezembro"); o criador pede que não se use IA. Grátis.
- [Project Euler](https://projecteuler.net/) e [CSES](https://cses.fi/problemset/) — matemática e algoritmos. Grátis.

**Dados**
- [Python for Data Analysis, 3E (Wes McKinney)](https://wesmckinney.com/book/) — o livro do criador do pandas, em acesso aberto. Grátis.
- [Tutoriais do pandas](https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html) e [Polars: Getting started](https://docs.pola.rs/user-guide/getting-started/). Grátis.
- Kaggle Learn: [Pandas](https://www.kaggle.com/learn/pandas), [Intro to SQL](https://www.kaggle.com/learn/intro-to-sql), [Advanced SQL](https://www.kaggle.com/learn/advanced-sql) e [Data Visualization](https://www.kaggle.com/learn/data-visualization). Grátis.
- SQL interativo: [SQLBolt](https://sqlbolt.com/), [SQL Murder Mystery](https://mystery.knightlab.com/), [Select Star SQL](https://selectstarsql.com/), [PostgreSQL Exercises](https://pgexercises.com/), [CS50 SQL](https://cs50.harvard.edu/sql/), [DataLemur](https://datalemur.com/) e [sql-practice](https://www.sql-practice.com/). Grátis.
- Visualização: [Matplotlib](https://matplotlib.org/stable/users/explain/quick_start.html), [seaborn](https://seaborn.pydata.org/tutorial.html), [Plotly](https://plotly.com/python/getting-started/) e as playlists de Corey Schafer de [Pandas](https://www.youtube.com/playlist?list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS) e [Matplotlib](https://www.youtube.com/playlist?list=PL-osiE80TeTvipOqomVEeZ1HRrcEvtZB_). Grátis.
- Estatística: [Think Stats, 3ª ed.](https://allendowney.github.io/ThinkStats/), [OpenIntro Statistics](https://www.openintro.org/book/os/) e [StatQuest](https://www.youtube.com/@statquest). Grátis.
- [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/), [DuckDB para Python](https://duckdb.org/docs/stable/clients/python/overview), [Data Engineering Zoomcamp](https://github.com/DataTalksClub/data-engineering-zoomcamp) e o [roadmap AI/Data Scientist](https://roadmap.sh/ai-data-scientist). Grátis.

**IA, ML e LLMs**
- Intuição sobre LLMs: [Karpathy, Intro to LLMs](https://www.youtube.com/watch?v=zjkBMFhNj_g), 59 min. Grátis.
- Fundamentos de ML: [Kaggle Intro to ML](https://www.kaggle.com/learn/intro-to-machine-learning), o [MOOC de scikit-learn do Inria](https://inria.github.io/scikit-learn-mooc/), o [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course) e [3Blue1Brown, Neural networks](https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi). Grátis.
- Mais avançados, que pedem Python sólido: [fast.ai](https://course.fast.ai/), [Karpathy, Zero to Hero](https://karpathy.ai/zero-to-hero.html) e [CS50 AI](https://cs50.harvard.edu/ai/). Grátis.
- Construir com APIs:
  - [Anthropic courses](https://github.com/anthropics/courses) — 5 cursos, na ordem sugerida;
  - [tutorial de engenharia de prompt](https://github.com/anthropics/prompt-eng-interactive-tutorial);
  - [Claude cookbooks](https://github.com/anthropics/claude-cookbooks);
  - [Anthropic Academy](https://anthropic.skilljar.com/);
  - [documentação da Claude](https://platform.claude.com/docs/en/get-started);
  - [OpenAI Cookbook](https://developers.openai.com/cookbook).

  Grátis; o uso das APIs é pago.
- Agentes, MCP e RAG:
  - ["Building effective agents"](https://www.anthropic.com/research/building-effective-agents);
  - [MCP docs](https://modelcontextprotocol.io/docs/getting-started/intro) e [SDK Python](https://github.com/modelcontextprotocol/python-sdk);
  - Hugging Face: [Agents Course](https://huggingface.co/learn/agents-course/unit0/introduction) e [MCP Course](https://huggingface.co/learn/mcp-course/unit0/introduction);
  - DeepLearning.AI: [MCP com a Anthropic](https://www.deeplearning.ai/courses/mcp-build-rich-context-ai-apps-with-anthropic) e [AI Python for Beginners](https://www.deeplearning.ai/courses/ai-python-for-beginners);
  - Kaggle: [5-Day GenAI](https://www.kaggle.com/learn-guide/5-day-genai) e [5-Day AI Agents](https://www.kaggle.com/learn-guide/5-day-agents);
  - [LLM Zoomcamp](https://github.com/DataTalksClub/llm-zoomcamp) e o [roadmap AI Engineer](https://roadmap.sh/ai-engineer).

  Grátis.

**Backend**
- [MDN, Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview), [FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/), [Pydantic](https://pydantic.dev/docs/validation/latest/get-started/), [SQLModel](https://sqlmodel.tiangolo.com/) e o [Full Stack FastAPI Template](https://github.com/fastapi/full-stack-fastapi-template). Grátis.
- [Django REST framework, Quickstart](https://www.django-rest-framework.org/tutorial/quickstart/), [Flask Tutorial](https://flask.palletsprojects.com/en/stable/tutorial/) e Corey Schafer: [Django](https://www.youtube.com/playlist?list=PL-osiE80TeTtoQCKZ03TU5fNfx2UY6U4p) e [Flask](https://www.youtube.com/playlist?list=PL-osiE80TeTs4UjLw5MM6OjgkjFeUxCYH). Grátis.
- [SQLAlchemy Unified Tutorial](https://docs.sqlalchemy.org/en/20/tutorial/index.html), [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html), [Docker Learn](https://docs.docker.com/learn/), [The Twelve-Factor App](https://12factor.net/) e o [roadmap Backend](https://roadmap.sh/backend). Grátis.

**Automação**
- HTTP: [Requests](https://requests.readthedocs.io/en/latest/user/quickstart/) e [HTTPX](https://www.python-httpx.org/).
- Scraping: [Beautiful Soup](https://www.crummy.com/software/BeautifulSoup/bs4/doc/), o [tutorial de scraper do Real Python](https://realpython.com/beautiful-soup-web-scraper-python/), [Scrapy](https://docs.scrapy.org/en/latest/intro/tutorial.html) e [Playwright para Python](https://playwright.dev/python/docs/intro).
- CLIs e arquivos: [argparse](https://docs.python.org/3/howto/argparse.html), [Typer](https://typer.tiangolo.com/tutorial/), [Rich](https://rich.readthedocs.io/en/latest/), [pathlib](https://docs.python.org/3/library/pathlib.html) e [openpyxl](https://openpyxl.readthedocs.io/en/stable/tutorial.html).

Grátis.

**Fundamentos de computação e entrevistas**
- Algoritmos: [pythonds3 (Runestone)](https://runestone.academy/ns/books/published/pythonds3/index.html), [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/), [VisuAlgo](https://visualgo.net/en) e [Big-O Cheat Sheet](https://www.bigocheatsheet.com/).
- Entrevistas: [NeetCode Roadmap](https://neetcode.io/roadmap) e [Tech Interview Handbook](https://www.techinterviewhandbook.org/).
- Currículos de computação: [Teach Yourself CS](https://teachyourselfcs.com/) e [OSSU](https://github.com/ossu/computer-science).

Grátis.

**Projetos e portfólio**
- Listas de projetos: [roadmap.sh, projetos Python](https://roadmap.sh/python/projects) (especificações do iniciante ao avançado), [project-based-learning](https://github.com/practical-tutorials/project-based-learning), [build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) e [karan/Projects](https://github.com/karan/Projects).
- README: [awesome-readme](https://github.com/matiassingers/awesome-readme).
- Primeira contribuição em código aberto: [goodfirstissue.dev](https://goodfirstissue.dev/), [up-for-grabs.net](https://up-for-grabs.net/) e [awesome-for-beginners](https://github.com/MunGell/awesome-for-beginners).
- Deploy de dashboards: [Streamlit](https://www.streamlit.io/).

Grátis.

### Dados públicos brasileiros para projetos (testados em 10/12/2026)

- [BrasilAPI: CEP](https://brasilapi.com.br/api/cep/v2/70910900) e [feriados de 2027](https://brasilapi.com.br/api/feriados/v1/2027).
- IBGE: [estados](https://servicodados.ibge.gov.br/api/v1/localidades/estados) e [nomes do Censo](https://servicodados.ibge.gov.br/api/v2/censos/nomes/maria).
- Banco Central: [SGS (433 = IPCA mensal; 11 = Selic)](https://api.bcb.gov.br/dados/serie/bcdata.sgs.433/dados/ultimos/3?formato=json) e [PTAX (câmbio)](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/).
- Legislativo: [Câmara dos Deputados, API v2](https://dadosabertos.camara.leg.br/api/v2/deputados?siglaUf=DF&itens=2) e [Senado, senadores em exercício](https://legis.senado.leg.br/dadosabertos/senador/lista/atual.json).
- [Portal da Transparência (Swagger)](https://api.portaldatransparencia.gov.br/swagger-ui/index.html) — provavelmente exige uma chave cadastrada (não confirmado).
- Portais e bases: [dados.gov.br](https://dados.gov.br/), [Base dos Dados](https://basedosdados.org/), [Brasil.IO](https://brasil.io/datasets/), [dados.unb.br](https://dados.unb.br/) e [Kaggle Olist (e-commerce brasileiro)](https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce).
- Tempo: [Open-Meteo (Brasília)](https://api.open-meteo.com/v1/forecast?latitude=-15.78&longitude=-47.93&current=temperature_2m) e [dados históricos do INMET](https://portal.inmet.gov.br/dadoshistoricos).

### Ferramentas de estudo

- [Python Tutor](https://pythontutor.com/visualize.html) — sempre preveja antes de avançar.
- [Anki: opções de baralho e FSRS](https://docs.ankiweb.net/deck-options.html) e [retenção ótima no FSRS](https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-optimal-retention).
- [Como escrever bons cartões (Andy Matuschak)](https://andymatuschak.org/prompts/).
- [Pôsteres das 6 estratégias (Learning Scientists)](https://www.learningscientists.org/downloadable-materials).
- [Resumo do PRIMM (Raspberry Pi Foundation)](https://static.raspberrypi.org/files/curriculum/quickreads/11-Pedagogy_Summary_PRIMM_V4_2023.pdf).
- [js-parsons](https://github.com/js-parsons/js-parsons), um widget de problemas de Parsons.

### Use só como complemento, ou evite

- **Antigos:**
  - ["Aulas Python" (Ignorância Zero)](https://www.youtube.com/playlist?list=PLfCKf0-awunOu2WyLe2pSD2fXUo795xRe), parada desde 2016;
  - [Python para Zumbis](https://www.youtube.com/playlist?list=PLUukMN0DTKCtbzhbYe2jdF4cr8MOWClXc), com aulas antigas.
  
  Os conceitos valem; as ferramentas, não.
- **Flask em português datado**: [Julia Rizza, 2017](https://www.youtube.com/playlist?list=PL3BqW_m3m6a05ALSBW02qDXmfDKIip2KX). Para Flask, prefira o [tutorial oficial](https://flask.palletsprojects.com/en/stable/tutorial/).
- **Material de Python 2**: o livro "Python para Desenvolvedores" (2010) e tutoriais da versão 2.7. Evite.
- **Não é Python**: a playlist de Padrões de Projeto (GoF) de Otávio Miranda é em TypeScript.
- **Fora do ar ou retirados em 10/12/2026**:
  - a "Lista de Exercícios" da wiki Python Brasil (o endereço redireciona para a página inicial);
  - o roteiro "beginner-python" do Microsoft Learn;
  - o guia de Python da documentação do Docker (404).

## Conclusão

O que separa um iniciante que "fez um curso de Python" de um candidato a estágio em 2027 não é a quantidade de conteúdo vista. É a capacidade de **ler, testar, explicar e verificar código**, inclusive código escrito por IA.

Isso muda a pergunta certa sobre as férias. Não é "quantas aulas consigo assistir?", e sim "quantas vezes vou recuperar, re-resolver e explicar sem ajuda?". Por isso este plano mede o progresso em provas sem consulta, checkpoints e projetos publicados, não em horas de vídeo ou em XP. A gamificação e os amigos existem para manter o ritmo durante os cerca de 66 dias que um hábito leva para se formar.

Há uma implicação que vai além das férias. Como a IA está automatizando justamente as tarefas de entrada, a vantagem de quem começa agora está em construir cedo os hábitos que antes só apareciam no pleno: testes, decisões registradas, dados reais e comunicação clara, em português e em inglês. Se você chegar a 15/03/2027 com os 10 mundos concluídos, dois checkpoints aprovados e um projeto final sobre dados brasileiros que sabe defender linha a linha, terá algo mais raro do que um certificado: evidência de que aprende sozinho e verifica o que entrega.
