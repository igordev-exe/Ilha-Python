# Recursos internacionais para aprender Python do zero ao avançado: catálogo verificado (checado em 2026-12-10)

Legenda de verificação (vale para todo o documento):
- **VERIFIED**: buscado em 2026-12-10 com curl/WebFetch, HTTP 200, e o título da página confere com o recurso. Em playlists do YouTube, o título e o número de vídeos foram extraídos da própria página. Em vídeos avulsos, a duração veio do `lengthSeconds` da página.
- **VERIFIED (redirect)**: a URL funciona, mas redireciona. O destino final é informado e é ele que deve ir no plano.
- **VERIFIED (SPA)**: retorna 200, mas é um app JavaScript, então o conteúdo não pôde ser lido pelo HTML.
- **UNVERIFIED**: bloqueado para checagem automática (403/Cloudflare/login) ou 404. Não usar sem checar manualmente.
- "PT" = disponibilidade em português (tradução, legendas ou versão PT).

---

## (A) Cursos e livros principais, do zero ao intermediário: verificar e descrever

### Takeaway
Todos os recursos centrais pedidos existem e estão no ar em dez/2026. O CS50P (Harvard) não tem mais URL por ano: `/python/2022/` redireciona para `/python/`. O CS50x está na edição "CS50x 2026". O MOOC de Helsinki tem edição **2026** (programming-26.mooc.fi, aberta até o fim de 2026). O freeCodeCamp lançou uma **nova certificação Python** (dez/2025, `/learn/python-v9/`). O roteiro "beginner-python" do Microsoft Learn foi **retirado** e hoje redireciona para o catálogo.

### Cited Findings
**Harvard CS50**
- **CS50P – CS50's Introduction to Programming with Python** (David J. Malan, Harvard). Link: https://cs50.harvard.edu/python/ VERIFIED. A antiga URL `https://cs50.harvard.edu/python/2022/` redireciona para `/python/`, então não existe versão "2026" com URL própria. Para iniciantes: "Designed for students with or without prior programming experience who'd like to learn Python specifically". O curso tem 10 semanas (0 Functions/Variables, 1 Conditionals, 2 Loops, 3 Exceptions, 4 Libraries, 5 Unit Tests, 6 File I/O, 7 Regular Expressions, 8 OOP, 9 Et Cetera) mais um Final Project. Não é preciso instalar nada além do navegador. Pode ser feito antes, durante ou depois do CS50x. — [CS50P](https://cs50.harvard.edu/python/)
  - Problem sets: https://cs50.harvard.edu/python/psets/ VERIFIED (Problem Set 0…). — [psets](https://cs50.harvard.edu/python/psets/)
  - Certificado **gratuito** CS50: exige "score of at least 70% on each of this course's problems as well as its final project". O certificado verificado do edX é **pago** e feito via cs50.edx.org/python. A página não informa preço nem prazo. — [CS50P certificate](https://cs50.harvard.edu/python/certificate/). Os certificados ficam no hub https://certificates.cs50.io/ (cs50.harvard.edu/certificates/ redireciona para lá). VERIFIED — [CS50 Certificates](https://cs50.harvard.edu/certificates/)
  - Página no edX: https://www.edx.org/learn/python/harvard-university-cs50-s-introduction-to-programming-with-python VERIFIED. cs50.edx.org/python redireciona para ela. — [edX CS50P](https://www.edx.org/learn/python/harvard-university-cs50-s-introduction-to-programming-with-python)
  - IDE no navegador: https://cs50.dev/ ("Visual Studio Code for CS50") VERIFIED — [cs50.dev](https://cs50.dev/)
  - Playlist do YouTube: https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V, VERIFIED, 11 vídeos. Versão em vídeo único no freeCodeCamp: https://www.youtube.com/watch?v=nLRL_NcnK-4, VERIFIED, 15h57m. Os dois são linkados na própria página do CS50P. — [CS50P](https://cs50.harvard.edu/python/)
- **CS50x 2026** (introdução a Ciência da Computação: C, Python, SQL, web). Link: https://cs50.harvard.edu/x/ VERIFIED (título "CS50x 2026"). Tem Weeks 0–10 e uma semana "Artificial Intelligence". Playlist "CS50x Lectures": https://www.youtube.com/playlist?list=PLhQjrBD2T380hlTqAU8HfvVepCcjCqTg6 (13 vídeos). Certificado: https://cs50.harvard.edu/x/certificate/ VERIFIED. **PT:** o menu do CS50 aponta "CS50x em português" em https://cs50.ly/pt, que redireciona para a playlist "CS50x em Português", https://www.youtube.com/playlist?list=PLXSX209johrU (13 vídeos), VERIFIED. — [CS50x](https://cs50.harvard.edu/x/)
- **CS50 AI – CS50's Introduction to Artificial Intelligence with Python**: https://cs50.harvard.edu/ai/ VERIFIED. As semanas começam em 0 Search, 1 Knowledge, 2 Uncertainty, 3 Optimization, 4 Learning (a extração cortou a lista ali). Playlist: https://www.youtube.com/playlist?list=PLhQjrBD2T381PopUTYtMSstgk-hsTGkVm (8 vídeos). Vídeo completo no freeCodeCamp: https://www.youtube.com/watch?v=5NgNicANyqM (11h51m). edX: https://www.edx.org/learn/artificial-intelligence/harvard-university-cs50-s-introduction-to-artificial-intelligence-with-python VERIFIED. — [CS50 AI](https://cs50.harvard.edu/ai/)
- **CS50 SQL – Introduction to Databases with SQL**: https://cs50.harvard.edu/sql/ VERIFIED — [CS50 SQL](https://cs50.harvard.edu/sql/)

**Universidades / MOOCs**
- **MIT 6.100L Introduction to CS and Programming using Python (Fall 2022, OCW)**: https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/ VERIFIED. Playlist: https://www.youtube.com/playlist?list=PLUl4u3cNGP62A-ynp6v6-LGBCzeH3VAQB (26 vídeos, "MIT 6.100L … Fall 2022"). — [MIT OCW 6.100L](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/)
- **University of Helsinki – Python Programming MOOC 2026**: https://programming-26.mooc.fi/ VERIFIED. Junta dois cursos: **Introduction to Programming** (partes 1–7, BSCS1001, 5 ECTS) e **Advanced Course in Programming** (partes 8–14, BSCS1002, 5 ECTS). A parte 14 é um projeto. Feito pelo Agile Education Research group. A página diz que "The course will be open until the end of the year 2026". Há aulas remotas às quintas por Zoom e gravações das partes 1–13. — [Helsinki MOOC 2026](https://programming-26.mooc.fi/)
  - Testes automáticos: os exercícios usam **TMC (Test My Code)**. Os exercícios da parte seguinte liberam "once you've gained 25% or more of the previous part's exercise points". Não é preciso matrícula. Quem passa recebe certificado em https://www.mooc.fi/en/profile/completions. É "free of charge and open to all". — [FAQ](https://programming-26.mooc.fi/faq/)
  - Os metadados indicam idioma English e "isAccessibleForFree": true — [Grading and exams](https://programming-26.mooc.fi/grading-and-exams/)
  - Edições anteriores ainda no ar: https://programming-25.mooc.fi/ e https://programming-24.mooc.fi/ VERIFIED — [2025](https://programming-25.mooc.fi/)
- **Python for Everybody (PY4E, Dr. Chuck)**: https://www.py4e.com/ e https://www.py4e.com/lessons VERIFIED. No Coursera: https://www.coursera.org/learn/python ("Python for Everybody: Write Your First Python Programs") VERIFIED — [PY4E](https://www.py4e.com/), [Coursera](https://www.coursera.org/learn/python)
- **Kaggle Learn** (micro-cursos gratuitos em notebook): hub https://www.kaggle.com/learn VERIFIED. Cursos: https://www.kaggle.com/learn/python, /pandas, /intro-to-machine-learning, /intermediate-machine-learning, /data-visualization, /intro-to-sql, /advanced-sql, /feature-engineering, /intro-to-deep-learning. Todos VERIFIED (títulos "Learn … Tutorials | Kaggle"). — [Kaggle Learn](https://www.kaggle.com/learn)
- **Google's Python Class**: https://developers.google.com/edu/python VERIFIED — [Google](https://developers.google.com/edu/python)
- **Microsoft Learn**: o antigo roteiro `learn.microsoft.com/en-us/training/paths/beginner-python/` (e o pt-br) **redireciona para a página de catálogo "Browse all training"**, ou seja, foi retirado. O que segue no ar é a série em vídeo **"Python for Beginners"**: https://learn.microsoft.com/en-us/shows/intro-to-python-development/ VERIFIED — [MS Learn redirect](https://learn.microsoft.com/en-us/training/paths/beginner-python/), [Python for Beginners show](https://learn.microsoft.com/en-us/shows/intro-to-python-development/)

**Documentação oficial e livros gratuitos**
- **The Python Tutorial (python.org)**: https://docs.python.org/3/tutorial/index.html VERIFIED (docs atualmente na **Python 3.15.3**). **PT-BR oficial:** https://docs.python.org/pt-br/3/tutorial/index.html ("O tutorial do Python — Documentação Python 3.15.3") VERIFIED — [EN](https://docs.python.org/3/tutorial/index.html), [PT-BR](https://docs.python.org/pt-br/3/tutorial/index.html)
- **Automate the Boring Stuff with Python, 3rd ed.** (Al Sweigart, No Starch): https://automatetheboringstuff.com/ VERIFIED. A página diz "Free to read" sob licença Creative Commons, e a compra na editora inclui ebook grátis. Capítulo 0 da 3ª edição: https://automatetheboringstuff.com/3e/chapter0.html ("…3rd Ed") VERIFIED — [ATBS](https://automatetheboringstuff.com/)
- **Think Python, 3rd ed.** (Allen B. Downey): https://allendowney.github.io/ThinkPython/ VERIFIED. Na 3ª edição, "The book is now entirely in Jupyter" e há links para Colab. Página da editora: https://greenteapress.com/wp/think-python-3rd-edition/ VERIFIED. **PT:** tradução da 2ª edição, "Pense em Python": https://penseallen.github.io/PensePython2e/ VERIFIED — [Think Python 3e](https://allendowney.github.io/ThinkPython/), [Pense em Python](https://penseallen.github.io/PensePython2e/)
- **Python Crash Course, 3rd ed.** (Eric Matthes): **PAGO**. Na No Starch custa $49.99 (impresso + ebook grátis) ou $39.99 (só ebook): https://nostarch.com/python-crash-course-3rd-edition VERIFIED. Recursos gratuitos do livro: https://ehmatthes.github.io/pcc_3e/ VERIFIED — [No Starch](https://nostarch.com/python-crash-course-3rd-edition)
- **Real Python** (tutoriais gratuitos; parte do conteúdo exige assinatura): https://realpython.com/start-here/, https://realpython.com/learning-paths/, https://realpython.com/tutorials/basics/, https://realpython.com/python-first-steps/. Todos VERIFIED — [Real Python](https://realpython.com/start-here/)

**YouTube e cursos em vídeo**
- **Corey Schafer** (canal https://www.youtube.com/@coreyms VERIFIED):
  - "Python Programming Beginner Tutorials": https://www.youtube.com/playlist?list=PL-osiE80TeTskrapNbzXhwoFUiLCjGgY7 (26 vídeos)
  - "Python Tutorials": https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU (158 vídeos)
  - "Pandas Tutorials": …list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS (11)
  - "Matplotlib Tutorials": …list=PL-osiE80TeTvipOqomVEeZ1HRrcEvtZB_ (10)
  - "Django Tutorials": …list=PL-osiE80TeTtoQCKZ03TU5fNfx2UY6U4p (17)
  - "Flask Tutorials": …list=PL-osiE80TeTs4UjLw5MM6OjgkjFeUxCYH (15)
  - "Git Tutorials": …list=PL-osiE80TeTuRUfjRe54Eea17-YfnOOAx (7)
  - Todas VERIFIED — [Corey beginner playlist](https://www.youtube.com/playlist?list=PL-osiE80TeTskrapNbzXhwoFUiLCjGgY7)
- **ArjanCodes**: https://www.youtube.com/@ArjanCodes VERIFIED. **mCoding (James Murphy)**: https://www.youtube.com/@mCoding VERIFIED. Atenção: o handle `@mCodingWithJamesMurphy` dá **404**. **anthonywritescode**: https://www.youtube.com/@anthonywritescode VERIFIED — [ArjanCodes](https://www.youtube.com/@ArjanCodes), [mCoding](https://www.youtube.com/@mCoding)
- **freeCodeCamp**:
  - **Nova certificação Python** (gratuita) em https://www.freecodecamp.org/learn/python-v9/, VERIFIED (SPA, link confirmado no anúncio oficial). Anúncio de 15/dez/2025 (Jessica Wilkins): cobre "functions, loops, dictionaries, sets, classes, data structures, algorithms". O formato é aulas com 3 perguntas de compreensão, depois workshops, labs e quizzes, com um "custom Python editor that runs Python code in the browser". O aluno faz "five certification projects", depois "the 50 question exam" e recebe uma "free verified certification". — [fCC announcement](https://www.freecodecamp.org/news/freecodecamps-new-python-certification-is-now-live/)
  - A certificação antiga, "Scientific Computing with Python", ainda responde em https://www.freecodecamp.org/learn/scientific-computing-with-python/ (VERIFIED SPA). Também existe "Data Analysis with Python" em /learn/data-analysis-with-python/ (VERIFIED SPA). — [fCC](https://www.freecodecamp.org/learn/scientific-computing-with-python/)
  - Vídeos: "Learn Python – Full Course for Beginners" (Mike Dane) https://www.youtube.com/watch?v=rfscVS0vtbw (4h26m) VERIFIED. "Python for Beginners – Full Course" (Beau Carnes) https://www.youtube.com/watch?v=eWRfhZUzrAc (4h39m) VERIFIED. Canal: https://www.youtube.com/@freecodecamp — [video](https://www.youtube.com/watch?v=rfscVS0vtbw)
  - **Dave Gray**: playlist "Python Tutorials for Beginners", https://www.youtube.com/playlist?list=PL0Zuz27SZ-6MQri81d012LwP5jvFZ_scc VERIFIED (título; não consegui extrair a contagem de vídeos). Canal: https://www.youtube.com/@DaveGrayTeachesCode — [playlist](https://www.youtube.com/playlist?list=PL0Zuz27SZ-6MQri81d012LwP5jvFZ_scc)
- **Programming with Mosh** (canal https://www.youtube.com/@programmingwithmosh):
  - "Python Full Course for Beginners": https://www.youtube.com/watch?v=_uQrJ0TkZlc (6h14m) VERIFIED
  - "Python for Beginners – Learn Coding with Python in 1 Hour": https://www.youtube.com/watch?v=kqtD5dpn9C8 (1h00m) VERIFIED
  - — [Mosh full](https://www.youtube.com/watch?v=_uQrJ0TkZlc)
- **Socratica**: "Python Programming Tutorials (Computer Science)", https://www.youtube.com/playlist?list=PLi01XoE8jYohWFPpC17Z-wWhPOSuh8Er- (64 vídeos) VERIFIED — [Socratica](https://www.youtube.com/playlist?list=PLi01XoE8jYohWFPpC17Z-wWhPOSuh8Er-)
- **Talk Python Training** (Michael Kennedy):
  - Os cursos **gratuitos** são de nicho ou patrocinados: Anvil web apps, Build an Audio AI App (AssemblyAI), Fundamentals of Dask, Getting started with Dask (0.6 h), Twilio/SendGrid Flask chat apps, Web Dashboards with Shiny (1.5 h) e Static Sites with Sphinx & Markdown.
  - Os cursos centrais são **PAGOS**: "Python for Absolute Beginners" (https://training.talkpython.fm/courses/python-for-absolute-beginners), "#100DaysOfCode in Python" (17.4 h) e "Write Pythonic Code Like a Seasoned Developer".
  - Catálogo: https://training.talkpython.fm/courses/all VERIFIED. Os materiais do #100DaysOfCode são gratuitos no GitHub: https://github.com/talkpython/100daysofcode-with-python-course VERIFIED — [Talk Python all courses](https://training.talkpython.fm/courses/all)
- **Python Morsels** (Trey Hunner): https://www.pythonmorsels.com/ VERIFIED. É **PAGO** e oferece "Free 7-Day Trial. No Payment Details Required". Proposta: "Write more Pythonic code in 30 minutes a week". — [Python Morsels](https://www.pythonmorsels.com/)

### Inferences
- **Ordem sugerida para iniciante absoluto:**
  1. CS50P (vídeo + psets + certificado grátis) **ou** Helsinki MOOC 2026, partes 1–7 (testes automáticos via TMC). Os dois são gratuitos, exigem código de verdade e dão certificado.
  2. Tutorial oficial (PT-BR) como referência.
  3. Automate the Boring Stuff 3e para projetos práticos.
  4. Helsinki partes 8–14 ou Think Python 3e para consolidar.
- Os vídeos longos de freeCodeCamp e Mosh servem como "primeiro contato" de 1–6 h, mas não substituem um curso com exercícios corrigidos.
- Não existe uma "CS50P 2026" com URL própria. O link estável é `https://cs50.harvard.edu/python/`.
- O MOOC de Helsinki fica aberto só até o fim de 2026. É provável que uma edição 2027 apareça em `programming-27.mooc.fi` (padrão -24/-25/-26), mas isso **não foi verificado**.

### Gaps
- Não consegui extrair horas estimadas dos cursos do Kaggle Learn (as páginas são SPA). Também não verifiquei carga horária oficial do CS50P/CS50x nem o preço atual do certificado edX.
- O nome do(a) instrutor(a) do MIT 6.100L e as semanas 5+ do CS50 AI não foram extraídos.
- Não verifiquei preços nem o conteúdo exato da parte paga do Real Python.
- O Google's Python Class está no ar, mas não verifiquei quando foi atualizado pela última vez (o material é antigo).
- O conteúdo da nova certificação fCC (`python-v9`) não é legível sem JS. Os detalhes vêm do anúncio oficial.

---

## (B) Conteúdo intermediário/avançado: código "pythônico" e engenharia de software

### Takeaway
Os quatro livros de referência estão confirmados. *Fluent Python* tem a **2ª edição em português gratuita online** (Python Fluente, pythonfluente.com/2/), um achado importante para quem estuda em PT. *Effective Python* 3e (125 itens, nov/2024) é pago. *Architecture Patterns with Python* (cosmicpython) e *TDD with Python* (Obey the Testing Goat) podem ser lidos de graça online. A página do *Robust Python* na O'Reilly bloqueou a checagem automática.

### Cited Findings
- **Fluent Python, 2nd ed.** (Luciano Ramalho): site companheiro com "Extra content", https://www.fluentpython.com/ VERIFIED. Página O'Reilly https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/ é **UNVERIFIED** (403 para bot). **PT GRATUITO:** "Python Fluente, 2ª Edição (2023)", https://pythonfluente.com/2/ VERIFIED (pythonfluente.com redireciona para /2/). — [fluentpython.com](https://www.fluentpython.com/), [pythonfluente.com/2](https://pythonfluente.com/2/)
- **Effective Python, 3rd ed.** (Brett Slatkin): "125 Specific Ways to Write Better Python… published by Pearson Addison-Wesley in November, 2024", passando de 90 para 125 práticas. Link https://effectivepython.com/ VERIFIED. **PAGO.** — [effectivepython.com](https://effectivepython.com/)
- **Architecture Patterns with Python** (Harry Percival & Bob Gregory): https://www.cosmicpython.com/ VERIFIED, com a opção "Or read it for free". Primeiro capítulo: https://www.cosmicpython.com/book/preface.html (redireciona para /book/preface) VERIFIED — [cosmicpython](https://www.cosmicpython.com/)
- **Robust Python** (Patrick Viafore, O'Reilly): https://www.oreilly.com/library/view/robust-python/9781098100650/ **UNVERIFIED** (403). **PAGO.** — [O'Reilly (403)](https://www.oreilly.com/library/view/robust-python/9781098100650/)
- **Test-Driven Development with Python** (Harry Percival, "Obey the Testing Goat"): https://www.obeythetestinggoat.com/pages/book.html VERIFIED. A página diz "Or read it here for free… It's all free". A home aponta a 3ª edição na O'Reilly Learning (ISBN 9781098148706). Atenção: `https://www.obeythetestinggoat.com/book/` dá **404**. — [Testing Goat book page](https://www.obeythetestinggoat.com/pages/book.html), [home](https://www.obeythetestinggoat.com/)
- **Beyond the Basic Stuff with Python** (Al Sweigart, grátis online): https://inventwithpython.com/beyond/ VERIFIED — [Beyond](https://inventwithpython.com/beyond/)
- **Composing Programs** (texto do CS 61A de Berkeley, em Python): https://www.composingprograms.com/ (redireciona para composingprograms.com/) VERIFIED. Curso: https://cs61a.org/ VERIFIED — [Composing Programs](https://www.composingprograms.com/)
- Guias de estilo e padrões, todos VERIFIED:
  - PEP 8: https://peps.python.org/pep-0008/
  - The Hitchhiker's Guide to Python: https://docs.python-guide.org/
  - Python Design Patterns (Brandon Rhodes): https://python-patterns.guide/
  - Refactoring.Guru, Design Patterns in Python: https://refactoring.guru/design-patterns/python
  - Python HOWTOs: https://docs.python.org/3/howto/index.html
  - — [PEP 8](https://peps.python.org/pep-0008/)
- **Hypermodern Python** (Claudio Jolowicz, série de blog sobre tooling moderno): https://cjolowicz.github.io/posts/hypermodern-python-01-setup/ VERIFIED (redirect). Destino: http://blog.claudiojolowicz.com/posts/hypermodern-python-01-setup/ — [Hypermodern Python](https://cjolowicz.github.io/posts/hypermodern-python-01-setup/)
- Canais do YouTube: ArjanCodes (design e arquitetura), mCoding (internals e boas práticas), anthonywritescode (tooling e CPython). Todos VERIFIED — [ArjanCodes](https://www.youtube.com/@ArjanCodes), [mCoding](https://www.youtube.com/@mCoding), [anthonywritescode](https://www.youtube.com/@anthonywritescode)
- Pagos, para referência: Talk Python "Write Pythonic Code Like a Seasoned Developer" (https://training.talkpython.fm/courses/write-clean-pythonic-code) e "Rock Solid Python: Type Hints & Modern Tools" (https://training.talkpython.fm/courses/python-type-hint-course-with-hands-on-examples). Ambos VERIFIED — [Talk Python](https://training.talkpython.fm/courses/write-clean-pythonic-code)

### Inferences
- **Sequência sugerida (depois do nível intermediário):**
  1. Beyond the Basic Stuff (grátis)
  2. Python Fluente 2ª ed. **em PT, grátis**
  3. Effective Python 3e (pago, para consulta item a item)
  4. TDD with Python (grátis)
  5. Architecture Patterns with Python (grátis)
  6. Robust Python (pago, opcional, foco em tipagem)
- Para um aluno brasileiro, o Python Fluente gratuito em PT é provavelmente o recurso avançado de maior valor do catálogo.

### Gaps
- Não verifiquei se a versão online gratuita do Testing Goat já é a 3ª edição ou ainda a 2ª. A página do livro não deixa isso explícito no trecho extraído.
- A página O'Reilly do Robust Python ficou inacessível para verificação (403).

---

## (C) Plataformas de prática e exercícios

### Takeaway
Todas as plataformas pedidas estão no ar, exceto o LeetCode, que bloqueia checagem automática (Cloudflare 403). O **Advent of Code 2026** existe e mantém o formato curto introduzido em 2025: começa em 1º de dezembro e termina "mid-December" (o calendário de 2025 tem 12 dias), sem leaderboard global, e o criador desencoraja o uso de IA.

### Cited Findings
- **Exercism, trilha Python** (grátis, com mentoria humana): https://exercism.org/tracks/python VERIFIED, "access to 146 exercises". — [Exercism](https://exercism.org/tracks/python)
- **Codewars**: https://www.codewars.com/ VERIFIED. **HackerRank Python**: https://www.hackerrank.com/domains/python VERIFIED ("Solve Python Code Challenges"). — [Codewars](https://www.codewars.com/), [HackerRank](https://www.hackerrank.com/domains/python)
- **LeetCode**: https://leetcode.com/problemset/ e https://leetcode.com/studyplan/top-interview-150/ são **UNVERIFIED** (403 "Just a moment…", Cloudflare). — [LeetCode](https://leetcode.com/problemset/)
- **NeetCode**: https://neetcode.io/roadmap, https://neetcode.io/practice e https://neetcode.io/practice?tab=neetcode150 são VERIFIED (SPA). Canal: https://www.youtube.com/@NeetCode VERIFIED — [NeetCode roadmap](https://neetcode.io/roadmap)
- **Advent of Code 2026**: https://adventofcode.com/2026 VERIFIED. O About diz que "The puzzles still start on December 1st… and puzzles come out every day (ending mid-December)", que "I removed the global leaderboard" (os privados continuam), que os puzzles liberam à meia-noite EST/UTC-5 e que, sobre IA, a resposta é "No". O calendário de 2025 vai de calendar-day1 a calendar-day12. — [AoC 2026 about](https://adventofcode.com/2026/about), [AoC 2025](https://adventofcode.com/2025)
- **Project Euler**: https://projecteuler.net/ VERIFIED. **Rosalind** (bioinformática): https://rosalind.info/problems/locations/ VERIFIED. **CheckiO**: https://py.checkio.org/ VERIFIED. **CodingBat Python**: https://codingbat.com/python VERIFIED. **Edabit**: https://edabit.com/challenges/python3 VERIFIED ("2,500+ Python Challenges"). **Practice Python**: https://www.practicepython.org/ VERIFIED ("Beginner Python exercises"). — [Project Euler](https://projecteuler.net/), [Edabit](https://edabit.com/challenges/python3)
- **Python Tutor** (visualização passo a passo da execução): https://pythontutor.com/visualize.html VERIFIED — [Python Tutor](https://pythontutor.com/visualize.html)
- **Python Koans** (aprender via TDD, suporta Python 3): https://github.com/gregmalcolm/python_koans VERIFIED — [python_koans](https://github.com/gregmalcolm/python_koans)
- **Boot.dev**: **PAGO** (assinatura mensal ou anual). Para visitantes do Brasil a página de preços mostrou desconto PPP de 55% em BRL. O curso https://www.boot.dev/courses/learn-code-python redireciona para https://www.boot.dev/courses/learn-python-beginners. Ambos VERIFIED — [Boot.dev pricing](https://www.boot.dev/pricing)
- **#100DaysOfCode**: https://www.100daysofcode.com/ VERIFIED. Estrutura em Python com materiais grátis: https://github.com/talkpython/100daysofcode-with-python-course VERIFIED — [100DaysOfCode](https://www.100daysofcode.com/)
- SQL e entrevistas de dados: https://datalemur.com/ e https://www.sql-practice.com/, ambos VERIFIED. Programação competitiva: CSES Problem Set https://cses.fi/problemset/ VERIFIED — [CSES](https://cses.fi/problemset/)

### Inferences
- **Quando usar cada plataforma:**
  - Semana 1 em diante: Python Tutor, para visualizar a execução.
  - Do 1º ao 3º mês: CodingBat, Practice Python e Edabit (muito fácil a médio).
  - Junto com a fase intermediária: Exercism, pela mentoria.
  - Depois do básico: Codewars e HackerRank, com pouca prática diária.
  - Todo dezembro: Advent of Code. Com o formato de 12 dias ficou mais viável para iniciantes.
  - Fase de entrevistas: NeetCode e LeetCode.
  - Opcionais, para quem gosta de matemática ou biologia: Project Euler e Rosalind.

### Gaps
- Não verifiquei de forma independente o número total de puzzles do AoC 2026. O About diz só "ending mid-December", e o número 12 foi confirmado apenas no calendário de 2025.
- Não verifiquei o status atual de preço/assinatura de Edabit e CheckiO.

---

## (D1) Trilha de Dados: pandas/Polars, SQL, visualização, estatística

### Takeaway
Há uma trilha de dados de alta qualidade quase toda gratuita: o livro de Wes McKinney (3E em acesso aberto), o guia oficial do Polars, o Python Data Science Handbook, Kaggle Learn, um bom conjunto de práticas de SQL e estatística (Think Stats 3e, OpenIntro, ISLP). O "Mode SQL Tutorial" agora **redireciona para o ThoughtSpot SQL Tutorial**.

### Cited Findings
- **Python for Data Analysis, 3E** (Wes McKinney): https://wesmckinney.com/book/ VERIFIED. "The 3rd edition … is now available as an 'Open Access'" (a edição é de 2022). — [wesmckinney.com/book](https://wesmckinney.com/book/)
- **pandas, tutoriais oficiais**: https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html VERIFIED (docs pandas 3.1.2) — [pandas](https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html)
- **Polars User Guide**: https://docs.pola.rs/ ("Index – Polars user guide") VERIFIED. https://docs.pola.rs/user-guide/ redireciona para a raiz. Getting started: https://docs.pola.rs/user-guide/getting-started/ VERIFIED. **Modern Polars** (Kevin Heavey, grátis): https://kevinheavey.github.io/modern-polars/ VERIFIED — [Polars](https://docs.pola.rs/user-guide/getting-started/)
- **Python Data Science Handbook** (Jake VanderPlas, grátis online): https://jakevdp.github.io/PythonDataScienceHandbook/ VERIFIED. O código está sob licença MIT. — [PDSH](https://jakevdp.github.io/PythonDataScienceHandbook/)
- **Data Science from Scratch** (Joel Grus): o código está em https://github.com/joelgrus/data-science-from-scratch VERIFIED. O livro é **PAGO**, e a página O'Reilly (https://www.oreilly.com/library/view/data-science-from/9781492041122/) é **UNVERIFIED** (403). — [GitHub](https://github.com/joelgrus/data-science-from-scratch)
- **SQL**, todos VERIFIED:
  - SQLBolt: https://sqlbolt.com/
  - Mode SQL Tutorial: https://mode.com/sql-tutorial/ (redireciona para https://www.thoughtspot.com/sql-tutorial)
  - PostgreSQL Exercises: https://pgexercises.com/
  - SQL Murder Mystery: https://mystery.knightlab.com/
  - Select Star SQL: https://selectstarsql.com/
  - Kaggle Intro to SQL / Advanced SQL: https://www.kaggle.com/learn/intro-to-sql, https://www.kaggle.com/learn/advanced-sql
  - CS50 SQL: https://cs50.harvard.edu/sql/
  - — [SQLBolt](https://sqlbolt.com/), [Mode redirect](https://mode.com/sql-tutorial/)
- **Visualização**, todos VERIFIED:
  - Matplotlib Quick start (3.11.2): https://matplotlib.org/stable/users/explain/quick_start.html
  - seaborn tutorial (0.13.2): https://seaborn.pydata.org/tutorial.html
  - Plotly: https://plotly.com/python/getting-started/
  - Kaggle Data Visualization: https://www.kaggle.com/learn/data-visualization
  - Corey Schafer, playlists de Pandas (11) e Matplotlib (10)
  - — [Matplotlib](https://matplotlib.org/stable/users/explain/quick_start.html)
- **Estatística**, todos VERIFIED:
  - Think Stats, 3rd ed. (Downey, Jupyter, grátis): https://allendowney.github.io/ThinkStats/
  - OpenIntro Statistics (grátis): https://www.openintro.org/book/os/
  - An Introduction to Statistical Learning (ISLP): https://www.statlearning.com/
  - Khan Academy Estatística **em PT**: https://pt.khanacademy.org/math/statistics-probability
  - StatQuest: https://www.youtube.com/@statquest
  - — [Think Stats](https://allendowney.github.io/ThinkStats/), [OpenIntro](https://www.openintro.org/book/os/)
- **DuckDB, cliente Python**: https://duckdb.org/docs/stable/clients/python/overview VERIFIED (meta-redirect para a versão atual dos docs) — [DuckDB](https://duckdb.org/docs/stable/clients/python/overview)
- **DataTalksClub Zoomcamps** (gratuitos, por coortes): Data Engineering, https://github.com/DataTalksClub/data-engineering-zoomcamp VERIFIED. Hub: https://datatalks.club/ — [DE Zoomcamp](https://github.com/DataTalksClub/data-engineering-zoomcamp)
- roadmap.sh: https://roadmap.sh/ai-data-scientist VERIFIED — [roadmap](https://roadmap.sh/ai-data-scientist)

### Inferences
- **Sequência sugerida para Dados:**
  1. Kaggle Python, depois Kaggle Pandas (aquecimento).
  2. SQLBolt, depois SQL Murder Mystery, depois Kaggle Intro/Advanced SQL ou pgexercises.
  3. Wes McKinney 3E, capítulos de pandas.
  4. Kaggle Data Visualization, depois seaborn/Matplotlib.
  5. Think Stats 3e, com StatQuest e Khan PT como apoio.
  6. Polars User Guide e Modern Polars.
  7. PDSH como referência.
  8. Projeto final com DuckDB/Polars e dados reais. Opcional: DE Zoomcamp.

### Gaps
- Não verifiquei horas e lições dos cursos do Kaggle (SPA).
- Não verifiquei se o conteúdo do ThoughtSpot SQL Tutorial é idêntico ao antigo Mode tutorial.

---

## (D2) Trilha de IA/ML e engenharia com LLMs (scikit-learn, PyTorch, Hugging Face, APIs de LLM, RAG, agentes, MCP)

### Takeaway
Todos os recursos pedidos estão no ar. O LLM Course da Hugging Face tem **versão em português** (/learn/llm-course/pt/). Os currículos da Microsoft no GitHub (Generative AI, AI Agents, MCP e ML for Beginners) têm **traduções pt-BR**. A Anthropic oferece cursos no GitHub (5 cursos, em ordem sugerida) e na Anthropic Academy (Skilljar). A documentação da Claude mudou para `platform.claude.com/docs`, e a da MCP está versionada (2026-07-28).

### Cited Findings
**Fundamentos de ML e DL**
- **Neural Networks: Zero to Hero** (Andrej Karpathy): https://karpathy.ai/zero-to-hero.html VERIFIED. Pré-requisitos: "solid programming (Python), intro-level math (e.g. derivative, gaussian)". Playlist: https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ (10 vídeos) VERIFIED. Complementos: "[1hr Talk] Intro to Large Language Models", https://www.youtube.com/watch?v=zjkBMFhNj_g (59m), e "Deep Dive into LLMs like ChatGPT", https://www.youtube.com/watch?v=7xTGNNLPyMI (3h31m). Ambos VERIFIED — [zero-to-hero](https://karpathy.ai/zero-to-hero.html)
- **fast.ai, Practical Deep Learning for Coders**: https://course.fast.ai/ VERIFIED. É um "free course designed for people with some coding experience" com "9 lessons". Playlist: https://www.youtube.com/playlist?list=PLfYUBJiXbdtSvpQjSnJJ_PmDQB_VyT5iU (8 vídeos) VERIFIED — [fast.ai](https://course.fast.ai/)
- **Google Machine Learning Crash Course**: https://developers.google.com/machine-learning/crash-course VERIFIED — [MLCC](https://developers.google.com/machine-learning/crash-course)
- **scikit-learn MOOC (Inria)**: https://inria.github.io/scikit-learn-mooc/ VERIFIED. Versão com inscrição: https://www.fun-mooc.fr/en/courses/machine-learning-python-scikit-learn/ VERIFIED. User Guide oficial (scikit-learn 1.10.0): https://scikit-learn.org/stable/user_guide.html VERIFIED — [Inria MOOC](https://inria.github.io/scikit-learn-mooc/)
- **PyTorch, "Learn the Basics"** (tutorials 2.15): https://docs.pytorch.org/tutorials/beginner/basics/intro.html VERIFIED. **Zero to Mastery Learn PyTorch** (livro online grátis): https://www.learnpytorch.io/ VERIFIED — [PyTorch basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html)
- **Hands-On ML** (Aurélien Géron, livro **PAGO**, notebooks grátis): 3ª ed. em https://github.com/ageron/handson-ml3 VERIFIED. Repositório da edição nova, "handson-mlp": https://github.com/ageron/handson-mlp VERIFIED — [handson-ml3](https://github.com/ageron/handson-ml3)
- **Dive into Deep Learning**: https://d2l.ai/ VERIFIED. **3Blue1Brown, "Neural networks"**: https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi (10 vídeos). **StatQuest, "Machine Learning"**: https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF (106 vídeos). Todos VERIFIED — [3b1b](https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi)
- Kaggle: Intro to ML, Intermediate ML, Feature Engineering e Intro to Deep Learning. Todos VERIFIED — [Kaggle intro ML](https://www.kaggle.com/learn/intro-to-machine-learning)
- Coursera, Machine Learning Specialization (Andrew Ng): https://www.coursera.org/specializations/machine-learning-introduction VERIFIED. O certificado é pago. — [Coursera](https://www.coursera.org/specializations/machine-learning-introduction)

**Hugging Face**
- Hub de cursos: https://huggingface.co/learn VERIFIED
- **LLM Course**: https://huggingface.co/learn/llm-course/chapter1/1 VERIFIED. **PT:** https://huggingface.co/learn/llm-course/pt/chapter1/1 ("Introdução") VERIFIED. A antiga URL /nlp-course/pt/ redireciona para lá.
- **AI Agents Course**: https://huggingface.co/learn/agents-course/unit0/introduction VERIFIED. A URL pt-BR testada deu 404.
- **MCP Course**: https://huggingface.co/learn/mcp-course/unit0/introduction VERIFIED
- **Open-Source AI Cookbook**: https://huggingface.co/learn/cookbook/index VERIFIED
- — [HF LLM course PT](https://huggingface.co/learn/llm-course/pt/chapter1/1), [Agents](https://huggingface.co/learn/agents-course/unit0/introduction), [MCP](https://huggingface.co/learn/mcp-course/unit0/introduction)

**Construindo com APIs de LLM**
- **DeepLearning.AI** (cursos curtos gratuitos): a URL /short-courses/ agora redireciona para https://www.deeplearning.ai/courses. Exemplos, todos VERIFIED:
  - "AI Python for Beginners": https://www.deeplearning.ai/courses/ai-python-for-beginners
  - "MCP: Build Rich-Context AI Apps with Anthropic": https://www.deeplearning.ai/courses/mcp-build-rich-context-ai-apps-with-anthropic
  - "Agentic AI": https://www.deeplearning.ai/courses/agentic-ai
  - "ChatGPT Prompt Engineering for Developers": https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/ (redirect)
  - — [DLAI](https://www.deeplearning.ai/short-courses/)
- **Anthropic**:
  - https://github.com/anthropics/courses VERIFIED. O repositório "currently contains five courses" e recomenda a ordem Anthropic API fundamentals, depois Prompt engineering interactive tutorial, depois Real world prompting, depois Prompt evaluations, depois Tool use.
  - Tutorial interativo: https://github.com/anthropics/prompt-eng-interactive-tutorial VERIFIED
  - Cookbooks: https://github.com/anthropics/claude-cookbooks VERIFIED
  - Anthropic Academy: https://anthropic.skilljar.com/ VERIFIED, com cursos como "Building with the Claude API" (https://anthropic.skilljar.com/claude-with-the-anthropic-api) e "Introduction to Model Context Protocol" (https://anthropic.skilljar.com/introduction-to-model-context-protocol), ambos VERIFIED
  - Docs: https://docs.claude.com/en/docs/get-started redireciona para https://platform.claude.com/docs/en/get-started VERIFIED
  - Artigo "Building effective AI agents": https://www.anthropic.com/research/building-effective-agents VERIFIED (/engineering/ redireciona para /research/)
  - — [anthropics/courses](https://github.com/anthropics/courses)
- **OpenAI**: https://cookbook.openai.com/ redireciona para https://developers.openai.com/cookbook VERIFIED. GitHub: https://github.com/openai/openai-cookbook VERIFIED. Agents SDK: https://openai.github.io/openai-agents-python/ VERIFIED — [OpenAI Cookbook](https://cookbook.openai.com/)
- **MCP**: https://modelcontextprotocol.io/docs/getting-started/intro redireciona para a versão de docs **2026-07-28**, VERIFIED. SDK Python oficial: https://github.com/modelcontextprotocol/python-sdk VERIFIED. FastMCP: https://gofastmcp.com/ VERIFIED — [MCP intro](https://modelcontextprotocol.io/docs/getting-started/intro)
- Pydantic AI: https://ai.pydantic.dev/ redireciona para https://pydantic.dev/docs/ai/overview/ VERIFIED — [Pydantic AI](https://ai.pydantic.dev/)
- **Microsoft "for Beginners"** (GitHub, grátis, **com traduções pt-BR e pt-PT**; os links estão no README de cada repo):
  - Generative AI for Beginners ("21 Lessons"): https://github.com/microsoft/generative-ai-for-beginners, PT-BR em /blob/main/translations/pt-BR/README.md
  - AI Agents for Beginners ("18 Lessons"): https://github.com/microsoft/ai-agents-for-beginners, PT-BR em /blob/main/translations/pt-BR/README.md
  - MCP for Beginners: https://github.com/microsoft/mcp-for-beginners, PT-BR em /blob/main/translations/pt-BR/README.md
  - ML for Beginners ("12 weeks, 26 lessons, 52 quizzes"): https://github.com/microsoft/ML-For-Beginners, PT-BR em /blob/main/translations/pt-BR/README.md
  - Repos VERIFIED, links de tradução extraídos do HTML do repo. Atenção: os caminhos `translations/pt` e `translations/br` dão 404, o correto é `pt-BR`. — [GenAI for Beginners](https://github.com/microsoft/generative-ai-for-beginners)
- **Kaggle × Google**: "5-Day AI Agents Intensive", https://www.kaggle.com/learn-guide/5-day-agents, e "5-Day Gen AI Intensive", https://www.kaggle.com/learn-guide/5-day-genai. Ambos VERIFIED — [5-day agents](https://www.kaggle.com/learn-guide/5-day-agents)
- **LLMs from scratch** (Sebastian Raschka, código do livro): https://github.com/rasbt/LLMs-from-scratch VERIFIED — [rasbt](https://github.com/rasbt/LLMs-from-scratch)
- **DataTalksClub** (grátis):
  - ML Zoomcamp ("Learn ML engineering for free…"): https://github.com/DataTalksClub/machine-learning-zoomcamp VERIFIED
  - LLM Zoomcamp ("a free online course about real-l[ife LLM applications]"): https://github.com/DataTalksClub/llm-zoomcamp VERIFIED
  - — [LLM Zoomcamp](https://github.com/DataTalksClub/llm-zoomcamp)
- roadmap.sh AI Engineer: https://roadmap.sh/ai-engineer VERIFIED — [roadmap](https://roadmap.sh/ai-engineer)
- Pagos, como referência: *AI Engineering* (Chip Huyen, O'Reilly), https://www.oreilly.com/library/view/ai-engineering/9781098166298/, **UNVERIFIED** (403). Talk Python "LLM Building Blocks for Python" e "Agentic AI Programming for Python", ambos VERIFIED — [Talk Python LLM](https://training.talkpython.fm/courses/llm-building-blocks-for-python)

### Inferences
- **Sequência sugerida para IA/ML e LLMs** (depois do núcleo de Python e de NumPy/pandas):
  1. Kaggle Intro ML e Intermediate ML, com StatQuest e 3b1b para intuição.
  2. scikit-learn MOOC (Inria).
  3. Google MLCC (opcional).
  4. PyTorch "Learn the Basics" e learnpytorch.io.
  5. fast.ai Part 1.
  6. Karpathy Zero to Hero (exige matemática e Python sólidos).
  7. HF LLM Course **em PT**.
  8. Engenharia com LLMs: curso "Anthropic API fundamentals" (GitHub), depois Prompt engineering interactive tutorial, depois Tool use. Em paralelo: DLAI cursos curtos e OpenAI Cookbook.
  9. RAG e agentes: Microsoft Generative AI for Beginners e AI Agents for Beginners (PT-BR), mais HF Agents Course.
  10. MCP: docs oficiais e SDK Python, depois HF MCP Course ou curso DLAI/Anthropic sobre MCP, depois MCP for Beginners (PT-BR).
  11. Projeto: LLM Zoomcamp.
- Os currículos da Microsoft com pt-BR são a principal porta de entrada **em português** para LLM e agentes nesta lista.

### Gaps
- Não confirmei o título oficial do livro associado a `ageron/handson-mlp` (presumivelmente a edição com PyTorch). O título do repo só diz "A series of Jupyter notebooks…".
- Não confirmei se os cursos do HF Agents e MCP têm tradução PT (a URL pt-BR testada do Agents course deu 404).
- Não verifiquei se cursos DLAI e Skilljar oferecem legendas em PT.

---

## (D3) Trilha Backend/Web: FastAPI, Django, REST, bancos/SQLAlchemy, Docker, deploy

### Takeaway
A documentação oficial do backend Python tem ótima cobertura em português: **FastAPI (pt)**, **Django docs (pt-br, versão 6.1 estável)**, **Django Girls (pt)** e **MDN Django (pt-BR)**. O "TDD with Python" é gratuito online. O guia de linguagem Python da Docker (`/guides/python/`) dá 404 hoje, e o "Get started" redireciona para o novo portal "Docker Learn".

### Cited Findings
- **FastAPI, Tutorial/User Guide**: https://fastapi.tiangolo.com/tutorial/ VERIFIED. **PT:** https://fastapi.tiangolo.com/pt/tutorial/ ("Tutorial – Guia de Usuário") VERIFIED — [FastAPI PT](https://fastapi.tiangolo.com/pt/tutorial/)
- **Full Stack FastAPI Template**: https://github.com/fastapi/full-stack-fastapi-template VERIFIED. **SQLModel**: https://sqlmodel.tiangolo.com/ VERIFIED. **Pydantic**: https://docs.pydantic.dev/latest/ redireciona para https://pydantic.dev/docs/validation/latest/get-started/ VERIFIED — [template](https://github.com/fastapi/full-stack-fastapi-template)
- **Django, tutorial oficial**: https://docs.djangoproject.com/en/stable/intro/tutorial01/ redireciona para **/en/6.1/** VERIFIED. **PT-BR:** https://docs.djangoproject.com/pt-br/stable/intro/tutorial01/ redireciona para /pt-br/6.1/ ("Escrevendo seu primeiro app Django, parte 1") VERIFIED — [Django PT-BR](https://docs.djangoproject.com/pt-br/stable/intro/tutorial01/)
- **Django Girls Tutorial**: https://tutorial.djangogirls.org/en/ VERIFIED. **PT:** https://tutorial.djangogirls.org/pt/ ("Introdução") VERIFIED — [Django Girls PT](https://tutorial.djangogirls.org/pt/)
- **MDN, Django Web Framework**: EN em https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Django VERIFIED. **PT-BR** em https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Extensions/Server-side/Django VERIFIED. MDN "Overview of HTTP": https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview VERIFIED — [MDN Django PT-BR](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Extensions/Server-side/Django)
- **Django REST framework, Quickstart**: https://www.django-rest-framework.org/tutorial/quickstart/ VERIFIED. **Flask Tutorial** (3.1.x): https://flask.palletsprojects.com/en/stable/tutorial/ VERIFIED. LearnDjango (Will Vincent, tutoriais grátis e livros pagos): https://learndjango.com/ VERIFIED — [DRF](https://www.django-rest-framework.org/tutorial/quickstart/)
- **Bancos de dados**: SQLAlchemy Unified Tutorial (2.0), https://docs.sqlalchemy.org/en/20/tutorial/index.html VERIFIED. Alembic Tutorial (1.20.1), https://alembic.sqlalchemy.org/en/latest/tutorial.html VERIFIED. PostgreSQL Tutorial (docs versão 19), https://www.postgresql.org/docs/current/tutorial.html VERIFIED — [SQLAlchemy](https://docs.sqlalchemy.org/en/20/tutorial/index.html)
- **TDD with Python** (grátis online): https://www.obeythetestinggoat.com/pages/book.html VERIFIED — [Testing Goat](https://www.obeythetestinggoat.com/pages/book.html)
- **Docker**: https://docs.docker.com/get-started/ redireciona para https://docs.docker.com/learn/ ("Docker Learn") VERIFIED. Trilha "Get started with Docker containers": https://docs.docker.com/learn/paths/get-started-with-docker-containers/ VERIFIED. O guia Python (`https://docs.docker.com/guides/python/`, `/guides/language/python/`, `/language/python/`) é **UNVERIFIED** (404 em 2026-12-10). Uma busca indica que ele existia e usava FastAPI com Docker Hardened Images, mas o sitemap atual só lista uma página de migração "dhi/…/python". — [Docker Learn](https://docs.docker.com/get-started/), [busca sobre guia Python](https://docs.docker.com/guides/language/python)
- **roadmap.sh**: https://roadmap.sh/python e https://roadmap.sh/backend, ambos VERIFIED — [roadmap python](https://roadmap.sh/python)
- **The Twelve-Factor App**: https://12factor.net/ VERIFIED — [12factor](https://12factor.net/)
- Vídeo: Corey Schafer, playlists Django (17) e Flask (15), VERIFIED. Pagos: TestDriven.io, https://testdriven.io/courses/ VERIFIED — [testdriven](https://testdriven.io/courses/)

### Inferences
- **Sequência sugerida para Backend:**
  1. MDN HTTP Overview.
  2. FastAPI Tutorial (PT).
  3. SQL (CS50 SQL ou SQLBolt) e PostgreSQL Tutorial.
  4. SQLAlchemy Unified Tutorial e Alembic (ou SQLModel).
  5. pytest com TDD with Python.
  6. Docker Learn ("Get started with Docker containers").
  7. Full Stack FastAPI Template como projeto de referência.
  8. Django: Django Girls (PT), depois o tutorial oficial do Django (PT-BR), depois DRF Quickstart.
  9. 12-Factor e o roadmap.sh/backend para fechar lacunas.
- Para deploy, as páginas oficiais "Deployment" do FastAPI e do Django são o caminho mais estável. Não verifiquei páginas de provedores PaaS.

### Gaps
- Não encontrei a URL atual do guia de linguagem Python da Docker (404). Fica pendente verificar se ele migrou para docs.docker.com/learn/.
- Não verifiquei guias de deploy em provedores (Render, Fly.io, Railway).

---

## (D4) Trilha de Automação/Scripting: arquivos, web scraping, APIs, CLIs

### Takeaway
*Automate the Boring Stuff* 3e (grátis online) é o eixo da trilha. A documentação oficial de requests/HTTPX, BeautifulSoup, Scrapy, Playwright, Typer/Click/argparse, pathlib, Rich e openpyxl está toda verificada e atualizada.

### Cited Findings
- **Automate the Boring Stuff, 3e**: https://automatetheboringstuff.com/ VERIFIED ("Free to read") — [ATBS](https://automatetheboringstuff.com/)
- **The Big Book of Small Python Projects** (Sweigart, grátis): https://inventwithpython.com/bigbookpython/ VERIFIED — [Big Book](https://inventwithpython.com/bigbookpython/)
- **Arquivos**: pathlib, https://docs.python.org/3/library/pathlib.html VERIFIED. openpyxl Tutorial (3.1.3), https://openpyxl.readthedocs.io/en/stable/tutorial.html VERIFIED — [pathlib](https://docs.python.org/3/library/pathlib.html)
- **HTTP e APIs**: Requests Quickstart (2.34.2), https://requests.readthedocs.io/en/latest/user/quickstart/ VERIFIED. HTTPX, https://www.python-httpx.org/ VERIFIED — [requests](https://requests.readthedocs.io/en/latest/user/quickstart/)
- **Web scraping**:
  - Beautiful Soup docs (4.14.3): https://www.crummy.com/software/BeautifulSoup/bs4/doc/ VERIFIED
  - Real Python, "Beautiful Soup: Build a Web Scraper With Python": https://realpython.com/beautiful-soup-web-scraper-python/ VERIFIED
  - Scrapy Tutorial (2.20.0): https://docs.scrapy.org/en/latest/intro/tutorial.html VERIFIED
  - Playwright for Python: https://playwright.dev/python/docs/intro VERIFIED
  - — [Scrapy](https://docs.scrapy.org/en/latest/intro/tutorial.html)
- **CLIs**: argparse tutorial, https://docs.python.org/3/howto/argparse.html VERIFIED. Typer, https://typer.tiangolo.com/tutorial/ VERIFIED. Click (8.6.x), https://click.palletsprojects.com/en/stable/ VERIFIED. Rich (14.1.0), https://rich.readthedocs.io/en/latest/ VERIFIED — [Typer](https://typer.tiangolo.com/tutorial/)

### Inferences
- **Sequência sugerida para Automação:**
  1. ATBS 3e (arquivos, planilhas, PDFs, e-mail, agendamento).
  2. pathlib e argparse.
  3. requests ou HTTPX consumindo APIs públicas.
  4. BeautifulSoup, depois Playwright (páginas dinâmicas), depois Scrapy (escala).
  5. Typer e Rich para empacotar scripts como CLIs.
  6. Publicar com uv (ver seção E).
  7. Projetos variados com o Big Book of Small Python Projects.

### Gaps
- Não pesquisei cursos em vídeo específicos de automação (por exemplo, o curso pago do Sweigart na Udemy).

---

## (E) Ferramentas essenciais: Git/GitHub, linha de comando, VS Code, ambientes virtuais, uv, ruff, pytest, checagem de tipos, depuração

### Takeaway
O **Missing Semester do MIT tem edição 2026** (IAP, janeiro de 2026), agora com aulas de "Agentic Coding", "Packaging and Shipping Code" e "Code Quality", e playlist própria de 9 vídeos. **Pro Git (pt-br)**, **Learn Git Branching (pt_BR)** e **GitHub Docs (pt)** estão disponíveis em português. A Astral mantém docs de uv, ruff e ty (type checker).

### Cited Findings
- **The Missing Semester of Your CS Education** (MIT): https://missing.csail.mit.edu/ VERIFIED. Edição **2026**: https://missing.csail.mit.edu/2026/ VERIFIED. Aulas: Course Overview + Introduction to the Shell; Command-line Environment; Development Environment and Tools; Debugging and Profiling; Version Control and Git; Packaging and Shipping Code; Agentic Coding; Beyond the Code; Code Quality (12–23 de janeiro). Playlist "Missing Semester IAP 2026": https://www.youtube.com/playlist?list=PLyzOVJj3bHQunmnnTXrNbZnBaCA-ieK4L (9 vídeos) VERIFIED. Playlist 2020: https://www.youtube.com/playlist?list=PLyzOVJj3bHQuloKGG59rS43e29ro7I57J (11 vídeos). A home lista traduções comunitárias, incluindo **Portuguese** ("We have not vetted them"). — [Missing Semester 2026](https://missing.csail.mit.edu/2026/), [home](https://missing.csail.mit.edu/)
- **Pro Git** (livro grátis): https://git-scm.com/book/en/v2 VERIFIED. **PT-BR:** https://git-scm.com/book/pt-br/v2 VERIFIED (HTTP 200) — [Pro Git pt-br](https://git-scm.com/book/pt-br/v2)
- **Learn Git Branching** (interativo): https://learngitbranching.js.org/?locale=pt_BR VERIFIED (SPA) — [LGB](https://learngitbranching.js.org/?locale=pt_BR)
- **GitHub**:
  - Hello World: https://docs.github.com/en/get-started/start-your-journey/hello-world (redireciona para /get-started/using-github/hello-world)
  - **PT:** https://docs.github.com/pt/get-started/using-github/hello-world ("Olá, Mundo")
  - GitHub Skills: https://skills.github.com/ (redireciona para "GitHub Learn")
  - Todos VERIFIED
  - Corey Schafer, playlist "Git Tutorials" (7 vídeos)
  - — [GitHub Hello World PT](https://docs.github.com/pt/get-started/start-your-journey/hello-world)
- **Linha de comando**: The Linux Command Line (William Shotts, livro grátis), https://linuxcommand.org/tlcl.php VERIFIED. OverTheWire Bandit, https://overthewire.org/wargames/bandit/ VERIFIED — [TLCL](https://linuxcommand.org/tlcl.php)
- **VS Code**: "Getting Started with Python in VS Code", https://code.visualstudio.com/docs/python/python-tutorial VERIFIED. "Python debugging in VS Code", https://code.visualstudio.com/docs/python/debugging VERIFIED. Talk Python "VS Code for Python Developers" (pago) — [VS Code Python](https://code.visualstudio.com/docs/python/python-tutorial)
- **Ambientes e empacotamento**:
  - uv: https://docs.astral.sh/uv/, https://docs.astral.sh/uv/getting-started/ e https://docs.astral.sh/uv/guides/projects/ ("Working on projects")
  - Real Python, "Python Virtual Environments: A Primer": https://realpython.com/python-virtual-environments-a-primer/
  - Packaging Python Projects (PyPA): https://packaging.python.org/en/latest/tutorials/packaging-projects/
  - Todos VERIFIED
  - — [uv](https://docs.astral.sh/uv/getting-started/)
- **Lint, formatação e tipos**:
  - Ruff: https://docs.astral.sh/ruff/ e Ruff Tutorial https://docs.astral.sh/ruff/tutorial/
  - ty (type checker da Astral): https://docs.astral.sh/ty/
  - mypy getting started (mypy 2.4.1): https://mypy.readthedocs.io/en/stable/getting_started.html
  - Pyright: https://microsoft.github.io/pyright/
  - Real Python, "Python Type Checking (Guide)": https://realpython.com/python-type-checking/
  - pre-commit: https://pre-commit.com/
  - Todos VERIFIED
  - — [Ruff tutorial](https://docs.astral.sh/ruff/tutorial/), [ty](https://docs.astral.sh/ty/)
- **Testes**: pytest Get Started, https://docs.pytest.org/en/stable/getting-started.html VERIFIED. Real Python "pytest Tutorial: Effective Python Testing", https://realpython.com/pytest-python-testing/ VERIFIED — [pytest](https://docs.pytest.org/en/stable/getting-started.html)
- **Depuração**: pdb, https://docs.python.org/3/library/pdb.html VERIFIED, mais o debugging do VS Code (acima) e o Python Tutor (seção C) — [pdb](https://docs.python.org/3/library/pdb.html)

### Inferences
- **Quando introduzir cada ferramenta:**
  - Semana 1: VS Code (e/ou cs50.dev).
  - Semanas 2–4: terminal básico (Missing Semester, aula 1) e Git básico (Learn Git Branching PT, Pro Git PT, cap. 1–3).
  - Mês 2: uv para ambientes e projetos.
  - Mês 2–3: ruff (lint e format) e pytest (o CS50P semana 5 já cobre unit tests).
  - Mês 3+: type hints com mypy ou ty/pyright e pre-commit.
  - Fase intermediária: Missing Semester 2026 completo (inclui "Agentic Coding").

### Gaps
- Não verifiquei a cobertura ou completude da tradução pt-br do Pro Git nem a qualidade da tradução comunitária PT do Missing Semester.

---

## (F) Fundamentos de Ciência da Computação para devs Python: algoritmos, estruturas de dados, complexidade, preparação para entrevistas

### Takeaway
Há uma base sólida e gratuita: MIT 6.006 (OCW, 32 vídeos), *Problem Solving with Algorithms and Data Structures using Python* (Runestone, grátis), CS50x, o roadmap do NeetCode, o Tech Interview Handbook e CSES. LeetCode é o padrão de mercado, mas bloqueou a verificação automática.

### Cited Findings
- **MIT 6.006 Introduction to Algorithms (Spring 2020)**: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ VERIFIED. Playlist: https://www.youtube.com/playlist?list=PLUl4u3cNGP63EdVPNLG3ToM6LaEUuStEY (32 vídeos) VERIFIED — [6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)
- **Problem Solving with Algorithms and Data Structures using Python** (Runestone, 3ª ed. online): https://runestone.academy/ns/books/published/pythonds3/index.html VERIFIED — [pythonds3](https://runestone.academy/ns/books/published/pythonds3/index.html)
- **Composing Programs / CS 61A** (abstração, recursão, interpretadores em Python): https://www.composingprograms.com/ e https://cs61a.org/, ambos VERIFIED — [CS61A](https://cs61a.org/)
- **Entrevistas**: Tech Interview Handbook, https://www.techinterviewhandbook.org/ VERIFIED. NeetCode Roadmap/150, https://neetcode.io/roadmap VERIFIED (SPA). Coding Interview University, https://github.com/jwasham/coding-interview-university VERIFIED. System Design Primer, https://github.com/donnemartin/system-design-primer VERIFIED. LeetCode Top Interview 150, https://leetcode.com/studyplan/top-interview-150/, **UNVERIFIED** (403) — [Tech Interview Handbook](https://www.techinterviewhandbook.org/)
- **Complexidade e visualização**: Big-O Cheat Sheet, https://www.bigocheatsheet.com/ VERIFIED. VisuAlgo, https://visualgo.net/en VERIFIED. Algorithms Illuminated (Tim Roughgarden), https://www.algorithmsilluminated.org/ VERIFIED (HTTP 200) — [VisuAlgo](https://visualgo.net/en)
- **Programação competitiva**: CSES Problem Set, https://cses.fi/problemset/ VERIFIED, e Competitive Programmer's Handbook (PDF), https://cses.fi/book/book.pdf VERIFIED (200) — [CSES](https://cses.fi/problemset/)
- **Currículos de CS autodidata**: Teach Yourself CS, https://teachyourselfcs.com/ VERIFIED. OSSU, https://github.com/ossu/computer-science VERIFIED. CS50x 2026 (seção A) — [OSSU](https://github.com/ossu/computer-science)

### Inferences
- **Sequência sugerida para fundamentos de CS:**
  1. CS50x 2026 (com legendas e playlist PT), depois de CS50P ou em paralelo.
  2. pythonds3 (Runestone): estruturas de dados em Python.
  3. VisuAlgo e Big-O Cheat Sheet como apoio.
  4. MIT 6.006.
  5. NeetCode Roadmap/150 com LeetCode e Tech Interview Handbook (3–6 meses antes de entrevistas).
  6. CSES/AoC para "musculatura" algorítmica.
  7. System Design Primer só para vagas pleno/sênior.

### Gaps
- Não verifiquei a contagem atual de problemas do NeetCode (SPA) nem o conteúdo do LeetCode (403).

---

## Quais recursos são vistos como melhor ponto de partida para iniciante absoluto, e quais têm legendas/traduções em português?

### Takeaway
Não consegui extrair o conteúdo do wiki do r/learnpython (o Reddit bloqueou todas as tentativas) nem a lista do ranking da Class Central 2026 (403 no WebFetch; o HTML via curl não trazia a lista). Por isso, o "consenso" abaixo vem apenas do que os próprios sites declaram e fica marcado como inferência. Já o mapa de disponibilidade em português ficou bem verificado.

### Cited Findings
- A Class Central publica "10 Best Python Courses for 2026: For AI and Data", que diz: "From 6,000+ Python courses, here are the 10 best, sorted by who you are." A lista em si é UNVERIFIED: WebFetch deu 403 e o corpo baixado via curl não continha a lista. — [Class Central](https://www.classcentral.com/report/best-python-courses/)
- r/learnpython wiki: https://www.reddit.com/r/learnpython/wiki/index/ e /wiki/faq/ respondem 200 com título genérico "Reddit". old.reddit redireciona para login, e o endpoint .json bloqueou. Conteúdo **UNVERIFIED**. — [r/learnpython wiki](https://www.reddit.com/r/learnpython/wiki/index/)
- Declarações dos próprios cursos sobre o público iniciante:
  - CS50P: "Designed for students with or without prior programming experience" — [CS50P](https://cs50.harvard.edu/python/)
  - Helsinki: "free of charge and open to all", sem matrícula — [FAQ](https://programming-26.mooc.fi/faq/)
  - fast.ai e Karpathy exigem experiência prévia ("some coding experience"; "solid programming (Python)") — [fast.ai](https://course.fast.ai/), [Karpathy](https://karpathy.ai/zero-to-hero.html)
- **Recursos em português verificados:**
  - Tutorial e documentação oficiais do Python, PT-BR (3.15.3): https://docs.python.org/pt-br/3/tutorial/index.html — [docs pt-br](https://docs.python.org/pt-br/3/)
  - CS50x em Português (playlist, 13 vídeos): https://cs50.ly/pt, que leva a https://www.youtube.com/playlist?list=PLXSX209johrU — [CS50x](https://cs50.harvard.edu/x/)
  - Python Fluente, 2ª ed. (grátis): https://pythonfluente.com/2/ — [pythonfluente](https://pythonfluente.com/2/)
  - Pense em Python (Think Python 2e, grátis): https://penseallen.github.io/PensePython2e/ — [Pense em Python](https://penseallen.github.io/PensePython2e/)
  - FastAPI PT: https://fastapi.tiangolo.com/pt/tutorial/ — [FastAPI pt](https://fastapi.tiangolo.com/pt/)
  - Django docs PT-BR (6.1): https://docs.djangoproject.com/pt-br/stable/intro/tutorial01/ — [Django pt-br](https://docs.djangoproject.com/pt-br/stable/intro/tutorial01/)
  - Django Girls PT: https://tutorial.djangogirls.org/pt/ — [Django Girls](https://tutorial.djangogirls.org/pt/)
  - MDN Django PT-BR — [MDN](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Extensions/Server-side/Django)
  - Pro Git PT-BR: https://git-scm.com/book/pt-br/v2 — [Pro Git](https://git-scm.com/book/pt-br/v2)
  - Learn Git Branching pt_BR — [LGB](https://learngitbranching.js.org/?locale=pt_BR)
  - GitHub Docs PT — [GitHub pt](https://docs.github.com/pt/get-started/start-your-journey/hello-world)
  - Hugging Face LLM Course PT — [HF pt](https://huggingface.co/learn/llm-course/pt/chapter1/1)
  - Microsoft Generative AI / AI Agents / MCP / ML for Beginners, todos com pt-BR — [GenAI](https://github.com/microsoft/generative-ai-for-beginners)
  - Khan Academy Estatística PT — [Khan pt](https://pt.khanacademy.org/math/statistics-probability)
  - Missing Semester, tradução comunitária "Portuguese" (não verificada pelos autores) — [Missing Semester](https://missing.csail.mit.edu/)
  - Microsoft Learn PT-BR existe como catálogo, mas o roteiro "beginner-python" foi retirado — [MS Learn pt-br](https://learn.microsoft.com/pt-br/training/paths/beginner-python/)
- **Sem versão PT identificada** (só inglês): Helsinki MOOC 2026 (inLanguage: English), Automate the Boring Stuff 3e (online), Think Python 3e, Kaggle Learn, cosmicpython, Testing Goat, Wes McKinney, PDSH, Karpathy, fast.ai — [Helsinki](https://programming-26.mooc.fi/grading-and-exams/)

### Inferences
- Pela qualidade (exercícios corrigidos automaticamente, certificado grátis, material atualizado) e pelo que os próprios cursos declaram, o melhor ponto de partida internacional e gratuito para iniciante absoluto é o **CS50P** ou o **Helsinki Python MOOC** (2026, ou 2027 quando sair), complementado pelo **tutorial oficial em PT-BR**. Isso é uma inferência: os rankings de terceiros não puderam ser verificados.
- Para vídeos do YouTube em inglês (CS50P, Corey Schafer, Mosh, freeCodeCamp etc.), quem não lê inglês pode usar a tradução automática de legendas do YouTube para português, quando o vídeo tem legendas. Isso **não foi verificado vídeo a vídeo**.
- Para quem quer evitar inglês no início, a combinação mais forte em PT é: tutorial oficial PT-BR, CS50x em Português, Pense em Python e, mais tarde, Python Fluente 2ª ed.

### Gaps
- Conteúdo do wiki/FAQ do r/learnpython: bloqueado.
- Lista e ordem do ranking Class Central 2026 "Best Python Courses": bloqueado/incompleto.
- Rankings do Hacker News: não pesquisados por limite de chamadas.
- Disponibilidade de **legendas em PT** específicas (não automáticas) nos vídeos de CS50P, MIT 6.100L, Corey Schafer, Karpathy e fast.ai: não verificada (exigiria inspecionar as faixas de legenda de cada vídeo).
- Se o Helsinki MOOC terá edição 2027 e em qual URL: não verificado (programming-27 não foi testado).
