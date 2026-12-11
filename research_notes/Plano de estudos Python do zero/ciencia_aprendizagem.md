# Learning science for self-teaching Python from zero to advanced (intensive self-study, mid-Dec 2026 to ~Mar 2027): study techniques, computing-education evidence, AI use, scheduling/wellbeing, metacognition, gamification

Evidence tags used throughout: **[STRONG]** = multiple meta-analyses / robust replications; **[MODERATE]** = several controlled studies or one meta-analysis with caveats; **[WEAK/FOLK]** = theory-plausible, anecdotal, small studies, or practitioner folklore. Effect sizes are Hedges' g / Cohen's d unless noted (rough guide: 0.2 small, 0.5 medium, 0.8 large). Note on verification: headline numbers marked "(verified)" were confirmed in searches this session; others come from the canonical papers via DOI links and are stated conservatively. Links marked "(link not re-verified)" should be checked before publication.

---

## Q1. Core evidence-based study techniques: retrieval practice, spacing (Anki/FSRS), interleaving, elaboration/self-explanation, dual coding, concrete examples, worked→faded→problem progression, generation, desirable difficulties

### Takeaway
The two best-supported techniques in all of learning science are **retrieval practice** (testing yourself) and **spaced/distributed practice**; both are rated "high utility" by Dunlosky et al. (2013) and backed by several meta-analyses with medium effects (g ≈ 0.5–0.7). For a novice programmer, these should be combined with the **worked example → faded example → independent problem** progression and **self-explanation**, which are the main tools for managing cognitive load early on. Interleaving and generation add value once the basics are in place.

### Cited Findings

#### Overall ranking
- Dunlosky et al. (2013) reviewed 10 learning techniques. They rated **practice testing** and **distributed practice** "high utility". **Elaborative interrogation, self-explanation and interleaved practice** were rated "moderate". **Summarization, highlighting/underlining, the keyword mnemonic, imagery for text and rereading** were rated "low utility". [STRONG] — [Dunlosky et al., 2013, Psychological Science in the Public Interest 14(1)](https://doi.org/10.1177/1529100612453266)
- Weinstein, Madan & Sumeracki (2018) is a teacher-facing review of the "six strategies for effective learning" (the Learning Scientists set): spaced practice, retrieval practice, elaboration, interleaving, concrete examples and dual coding. It also covers each strategy's evidence base and the limits of that evidence. — [Weinstein et al., 2018, Cognitive Research: Principles & Implications 3:2](https://doi.org/10.1186/s41235-017-0087-y); posters and materials: [learningscientists.org](https://www.learningscientists.org/downloadable-materials)

#### 1. Retrieval practice / testing effect [STRONG]
- **Meta-analysis:** testing vs restudy gives g = 0.50 overall. Effects are larger for recall-type tests than for recognition, and larger when feedback is given. — [Rowland, 2014, Psychological Bulletin 140(6)](https://doi.org/10.1037/a0037559)
- **Meta-analysis:** practice tests give g ≈ 0.61 overall, with benefits across formats, ages and settings. — [Adesope, Trevisan & Sundararajan, 2017, Review of Educational Research 87(3)](https://doi.org/10.3102/0034654316689306)
- **Classroom meta-analysis:** 222 independent studies with 48,478 students found class quizzing improves attainment at g = 0.50 (verified). — [Yang et al., 2021, Psychological Bulletin, doi 10.1037/bul0000309](https://doi.org/10.1037/bul0000309) (also listed at [HKBU](https://scholars.hkbu.edu.hk/en/publications/testing-quizzing-boosts-classroom-learning-a-systematic-and-meta-/))
- **Applied review:** in real schools and classrooms, retrieval practice benefits were consistent, and a majority of effects were medium or large. — [Agarwal, Nunes & Blunt, 2021, Educational Psychology Review 33](https://doi.org/10.1007/s10648-021-09595-9)
- **Classic experiments:** repeated retrieval, not repeated study, drives long-term retention. — [Karpicke & Roediger, 2008, Science 319](https://doi.org/10.1126/science.1152408). Retrieval practice also beat elaborative concept mapping, even on inference questions. — [Karpicke & Blunt, 2011, Science 331](https://doi.org/10.1126/science.1199327)
- **Pretesting:** trying to answer before instruction improves later learning, even when the pretest answers are wrong. — [Richland, Kornell & Kao, 2009, J. Exp. Psych: Applied 15(3)](https://doi.org/10.1037/a0016496). This is the mechanism behind the "Predict" step in PRIMM (see Q2).

#### 2. Spaced / distributed practice [STRONG]
- **Large meta-analysis** (317 experiments): spacing beats massing (cramming). The optimal gap between sessions grows with how long you need to remember. — [Cepeda et al., 2006, Psychological Bulletin 132(3)](https://doi.org/10.1037/0033-2909.132.3.354)
- **"Temporal ridgeline":** the optimal gap was roughly 20–40% of the retention interval for a 1-week test, falling to about 5–10% for a 1-year test. Gaps that are too long cost much less than gaps that are too short. — [Cepeda et al., 2008, Psychological Science 19(11)](https://doi.org/10.1111/j.1467-9280.2008.02209.x)
- **Spacing out retrieval episodes** specifically: a meta-analysis of 29 studies reported g ≈ 0.74 for spaced over massed retrieval practice (verified via secondary report; heterogeneity I² ≈ 49%). — [Latimier, Peyre & Ramus, 2021, Educational Psychology Review](https://doi.org/10.1007/s10648-020-09572-8)
- **Skills, not only facts:** distributed practice also helps task and skill performance, with a mean d of about 0.46 in a meta-analysis of skill training. — [Donovan & Radosevich, 1999, J. Applied Psychology 84(5)](https://doi.org/10.1037/0021-9010.84.5.795). Policy-level summary: [Kang, 2016, Policy Insights from the Behavioral and Brain Sciences](https://doi.org/10.1177/2372732215624708)

#### 3. Anki / FSRS and what makes a good programming flashcard
- **FSRS "desired retention"** defaults to 0.90 (90% recall target) and is the main dial for workload. Lowering it gives longer intervals and fewer reviews. Workload rises steeply near 100%, and the workload-vs-retention curve has a minimum that differs by user (verified). — [FSRS wiki: The optimal retention](https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-optimal-retention); [Anki manual, deck options/FSRS](https://docs.ankiweb.net/deck-options.html)
- **FSRS vs SM-2:** the open benchmark compares FSRS against Anki's legacy SM-2 and other schedulers on large review datasets. — [open-spaced-repetition/srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark)
- **Matuschak's prompt-writing guidance:** good retrieval prompts are **focused** (one detail), **precise**, **consistent** (same answer each time), **tractable** (you usually get it right) and **effortful** (you must actually retrieve, not recognise). He also recommends many small prompts over one big one, and prompts that ask you to *apply* or *explain*, not only to recall. — [Matuschak, "How to write good prompts"](https://andymatuschak.org/prompts/)
- **Nielsen's practitioner account** of using Anki to learn technical material, including programming and Unix commands: make atomic cards; add cards for things you actually needed; Anki works best on material you already partly understand; avoid "orphan" cards with no context. — [Nielsen, "Augmenting Long-term Memory" (2018)](http://augmentingcognition.com/ltm.html)
- **Wozniak's classic rules:** "do not learn if you do not understand"; minimum information principle; avoid sets and enumerations; use cloze deletion; combine with imagery. — [Wozniak, "20 rules of formulating knowledge"](https://www.supermemo.com/en/blog/twenty-rules-of-formulating-knowledge)
- **Hermans' argument** (from cognitive science applied to programming): unfamiliar syntax and concepts overload working memory while reading code. Flashcards for syntax and concepts free capacity for higher-level reasoning, so "you can just Google it" has a real cognitive cost. — [Hermans, *The Programmer's Brain*, Manning 2021](https://www.manning.com/books/the-programmers-brain)

#### 4. Interleaving [MODERATE, depends on material]
- **Meta-analysis:** overall g = 0.42. Benefits are largest when categories are similar and easily confused (e.g., paintings by different artists). Interleaving also helped mathematics, but did not help, and could hurt, word and vocabulary learning. — [Brunmair & Richter, 2019, Psychological Bulletin 145(11)](https://doi.org/10.1037/bul0000209)
- **Learner perception:** learners judge interleaving as *less* effective because it feels harder (the "misinterpreted-effort" hypothesis). — [Kirk-Johnson, Galla & Fraundorf, 2019, Cognitive Psychology 115](https://doi.org/10.1016/j.cogpsych.2019.101237); [Kornell & Bjork, 2008, Psychological Science 19(6)](https://doi.org/10.1111/j.1467-9280.2008.02127.x)
- **Mechanism (math):** mixed problem sets force learners to choose the *strategy*, not just execute it. — [Rohrer & Taylor, 2007, Instructional Science 35](https://doi.org/10.1007/s11251-007-9015-8)

#### 5. Elaboration and self-explanation [MODERATE–STRONG]
- **Meta-analysis** of self-explanation prompts: g = 0.55. — [Bisra et al., 2018, Educational Psychology Review 30](https://doi.org/10.1007/s10648-018-9434-x)
- **Origin:** students who explained worked examples to themselves ("good" self-explainers) learned more physics than those who did not. — [Chi et al., 1989, Cognitive Science 13(2)](https://doi.org/10.1207/s15516709cog1302_1)
- Dunlosky et al. (2013) rate elaborative interrogation ("why is this true?") and self-explanation as moderate utility. — [Dunlosky et al., 2013](https://doi.org/10.1177/1529100612453266)

#### 6. Dual coding and concrete examples [MODERATE]
- **Dual coding theory:** verbal and visual representations are processed by partly separate systems, and combining them can strengthen memory. — [Clark & Paivio, 1991, Educational Psychology Review 3](https://doi.org/10.1007/BF01320076)
- **Multimedia design principles** (segmenting, pre-training, signaling, avoiding redundancy) reduce cognitive load. — [Mayer & Moreno, 2003, Educational Psychologist 38(1)](https://doi.org/10.1207/S15326985EP3801_6)
- **Concrete examples and dual coding** are among the six Learning Scientists strategies. The evidence comes mainly from lab studies; using several varied examples, with the abstract principle made explicit, supports transfer. — [Weinstein et al., 2018](https://doi.org/10.1186/s41235-017-0087-y)

#### 7. Worked examples → faded examples → problem solving [STRONG for novices]
- **Worked-example effect:** studying worked examples beats unguided problem solving for novices because it reduces extraneous cognitive load. — [Sweller, 1988, Cognitive Science 12](https://doi.org/10.1207/s15516709cog1202_4); [Atkinson, Derry, Renkl & Wortham, 2000, Review of Educational Research 70(2)](https://doi.org/10.3102/00346543070002181)
- **Fading:** gradually removing worked steps (complete example → partially completed → full problem) improves transfer over abrupt switching. — [Renkl & Atkinson, 2003, Educational Psychologist 38(1)](https://doi.org/10.1207/S15326985EP3801_3)
- **Expertise reversal:** guidance that helps novices becomes redundant, and even harmful, as expertise grows, so fading must track competence. — [Kalyuga, Ayres, Chandler & Sweller, 2003, Educational Psychologist 38(1)](https://doi.org/10.1207/S15326985EP3801_4)
- **Minimal guidance:** pure discovery or minimally guided instruction is less effective for novices than explicit guidance. — [Kirschner, Sweller & Clark, 2006, Educational Psychologist 41(2)](https://doi.org/10.1207/s15326985ep4102_1); updated framework: [Sweller, van Merriënboer & Paas, 2019, Educational Psychology Review 31](https://doi.org/10.1007/s10648-019-09465-5)

#### 8. Generation effect [STRONG in lab]
- **Meta-analysis:** information you generate yourself is remembered better than information you only read, d = 0.40. — [Bertsch et al., 2007, Memory & Cognition 35(2)](https://doi.org/10.3758/BF03193441)

#### 9. Desirable difficulties [STRONG as a framework]
- **Framework:** spacing, interleaving, testing and varying conditions slow apparent progress during practice but improve long-term retention and transfer. Performance during practice is a poor index of learning. Difficulties are "desirable" only if the learner can respond to them successfully. — [Bjork & Bjork, 2011, "Making things hard on yourself, but in a good way"](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf)

### Inferences (how to apply each technique to Python, with dosage and pitfalls)

**Retrieval practice**
- **How:**
  - Start every session with a 5–10 min **"brain dump"**: on a blank page or editor, write from memory what you learned yesterday, including the syntax.
  - End every session with **3–5 self-made questions**.
  - Once a week, take a **cumulative quiz** of 15–20 items mixing all weeks.
  - Code-specific retrieval: re-implement yesterday's function from memory, e.g., "write `contar_palavras(texto)` returning a dict of word frequencies without looking", then compare.
  - Use **predict-the-output** questions: `print([x*2 for x in range(3) if x])` → ?
- **Dosage:** about 15–25% of study time. Retrieval must be effortful and must be followed by checking (feedback).
- **Pitfalls:**
  - Recognition-only quizzes (multiple choice) are weaker than recall.
  - Peeking at the answer early turns retrieval into rereading.
  - Retrieval without feedback can cement errors.

**Spacing**
- **How:**
  - Use Anki with FSRS for declarative knowledge: syntax, semantics, error messages, idioms, complexity facts.
  - Use a **"re-solve queue"** for procedural skills: re-solve problems at about +1 day, +3–7 days and +2–3 weeks, from a blank file, without looking at the old solution.
  - Revisit every major topic at least 3 times across the 14 weeks, via projects and cumulative quizzes.
- **Retention target:** the goal is retention through the semester starting ~March 2027, roughly 3–6 months. Following the Cepeda ridgeline, re-exposure gaps of about 1–3 weeks for core topics are reasonable, and the plan should err toward longer gaps rather than shorter.

**Anki/FSRS for programming**
- **Settings:**
  - Enable FSRS with desired retention 0.85–0.90. Use 0.85 if daily reviews exceed ~30 min.
  - Cap new cards at **10–20 per day** to keep daily review time to 15–25 min.
  - Run the optimizer once a few hundred reviews have accumulated.
- **Good cards** (atomic, precise, made *after* understanding, ideally from your own code or bugs):
  - "Last element of list `xs`?" → `xs[-1]`
  - "`d = {}; d['a'] += 1` → result?" → `KeyError`; use `d.get('a', 0) + 1`, `defaultdict(int)` or `Counter`
  - "Output of `[1,2,3][1:]`?" → `[2, 3]`
  - "Why is `def f(x, acc=[])` a bug?" → the default is evaluated once and the mutable list is shared across calls; use `acc=None`
  - "Average-case membership test: list vs set?" → list O(n), set O(1)
  - "`lst = lst.sort()` then `lst[0]` raises?" → `TypeError: 'NoneType' object is not subscriptable`, because `.sort()` returns `None`
  - "Idiomatic safe file read?" → `with open(p, encoding='utf-8') as f:`
  - "`is` vs `==`?"
  - "What does `enumerate(xs, start=1)` yield?"
  - Concept-choice cards: "loop with unknown number of iterations → `for` or `while`?"
- **Bad cards:**
  - "Explain OOP" (too broad)
  - A pasted 30-line program (not atomic)
  - Copied documentation paragraphs
  - Cards for things not yet understood
  - Long enumerations ("list all 12 string methods")
  - Whole algorithms; practice those as coding problems in the re-solve queue instead
- **"Bug cards":** every time a bug costs more than 10 min, write one card about its cause.

**Interleaving**
- **How:** introduce each concept blocked, then from about week 2 onward add **mixed problem sets** where the learner must decide *which* tool to use. Example: five problems that variously need a `dict`, a `set`, a comprehension, a `while` loop, or recursion, with no label on which. Good interleaving pairs for Python are easily confused choices: `list`/`tuple`/`set`/`dict`, `for` vs `while`, `return` vs `print`, mutation vs new object, `append` vs `extend`, class vs function.
- **Dosage:** one mixed set of 3–5 problems in most sessions after week 2, plus a weekly mixed "kata" day.
- **Pitfall:** do not interleave before each category is minimally understood.

**Self-explanation and elaboration**
- **How:**
  - While reading any example, comment each line with *why*: `# usamos set porque só importa pertencer, e a busca é O(1)`.
  - After solving, answer "why does this work? when would it fail?"
  - Use "how is X different from Y?" prompts (e.g., list vs generator).
- **Pitfall:** paraphrasing *what* a line does is weaker than explaining *why*.

**Dual coding and concrete examples**
- **How:**
  - Draw **memory diagrams** (names → arrows → objects) for aliasing and mutation, using Python Tutor (see Q2).
  - Draw flowcharts for control flow.
  - Sketch the call stack for recursion.
  - Pair every abstract idea with 2–3 *varied* concrete examples (e.g., "iteration over any iterable": string, file lines, `dict.items()`), then state the abstraction in your own words.
- **Pitfall:** decorative pictures do not help; the visuals must map to the actual structure.

**Worked → faded → problem**
- **Per new concept (e.g., `while` loops):**
  1. Study 1–2 worked examples with self-explanation.
  2. Do 1–2 faded or completion problems (fill-in-the-blank code, Parsons problems).
  3. Solve 3–5 independent problems of rising difficulty.
- **Fading over the plan:** in weeks 1–4 roughly 50% of time goes to examples. By weeks 9+ it is mostly problem solving and projects, with worked examples reserved for genuinely new territory (OOP patterns, async, testing frameworks).
- **Pitfall:** staying in "example mode" too long (expertise reversal). This is the cognitive-science core of "tutorial hell".

**Generation**
- **How:**
  - Always *type* code yourself; never copy-paste from tutorials.
  - Attempt the exercise *before* watching the solution.
  - Write the function signature and docstring before looking anything up.

**Desirable difficulties**
- **Calibration:** expect sessions to *feel* worse while producing more learning. Target roughly 70–85% success on practice items. Too-hard items with no route to success are undesirable difficulties: provide a hint ladder (see Q2 on productive failure).

### Gaps
- **Programming-specific transfer:** I found no meta-analysis isolating retrieval practice, spacing or interleaving *within programming courses*. Applying them to coding is an inference from general and math/STEM evidence.
- **Card design:** there is no peer-reviewed comparison of "good vs bad programming flashcards"; the card-design rules come from practitioners (Matuschak, Nielsen, Wozniak, Hermans).
- **Spacing schedule:** the optimal schedule for *procedural* re-solving of coding problems is unstudied; the +1d / +1w / +3w schedule is a heuristic.
- **Exact effect sizes:** Adesope 2017 and Bertsch 2007 figures are from the canonical papers but were not re-fetched this session.

---

## Q2. Computing-education-specific evidence: PRIMM, Use-Modify-Create, Parsons problems, tracing/reading before writing, notional machines/Python Tutor, subgoal labels, live coding, pair programming, rubber-duck debugging, project-based learning, deliberate practice, tutorial hell, productive failure

### Takeaway
Computing-education research converges on a **"read → trace → modify → write"** progression. Novices often cannot trace code they are "expected" to write, and tracing and reading skill predicts writing skill. **PRIMM**, **Parsons problems**, **subgoal-labelled worked examples** and **program-visualization tools used actively** are the best-supported structures for the first weeks. **Project-based learning**, **pair programming** and **productive failure** add motivation, transfer and conceptual depth once fundamentals exist. "Tutorial hell" is a folk term, but its mechanisms (fluency illusion, no generation, guidance that never fades) are well documented.

### Cited Findings

#### PRIMM (Predict–Run–Investigate–Modify–Make)
- **Study:** evaluated in 13 schools with 493 students aged 11–14 against a control group, over 8–12 weeks of PRIMM lessons. It was reported as beneficial to learners' progress, and teachers said it supported their practice (verified). It is grounded in Vygotskian sociocultural theory, with emphasis on talk and language. [MODERATE: school-age learners, quasi-experimental] — [Sentance, Waite & Kallia, 2019, Computer Science Education 29(2–3)](https://doi.org/10.1080/08993408.2019.1608781); preprint: [CORE](https://core.ac.uk/download/201007016.pdf)
- **Practitioner summary** of the five stages: predict what code will do (no running), run it to check, investigate with tracing, annotation and questions, modify, then make something new. — [Raspberry Pi Foundation / NCCE Pedagogy Quick Read: PRIMM](https://static.raspberrypi.org/files/curriculum/quickreads/11-Pedagogy_Summary_PRIMM_V4_2023.pdf)

#### Use–Modify–Create (UMC)
- **Framework:** learners first *use* an existing artifact, then *modify* it, then *create* their own, which builds ownership while reducing initial load. [WEAK–MODERATE: mostly design framework and youth studies] — [Lee et al., 2011, "Computational thinking for youth in practice," ACM Inroads 2(1)](https://doi.org/10.1145/1929887.1929902)

#### Code reading and tracing before writing
- **Multinational study:** many novices at the end of CS1 could not reliably trace or predict the output of short code. This argues that weak reading and tracing, not only weak problem solving, underlies failure to write code. [STRONG as a descriptive finding] — [Lister et al., 2004, ITiCSE Working Group, SIGCSE Bulletin 36(4)](https://doi.org/10.1145/1041624.1041673)
- **Hierarchy:** tracing and code-explaining ("reading") skills are statistically associated with code-writing performance, suggesting a reading-before-writing ordering. — [Lopez, Whalley, Robbins & Lister, 2008, ICER](https://doi.org/10.1145/1404520.1404531)
- **Theory of instruction** separating four skills, taught in order: reading semantics (tracing), writing semantics, reading templates (recognising patterns), writing templates. — [Xie et al., 2019, Computer Science Education 29(2–3)](https://doi.org/10.1080/08993408.2019.1565235)
- **Hermans** recommends deliberate code-reading practice: summarise code, identify "beacons" and roles of variables, and use flashcards to reduce load when reading unfamiliar code. — [Hermans, *The Programmer's Brain*, 2021](https://www.manning.com/books/the-programmers-brain)

#### Parsons problems
- **Definition:** you rearrange given code fragments, sometimes including distractors, into a correct program. — [Wikipedia: Parsons problems](https://Www.Wikipedia.org/wiki/Parsons_problems)
- **Versus writing or fixing code:** solving Parsons problems took significantly less time than writing or fixing equivalent code, with similar learning gains. [MODERATE] — [Ericson, Margulieux & Rick, 2017, Koli Calling](https://doi.org/10.1145/3141880.3141895)
- **As assessment:** low-cognitive-load Parsons tasks can be *more sensitive* to learning gains than code-writing tasks. Some learners with prior experience react badly to them, and **faded Parsons** or **pseudocode Parsons** variants may suit them better (verified from search snippets of SIGCSE/ICER papers). — [Search results incl. NSF PAR repository papers](https://par.nsf.gov/servlets/purl/10171478); faded Parsons: [Weinman, Fox & Hearst, 2021, CHI](https://doi.org/10.1145/3411764.3445228) (link not re-verified)

#### Subgoal labels
- **What they are:** short labels on worked examples that name the *purpose* of a group of steps (e.g., "initialise accumulator", "define loop condition", "update loop variable").
- **Original evidence:** subgoal labels improved novices' performance and transfer when learning to build mobile apps. [MODERATE, replicated across several studies] — [Margulieux, Guzdial & Catrambone, 2012, ICER](https://doi.org/10.1145/2361276.2361291); [Morrison, Margulieux & Guzdial, 2015, ICER](https://doi.org/10.1145/2787622.2787733)
- **With Parsons problems:** learners given subgoal labels for loops did significantly better on Parsons problems than those without, and earlier findings suggested that *self-generated* labels can do best (verified). — [Morrison et al., "Subgoals help students solve Parsons problems" (SIGCSE 2016) via CORE](https://core.ac.uk/works/77773088)

#### Notional machines, program visualization, Python Tutor
- **Notional machine:** an idealised model of how the computer executes a program (names, values, frames, heap objects). Novice misconceptions largely come from a wrong notional machine, and visualization tools can help build the right one. — [Sorva, 2013, ACM TOCE 13(2)](https://doi.org/10.1145/2490822)
- **Python Tutor** (pythontutor.com) visualises step-by-step execution, frames and objects. Millions of learners have used it. — [Guo, 2013, SIGCSE](https://doi.org/10.1145/2445196.2445368)
- **Engagement matters:** a meta-study of algorithm visualization found that *how learners engage* (predicting, constructing, answering questions) matters more than the visualization itself; passive viewing yields little. [MODERATE] — [Hundhausen, Douglas & Stasko, 2002, J. Visual Languages & Computing 13(3)](https://doi.org/10.1006/jvlc.2002.0237)

#### Live coding
- **Study:** students taught by live coding performed as well or better on programming projects than those taught with static code, with no significant exam difference. Live coding is valued for showing *process* (errors, debugging, incremental testing). [WEAK–MODERATE] — [Rubin, 2013, SIGCSE](https://doi.org/10.1145/2445196.2445388)

#### Pair programming
- **Meta-analysis:** 18 manuscripts and 49 effect sizes. Results were positive for pair programming on **assignments, exams and retention/persistence**, but not on affective measures (verified; pooled g not retrieved). [MODERATE] — [Umapathy & Ritzhaupt, 2017, ACM TOCE 17(4)](https://doi.org/10.1145/2996201); [UNF repository](https://digitalcommons.unf.edu/unf_faculty_publications/1812)
- **CS1 field study:** pairing improved course completion, confidence and program quality. — [McDowell et al., 2006, Communications of the ACM 49(8)](https://doi.org/10.1145/1145287.1145293)
- **Professional/industry meta-analysis:** a small positive effect on quality, a medium positive effect on duration, and a medium *negative* effect on effort, i.e., more total person-hours (verified via search summary). — [Hannay et al., 2009, Information and Software Technology](https://www.bohrium.com/paper-details/the-effectiveness-of-pair-programming-a-meta-analysis/811870095612575746-2498)

#### Rubber-duck debugging
- **Origin:** popularised by *The Pragmatic Programmer* (Hunt & Thomas, 1999). No controlled studies of "rubber ducking" itself were found. Its plausible mechanism is **self-explanation** (g = 0.55 in learning contexts). [WEAK/FOLK by name; mechanism MODERATE] — [Bisra et al., 2018](https://doi.org/10.1007/s10648-018-9434-x)

#### Project-based learning (PBL)
- **Meta-analysis:** PBL vs traditional instruction gives a medium-to-large positive effect on academic achievement (d ≈ 0.71), with moderators by subject and setting. [MODERATE: heterogeneous studies] — [Chen & Yang, 2019, Educational Research Review 26](https://doi.org/10.1016/j.edurev.2018.11.001)
- **Caveat:** for novices, unguided projects conflict with cognitive-load evidence (minimal guidance is less effective). — [Kirschner, Sweller & Clark, 2006](https://doi.org/10.1207/s15326985ep4102_1)

#### Deliberate practice
- **Definition:** effortful practice targeting specific weaknesses, with immediate feedback and repetition. The original paper argued it is effortful and sustainable only for limited hours per day. — [Ericsson, Krampe & Tesch-Römer, 1993, Psychological Review 100(3)](https://doi.org/10.1037/0033-295X.100.3.363)
- **How much it explains:** deliberate practice explained 26% of performance variance in games, 21% in music, 18% in sports, **4% in education** and under 1% in professions. Practice is necessary but far from the whole story, and the "10,000 hours" claim is an oversimplification. — [Macnamara, Hambrick & Oswald, 2014, Psychological Science 25(8)](https://doi.org/10.1177/0956797614535810)

#### Productive failure and struggle
- **Meta-analysis:** problem solving *before* instruction (productive failure) vs instruction first gave g ≈ 0.36 on **conceptual knowledge**, larger (≈0.58) when PF was implemented with high fidelity. There was no advantage for procedural knowledge. [MODERATE] — [Sinha & Kapur, 2021, Review of Educational Research 91(5)](https://doi.org/10.3102/00346543211019105)
- **Conditions:** PF works when the problem is accessible with prior knowledge, admits multiple solution attempts, and is *followed by* instruction that compares and consolidates the attempts. — [Kapur, 2016, Educational Psychologist 51(2)](https://doi.org/10.1080/00461520.2016.1155457)

#### Tutorial hell (folk term)
- **Status:** no peer-reviewed literature uses the term. Its mechanisms are documented elsewhere:
  - **Fluency illusion:** a fluent, polished instructor raised students' *predicted* learning without raising actual learning. — [Carpenter, Wilford, Kornell & Mullaney, 2013, Psychonomic Bulletin & Review 20(6)](https://doi.org/10.3758/s13423-013-0442-z)
  - **Missing generation:** reading is weaker than generating. — [Bertsch et al., 2007](https://doi.org/10.3758/BF03193441)
  - **Guidance that never fades:** expertise reversal. — [Kalyuga et al., 2003](https://doi.org/10.1207/S15326985EP3801_4)

### Inferences (concrete routines)

**Standard lesson template (weeks 1–6)** for each new concept, about 60–90 min:
1. **Predict (5 min):** read a 5–15-line snippet and write the expected output on paper (a pretest).
2. **Run (2 min):** check the prediction.
3. **Investigate (10–15 min):** step through in Python Tutor. Annotate every line with *why* comments. Answer 3 questions ("what if `n=0`?", "which variable is the accumulator?").
4. **Modify (15 min):** make 2–3 changes of rising difficulty, e.g., change sum to average, add input validation.
5. **Make (20–30 min):** write a new small program using the concept from a blank file.
6. **Retrieval (5 min):** write 2–3 flashcards and a 3-line TIL entry.

**Reading/tracing first in weeks 1–3:** about 30–40% of practice time on tracing tables. Write a table of variable values per iteration for loops, then for nested loops, then recursion. Practise "explain in plain words" (Portuguese is fine) what a function does. In later weeks, read real code weekly: Python standard library modules, small open-source projects.

**Parsons problems** suit days 1–20 as warm-ups. js-parsons-based sites and the Runestone Academy textbooks offer them. A fallback is to shuffle the lines of a solved program and re-order them.

**Subgoal labels in your own notes:** for each pattern, write a reusable template with labels, e.g., *Accumulator pattern: (1) initialise result; (2) iterate over data; (3) test condition; (4) update result; (5) return result.* Generating your own labels may be even better (Morrison et al.).

**Python Tutor usage rule:** always *predict first*, then step through. Never just watch. Use it heavily for aliasing (`a = b = []`), mutation in functions, scope and recursion.

**Live coding for a self-learner:**
- Prefer videos or streams where the instructor makes and fixes errors over polished "type-along" videos.
- Record yourself solving a problem aloud once a week. This combines live coding with self-explanation.

**Pair programming with a friend** (UnB classmates, Discord study group):
- 1–2 sessions per week of 60–90 min, switching driver/navigator every 15–20 min, on project work or problem sets.
- It boosts persistence and quality but costs more person-hours, so use it for projects and hard problems, not routine drills.

**Rubber duck as a structured self-explanation debugging protocol:**
1. State expected vs actual behaviour.
2. Explain the code line by line aloud or in writing.
3. Form a hypothesis.
4. Test it with `print` or the debugger.
5. Only then search or ask AI (see Q3).

**Productive struggle rule (heuristic, not empirically calibrated):**
- **Struggle window:** on a new problem, struggle 15–25 min alone (beginners) or 30–45 min (later), while logging attempts.
- **Hint ladder:** (a) reread the spec and write examples / test cases; (b) trace by hand or in Python Tutor; (c) look at docs; (d) ask AI for a *hint* not code; (e) read a solution, then close it and re-implement from memory the next day (generation plus spacing).
- **Consolidation:** after any productive-failure episode, compare your attempts with the canonical solution in writing (Kapur's consolidation step).

**Escaping tutorial hell (operational rules):**
- **Ratio:** at most 1 hour of tutorial or video per 2 hours of independent coding after week 2.
- **"Close the tab and rebuild":** after a tutorial, rebuild the project from scratch without it the next day, then extend it with 2 features the tutorial didn't cover.
- **Projects from specs, not tutorials:** from about week 5, projects start from a written spec (input/output examples), not a video.
- **Mastery checkpoints:** demonstrate ability with no-reference exercises before moving on.

**Deliberate practice:**
- Keep an "error log" of weaknesses, e.g., off-by-one errors, dict comprehension syntax, recursion base cases.
- Each week, schedule 2–3 targeted drills on the top weakness, with automatic feedback from tests (`assert`, `pytest`), judges (Beecrowd, a Brazilian judge, formerly URI), Exercism, or similar.

### Gaps
- **PRIMM with adults:** the evidence comes from 11–14-year-olds in school, and no RCT with adult self-learners was found.
- **UMC:** outcome evidence is mostly qualitative or youth-focused, and no meta-analysis was found.
- **Pooled pair programming effect:** Umapathy & Ritzhaupt's pooled g values were not retrieved, only the direction of effects.
- **Live coding:** no meta-analysis found. A 2021 literature review (Selvaraj et al., SIGCSE) reportedly concluded the evidence on learning outcomes is limited, but it was not verified this session.
- **Struggle timing:** no study gives an optimal "minutes stuck before help" for programming; the 15–25 min rule is a heuristic.
- **Tutorial hell:** the term has no academic definition or prevalence data.

---

## Q3. Learning to program with AI assistants (ChatGPT, Claude, Copilot): 2023–2026 evidence and concrete rules

### Takeaway
The 2023–2026 evidence is consistent: **AI assistance raises immediate task performance but often does not raise, and can lower, durable learning**, especially when used to *get answers or code* rather than *explanations*. Low-prior-knowledge learners are hurt most. Learners also **overestimate** how much they learned with AI. The outcome depends on *how* AI is used. "Explain, quiz me, give hints, review my attempt" is neutral-to-helpful; "write it for me" harms skill formation, most of all debugging.

### Cited Findings

#### Python learning with AI generation
- **Kazemitabaar et al. (CHI 2023):** 69 learners aged 10–17 with no text-programming experience learned Python with or without OpenAI Codex. The Codex group did better on code-authoring tasks during training. Its advantage on the **one-week retention test was not statistically significant**, and learners with more prior competency benefited more (verified). The authors observed over-reliance behaviours such as copying output unmodified. — [arXiv 2302.07427](https://arxiv.org/abs/2302.07427); [PDF (UMD)](https://terpconnect.umd.edu/~weintrop/papers/Kazemitabaar_et_al_CHI_2023.pdf)

#### RCT with junior developers (2026)
- **Anthropic RCT, January 2026:** 52 mostly junior software engineers learned the unfamiliar async Python library **Trio**.
  - **Comprehension:** the AI-assisted group scored ~50% on the comprehension quiz vs ~67% for hand-coders (Cohen's d = 0.738, p = 0.01), about "two letter grades".
  - **Speed:** speed gains were not statistically significant.
  - **Largest gap:** debugging questions.
  - **Usage patterns:** "generation-then-comprehension" scored ~86%, and asking conceptual questions also scored high, whereas full "AI delegation" scored ~39% (verified).
  - **Limitation:** comprehension was measured immediately after the task, not long-term. — [Anthropic research page](https://www.anthropic.com/research/AI-assistance-coding-skills); [arXiv 2601.20245, "How AI Impacts Skill Formation"](https://arxiv.org/abs/2601.20245); press coverage: [InfoQ, Feb 2026](https://www.infoq.com/news/2026/02/ai-coding-skill-formation)

#### High-school math field experiment (~1,000 students, Turkey)
- **Bastani et al. (PNAS, 2025):**
  - **Practice:** during practice, unrestricted "GPT Base" raised scores 48% and a guard-railed "GPT Tutor" (hints, no direct answers) raised them 127%.
  - **Exam without AI:** the GPT Base group scored **17% worse than the control** group that never had AI, and the GPT Tutor group scored about the same as control.
  - **Why:** chat logs showed most GPT Base users simply asked for answers.
  - **Overconfidence:** students overestimated their learning (verified). [STRONG design: large field RCT; domain is math, not programming] — [Bastani et al., 2025, PNAS 122(26), e2422633122](https://doi.org/10.1073/pnas.2422633122); [Wharton summary](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education/)

#### Coding course lab experiments: substitute vs complement
- **Lehmann, Cornelius & Sting ("AI Meets the Classroom"):** in pre-registered lab experiments on learning to code:
  - **Substituting** learning activities with an LLM (e.g., generating exercise solutions) let students cover more topics but with **shallower understanding**.
  - **Complementing** (asking for explanations, tutor-style use) **improved understanding**.
  - **Prior knowledge:** LLMs helped students with more prior knowledge and **harmed those with less** (verified).
  - **Version note:** v1 and v2 of the preprint differ in the headline (v2 reports no net average effect), so cite the version used. — [arXiv 2409.09047](https://arxiv.org/abs/2409.09047)

#### "Metacognitive laziness"
- **Fan et al. (BJET 2025):** in a writing-task RCT, a ChatGPT group improved essay scores more, but **knowledge gain and transfer were not different** from other support conditions. The authors warn of "metacognitive laziness": offloading planning and monitoring to the AI (verified). — [Fan et al., arXiv 2412.09315 / BJET 56(2)](https://arxiv.org/abs/2412.09315)

#### Widening gap between strong and weak students
- **Prather et al. (ICER 2024):** stronger students used GenAI to accelerate, while weaker students accepted AI output without understanding and developed an illusion of competence. — reported via [review in ep-journals (2025)](https://www.ep-journals.org/articles/generative-ai-in-programming-education-a-review-of-learning-support-774a8ca0/pdf); original: [Prather et al., 2024, "The Widening Gap," ICER](https://doi.org/10.1145/3632620.3671116) (link not re-verified)
- **2025 review of GenAI in programming education:** the evidence on learning gains is **mixed**. Xue et al. (2024) found limited evidence that ChatGPT improved intro-programming performance. Christian & Maalej (2025) associated frequent LLM use with reduced problem-solving engagement and overreliance. AI tutors improved exercise scores and reduced frustration *without* higher learning gains (secondary report). — [ep-journals review](https://www.ep-journals.org/articles/generative-ai-in-programming-education-a-review-of-learning-support-774a8ca0/pdf)

#### Cognitive offloading and critical thinking (correlational)
- **Gerlich (2025):** a survey of 666 participants found higher AI-tool use associated with lower critical-thinking scores, mediated by cognitive offloading. [WEAK: correlational] — [Gerlich, 2025, Societies 15(1)](https://doi.org/10.3390/soc15010006)
- **Kosmyna et al. (MIT Media Lab, "Your Brain on ChatGPT", 2025):** an EEG study (n ≈ 54) of essay writing reported lower neural engagement and poorer recall of one's own text in the LLM group ("cognitive debt"). [WEAK: preprint, small n, essay writing] — [arXiv 2506.08872](https://arxiv.org/abs/2506.08872) (link not re-verified)

#### Design pattern: AI tutor with guardrails
- **CS50 at Harvard** deployed an AI "duck" constrained to give conceptual guidance rather than solutions. — [Liu et al., 2024, "Teaching CS50 with AI," SIGCSE](https://doi.org/10.1145/3626252.3630938) (link not re-verified)
- **Bastani's GPT Tutor**, which preserved exam performance, used the same principle. — [Bastani et al., 2025](https://doi.org/10.1073/pnas.2422633122)

### Inferences (concrete AI rules for this plan)

**Phase A (weeks 1–4, fundamentals): AI as tutor only.**
- **No code-generating autocomplete:** disable Copilot / IDE AI completion.
- **Tutor system prompt:** keep one saved in Portuguese for the chosen assistant, e.g.: *"Você é meu tutor de Python. Nunca escreva a solução completa. Faça perguntas socráticas, dê no máximo uma dica por vez, e me peça para prever a saída antes de explicar. Se eu pedir código, mostre apenas um exemplo análogo, não a solução do meu exercício."*
- **Allowed uses:**
  - Explain an error message *after* you have formed a hypothesis.
  - Explain a concept in another way.
  - Generate *extra practice problems* and predict-the-output quizzes.
  - Quiz you on yesterday's material.
  - Check your self-explanation.

**Phase B (weeks 5–9, intermediate): AI as reviewer.**
- **Attempt-first rule:** finish your own working attempt first, then ask for code review ("what's unidiomatic? what edge cases fail?").
- **Re-type fixes:** never paste AI code; re-type any suggested change and be able to explain every line.

**Phase C (weeks 10+, projects): AI as pair programmer, with "generation-then-comprehension" (the high-scoring Anthropic pattern).**
- AI may draft boilerplate (argparse setup, test scaffolding).
- You must annotate every AI-written line with a why-comment and write the tests yourself.
- Keep core logic and debugging human-first.

**Always:**
- **Struggle window first:** 15–25 min before asking AI (see Q2).
- **AI-free day:** one fully AI-free coding day per week, including a timed exercise as a "transfer exam", because AI-assisted practice inflates perceived competence (Bastani; Fan).
- **Track AI use:** log each AI use in the journal ("pedi dica / pedi explicação / pedi código"). If more than ~20% are "pedi código", go back to the Phase A rules for a week.
- **Debugging is human-first:** the largest skill gap was on debugging.
- **Re-solve without AI:** any problem solved with AI help goes into the re-solve queue to be solved again without AI 2–7 days later (spacing plus retrieval).

**Rationale:** the student starts from zero, the low-prior-knowledge group where harms are largest (Lehmann; Prather; Kazemitabaar). AI permissions should therefore expand only as measured independent competence grows: a "faded AI" schedule mirroring worked-example fading.

### Gaps
- **Long-term outcomes:** no long-term (≥3-month) RCT of novice *adult self-learners* learning Python with vs without AI was found. Most studies measure immediate or 1-week outcomes, or use other domains (math, writing).
- **Recent preprints:** 2026 preprints exist, e.g., "Knowledge Markers" ([arXiv 2604.06331](https://arxiv.org/pdf/2604.06331)) and a 2026 study on critical engagement with AI code completion ([arXiv 2606.30549](https://arxiv.org/pdf/2606.30549)), but were not read; their findings are not reported here.
- **Thresholds:** the "20% code requests" limit and the 15–25 min wait are heuristics, not empirically derived.
- **Versions and links:** Lehmann et al. headline results differ between preprint versions, and the Prather 2024 and Kosmyna 2025 links were not re-verified.

---

## Q4. Cognitive load, daily dose and session design, breaks/Pomodoro, time of day, sleep and naps, exercise, burnout, habits, motivation (SDT), learning with others and teaching others

### Takeaway
Working memory holds only about **4 chunks**, so novices must learn a few new elements at a time and automate them through practice. Realistically, **~4–5 hours/day of genuinely effortful study** is a sustainable ceiling, split into blocks. **Structured breaks help mood and efficiency, but the exact 25/5 Pomodoro is not special.** **Sleep is non-negotiable for consolidation.** Exercise helps memory modestly. Habits take **~2 months (median 66 days)**, not 21 days. **Implementation intentions** (d ≈ 0.65) and **progress monitoring** (d ≈ 0.40) are the best-supported adherence tools. **Autonomy, competence and relatedness** (SDT) should drive motivation design, and **learning with peers and teaching** add measurable benefits.

### Cited Findings

#### Cognitive load and chunking
- **Capacity:** working memory capacity is about **3–5 chunks** (≈4) when rehearsal is prevented, much less than "7±2". — [Cowan, 2001, Behavioral and Brain Sciences 24(1)](https://doi.org/10.1017/S0140525X01003922)
- **Cognitive load theory:** novices are overloaded by high element interactivity, which worked examples, completion problems and segmentation reduce. Load-reduction strategies become redundant with expertise. — [Sweller, van Merriënboer & Paas, 2019, Educational Psychology Review 31](https://doi.org/10.1007/s10648-019-09465-5); [Kalyuga et al., 2003](https://doi.org/10.1207/S15326985EP3801_4)
- **Load reduction techniques:** segmenting into learner-paced chunks, pre-training on key terms, and signaling. — [Mayer & Moreno, 2003](https://doi.org/10.1207/S15326985EP3801_6)

#### Daily volume and session length
- **Ericsson's limit:** deliberate practice is effortful and was described as sustainable only for a limited number of hours per day (about 4 among elite performers), with rest and sleep important for recovery. — [Ericsson, Krampe & Tesch-Römer, 1993](https://doi.org/10.1037/0033-295X.100.3.363)
- **"10-minute attention span":** the claim that attention lasts only 10–15 min is poorly supported by evidence. — [Bradbury, 2016, Advances in Physiology Education 40(4)](https://doi.org/10.1152/advan.00109.2016)

#### Pomodoro and breaks
- **Biwer et al. (2023):** 87 students in real self-study sessions compared self-regulated breaks (n = 35), Pomodoro-style **24 min work / 6 min break** (n = 25) and **12/3** (n = 27). Pre-set systematic breaks gave **mood benefits and efficiency benefits** (similar task completion in less time). Self-regulators took longer sessions *and* longer breaks (verified). [WEAK–MODERATE: small sample] — [Biwer et al., 2023, British Journal of Educational Psychology](https://pubmed.ncbi.nlm.nih.gov/36859717/)
- **Smits, Wenzel & de Bruin (2025):** a follow-up comparing self-regulated, Pomodoro and **Flowtime** (work until focus drops, then a proportional break). Flowtime gave a **slower increase in fatigue**, with **no differences** in motivation, productivity, task completion or flow (verified). — [Smits et al., 2025, Behavioral Sciences 15(7):861](https://www.mdpi.com/2076-328X/15/7/861)

#### Sleep
- **Encoding:** sleep deprivation impairs hippocampal encoding of new memories the following day. — [Yoo et al., 2007, Nature Neuroscience 10](https://doi.org/10.1038/nn1851)
- **Learning before sleep:** sleep soon after learning aids recall; learning in the evening followed by sleep outperformed learning in the morning followed by a day awake. — [Gais, Lucas & Born, 2006, Learning & Memory 13(3)](https://doi.org/10.1101/lm.132106)
- **Sleep between sessions:** sleeping between two learning sessions (evening study, morning relearning) **reduced the practice needed to relearn and improved long-term retention** relative to same-day sessions. — [Mazza et al., 2016, Psychological Science 27(10)](https://doi.org/10.1177/0956797616659930)
- **Naps:** a daytime nap during an intensive study day preserved long-term retention better than spending that hour cramming or taking a wakeful break. — [Cousins et al., 2019, SLEEP 42(1)](https://doi.org/10.1093/sleep/zsy207)
- **Recommended amount:** 7–9 hours of sleep for young adults (18–25). — [Hirshkowitz et al., 2015, Sleep Health 1(1)](https://doi.org/10.1016/j.sleh.2014.12.010)

#### Physical exercise
- **Meta-analysis:** acute and chronic cardiovascular exercise has positive effects on memory, with acute exercise showing benefits for long-term memory. — [Roig et al., 2013, Neuroscience & Biobehavioral Reviews 37(8)](https://doi.org/10.1016/j.neubiorev.2013.06.012)
- **Timing:** ~35 min of interval exercise **4 hours after** learning improved associative memory retention at 48 h; exercise immediately after learning did not. — [van Dongen et al., 2016, Current Biology 26(13)](https://doi.org/10.1016/j.cub.2016.04.071)
- **Long-term:** one year of aerobic training increased hippocampal volume about 2% in older adults (a population caveat). — [Erickson et al., 2011, PNAS 108(7)](https://doi.org/10.1073/pnas.1015950108)

#### Burnout and recovery
- **Recovery experiences:** psychological detachment, relaxation, mastery experiences (hobbies) and control during off-time predict recovery and well-being. — [Sonnentag & Fritz, 2007, J. Occupational Health Psychology 12(3)](https://doi.org/10.1037/1076-8998.12.3.204)

#### Habits
- **Formation time:** median **66 days** to reach automaticity (range 18–254). Missing a single opportunity **did not materially affect** habit formation. — [Lally et al., 2010, European Journal of Social Psychology 40(6)](https://doi.org/10.1002/ejsp.674)
- **Implementation intentions:** "If situation X, then I will do Y" plans have a medium-to-large effect on goal attainment (d = 0.65, 94 tests). — [Gollwitzer & Sheeran, 2006, Advances in Experimental Social Psychology 38](https://doi.org/10.1016/S0065-2601(06)38002-1)
- **Context cues:** habits are cued by stable context (time, place, preceding action). This is the basis of "habit stacking", which is a popular label rather than a tested intervention name. — [Wood & Neal, 2007, Psychological Review 114(4)](https://doi.org/10.1037/0033-295X.114.4.843)
- **Progress monitoring** promotes goal attainment (d = 0.40), with stronger effects when progress is **physically recorded** or **reported publicly**. — [Harkin et al., 2016, Psychological Bulletin 142(2)](https://doi.org/10.1037/bul0000025)
- **Goals:** specific, challenging goals outperform "do your best". — [Locke & Latham, 2002, American Psychologist 57(9)](https://doi.org/10.1037/0003-066X.57.9.705)
- **Deadlines:** self-imposed deadlines improve performance over none, but evenly spaced *external* deadlines work better than self-chosen ones. — [Ariely & Wertenbroch, 2002, Psychological Science 13(3)](https://doi.org/10.1111/1467-9280.00441)

#### Motivation (Self-Determination Theory)
- **SDT:** intrinsic motivation and well-being depend on satisfying **autonomy, competence and relatedness**. — [Ryan & Deci, 2000, American Psychologist 55(1)](https://doi.org/10.1037/0003-066X.55.1.68)
- **Rewards:** expected tangible rewards contingent on doing a task undermine free-choice intrinsic motivation, while positive informational feedback enhances it. — [Deci, Koestner & Ryan, 1999, Psychological Bulletin 125(6)](https://doi.org/10.1037/0033-2909.125.6.627)

#### Learning with others and teaching others
- **Small-group learning meta-analysis** (college STEM): positive effects on achievement (d ≈ 0.51), persistence (≈0.46) and attitudes (≈0.55). — [Springer, Stanne & Donovan, 1999, Review of Educational Research 69(1)](https://doi.org/10.3102/00346543069001021)
- **Learning by teaching:** explaining material to others (e.g., recording a lesson) after studying improved delayed learning beyond merely expecting to teach. — [Fiorella & Mayer, 2013, Contemporary Educational Psychology 38(4)](https://doi.org/10.1016/j.cedpsych.2013.06.001)
- **Protégé effect:** students worked harder to learn for a teachable agent than for themselves. — [Chase, Chin, Oppezzo & Schwartz, 2009, J. Science Education and Technology 18](https://doi.org/10.1007/s10956-009-9180-4)
- **"Feynman technique":** explain simply, find gaps, return to the source, simplify. This is a folk label. Its components (retrieval, self-explanation, teaching) are each evidence-based, but no study tests the named technique. [WEAK/FOLK as named]

### Inferences (scheduling templates for Dec 2026 – Mar 2027)

**New material per day:**
- **Weeks 1–4:** 1–2 genuinely new concepts per day (e.g., "for loops over lists" plus "range"), with most time on practice and tracing.
- **Weeks 5+:** chunks consolidate and capacity effectively grows, so 2–3 concepts per day or one larger topic (e.g., classes) spread over 2–3 days.
- **Rule:** never start a new concept if yesterday's retrieval check scored below ~70%; consolidate instead.

**Daily load:** 4–5 h of focused work, about 6 days per week. Up to ~6 h on strong days is possible, but anything beyond ~5 h of *effortful* work should be "light" work: reading docs, watching talks, tidying notes. **A day plan example:**

| Block | Time | Content |
|---|---|---|
| Warm-up | 15–20 min | Anki reviews + brain dump of yesterday |
| Block 1 | 75–90 min | New concept (PRIMM / worked → faded → problems) |
| Break | 15–20 min | Walk, water, no screens |
| Block 2 | 75–90 min | Practice: mixed problems + re-solve queue |
| Lunch/rest | 60–90 min | Optional 10–30 min nap |
| Block 3 | 60–90 min | Project work (with AI rules by phase) |
| Close | 10–15 min | Exit quiz, TIL journal, write 3–8 Anki cards, plan tomorrow |
| Later | 30+ min | Exercise (aerobic); evening light review allowed |

**Breaks:**
- Use 50/10 or 45–90 min blocks with planned breaks, or Flowtime (stop when focus drops; break ≈ 1/5 of work time).
- Short Pomodoros (25/5) are fine for low-motivation days or starting friction, but are not required.
- Pick one scheme and keep it consistent; the evidence shows *pre-planned* breaks help mood and efficiency, not that 25 min is magic.

**Time of day:** schedule the hardest cognitive work (new concepts, debugging) at the learner's personal peak hours, and review and Anki at low-energy times. Brasília summer afternoons are hot and rainy-season storms are common, so a morning/evening split may help (an inference about context, not evidence).

**Sleep:**
- Fixed wake time, 7–9 h. No all-nighters: an all-nighter impairs the *next* day's encoding.
- A short light review (Anki or a TIL reread) in the evening before sleep is consistent with Gais 2006 and Mazza 2016.
- A 10–30 min nap after lunch is fine; longer naps (60–90 min) may aid memory but can disrupt night sleep.

**Exercise:** 20–40 min aerobic activity (walk, run, bike, swim) on most days. Placing it in the afternoon or early evening, a few hours after the morning learning block, matches the van Dongen timing.

**Burnout prevention over 14 weeks:**
- 1 full day off per week (true detachment: no code).
- A **lighter "deload" week every 4th week** at about 50–60% load, with review and a fun mini-project. This is a sports-periodisation analogy, not tested for studying.
- Plan reduced load around **Christmas (24–25 Dec), New Year (31 Dec–1 Jan)** and **Carnaval (≈6–10 Feb 2027; verify dates)** instead of letting them break streaks unplanned.
- **Warning signs:** for 3+ days in a row, dreading sessions, falling retrieval scores despite time spent, or sleep under 7 h. Response: deload immediately.

**Habit design:**
- **Implementation intention** written in the plan: *"Quando eu terminar o café da manhã (≈8h), sento na escrivaninha e abro o Anki; depois começo o Bloco 1."* Add if-then plans for obstacles: *"Se eu travar por 25 min, então sigo a escada de dicas."* *"Se eu perder um dia, então no dia seguinte faço só a versão mínima (Anki + 1 problema)."*
- **Expectation setting:** the habit will feel effortful for about 2 months (it will just start becoming automatic around the end of the plan). One missed day doesn't matter (Lally), so design for "never miss twice".
- **Minimum viable day** (≈20 min: Anki + one problem) protects continuity on bad days.

**Motivation (SDT):**
- **Autonomy:** choose your own project themes, e.g., a UnB-related tool, a bot, data analysis on a topic you care about. Offer choice within each week.
- **Competence:** visible progress tracking (see Q6), well-calibrated difficulty, frequent small wins.
- **Relatedness:** a study group with 1–3 friends; online communities (Python Brasil, local Discords, Python Brasília / Grupy-DF if active).

**Accountability:**
- Weekly public or semi-public progress report to a friend or group: physical or public recording strengthens monitoring effects (Harkin).
- External fixed checkpoints: a demo day every 2 weeks with friends (external deadlines beat self-set ones).

**Teaching:**
- Once a week, explain the week's hardest concept in a 5–10 min recorded video or a written post, or teach a friend.
- Write a "README-style tutorial" for each project.

### Gaps
- **Optimal daily dose:** no study gives an optimal number of study hours per day or new concepts per day for adult programming self-learners. The 4–5 h ceiling and 1–3 concepts/day are inferences from Ericsson and cognitive load theory.
- **Pomodoro:** evidence is limited to small samples (Biwer 2023; Smits 2025), and the two studies partly disagree.
- **Time of day:** chronotype "synchrony effect" findings were not verified this session, so no strong claim is made.
- **Deload weeks:** "deload weeks" and "never miss twice" are heuristics without direct tests.
- **Student burnout:** no meta-analytic data on student burnout in intensive self-study periods were retrieved.
- **Learning by teaching:** the exact effect sizes (e.g., Kobayashi 2019 meta-analysis) were not retrieved.

---

## Q5. Metacognition: self-assessment, illusions of competence (fluency, rereading, highlighting), learning journals / TIL logs, weekly reviews

### Takeaway
Learners systematically **misjudge** what works. They prefer rereading and massed practice, feel they learned more from fluent explanations, and underrate effortful strategies. Retrieval-based self-assessment (closed-book tests, building from scratch) is the only reliable gauge. Structured learning journals and weekly reviews help when they prompt **organisation, elaboration and monitoring**, not just summarising.

### Cited Findings
- **Rereading is the default:** 84% of surveyed students reported rereading as a study strategy and 55% named it their top strategy; few used self-testing as a main strategy. — [Karpicke, Butler & Roediger, 2009, Memory 17(4)](https://doi.org/10.1080/09658210802647009)
- **Low-utility strategies:** rereading, highlighting and summarising are rated low utility. — [Dunlosky et al., 2013](https://doi.org/10.1177/1529100612453266)
- **Fluency illusion:** a fluent, confident instructor increased students' *judgments* of learning but not their actual learning. — [Carpenter et al., 2013, Psychonomic Bulletin & Review 20(6)](https://doi.org/10.3758/s13423-013-0442-z)
- **Active learning feels worse:** students in active-learning physics classes learned more but **felt** they learned less than students in polished lectures, misreading cognitive effort as poor learning. — [Deslauriers et al., 2019, PNAS 116(39)](https://doi.org/10.1073/pnas.1821936116)
- **Effort misread as failure:** learners interpret mental effort as a sign of poor learning and so avoid interleaving. — [Kirk-Johnson et al., 2019](https://doi.org/10.1016/j.cogpsych.2019.101237). Most learners judged massed study as more effective even when spacing produced better induction. — [Kornell & Bjork, 2008](https://doi.org/10.1111/j.1467-9280.2008.02127.x)
- **AI inflates judgments:** AI assistance also inflates self-assessed learning; GPT-tutored students thought they performed better than they did. — [Bastani et al., 2025](https://doi.org/10.1073/pnas.2422633122)
- **Learning journals:** journals ("learning protocols") with prompts for organisation, elaboration and metacognitive monitoring improved learning outcomes in university students vs unprompted journals. — [Nückles, Hübner & Renkl, 2009, Learning and Instruction 19(3)](https://doi.org/10.1016/j.learninstruc.2008.05.002)
- **Feedback:** feedback about the task, the process and self-regulation is effective (meta-analysis d ≈ 0.48), and more effective when informative. Praise alone is ineffective. — [Wisniewski, Zierer & Hattie, 2020, Frontiers in Psychology 10](https://doi.org/10.3389/fpsyg.2019.03087); [Hattie & Timperley, 2007, Review of Educational Research 77(1)](https://doi.org/10.3102/003465430298487)
- **Progress monitoring** improves goal attainment (d = 0.40). — [Harkin et al., 2016](https://doi.org/10.1037/bul0000025)

### Inferences (routines)

**Competence test rule:**
- "I know X" counts only if you can (a) write it from a blank file without references, (b) explain *why* it works, and (c) solve an unseen problem using it.
- Watching or reading something and "understanding" it is **not** evidence of learning.

**Daily TIL log (5–10 min, end of day)** in a Markdown file or Obsidian:
1. 3 things I learned (from memory, *before* looking at notes).
2. One "why" explanation.
3. What confused me / my bug of the day + cause.
4. Confidence 1–5 per topic.
5. AI-use tally (dica / explicação / código).
6. Tomorrow's first task (an implementation intention).

**Calibration practice:** before each exit quiz, predict your score, then compare. Track the gap over weeks; overconfidence is common early.

**Weekly review (Sunday, 60–90 min):**
1. **Cumulative closed-book test** (20–30 min): 10–15 retrieval questions plus 2 coding problems from earlier weeks, no AI and no notes.
2. **Review TIL logs and the error log;** pick the top 2 weaknesses for next week's deliberate-practice drills.
3. **Update progress tracking** (skill tree / checklist; see Q6).
4. **Check vitals:** sleep average, days studied, Anki retention %, AI-code-request %.
5. **Plan next week** with implementation intentions and one autonomous choice (project feature, side topic).

**Monthly checkpoint:** build a small project from a spec in a timed session (e.g., 3 h) with no AI. This is the real measure of progress and a counter to tutorial-hell fluency.

### Gaps
- **Programming-specific journals:** no study specific to programming learning journals or TIL logs was found; the evidence is from general university learning.
- **Calibration interventions:** effect sizes for calibration training in self-learners were not retrieved.

---

## Q6. Gamification: what the meta-analyses say, which elements help, which backfire (overjustification, leaderboards, streak anxiety), Duolingo lessons, and designing for intrinsic motivation

### Takeaway
Meta-analyses find **small-to-medium positive average effects** of gamification on learning (g ≈ 0.25–0.5 in rigorous syntheses; recent broader meta-analyses report 0.8+, but with high heterogeneity and lower rigour). Effects on **motivation and behaviour are smaller and less stable** than on cognitive outcomes. Elements that give **informational feedback and visible progress toward meaningful mastery** support competence. **Narrative/fiction and social interaction (especially cooperation)** improve behavioural outcomes. **Controlling rewards, public competitive leaderboards and loss-framed streaks** carry real risks (overjustification, social-comparison demotivation, "what-the-hell" quitting after a broken streak).

### Cited Findings

#### Meta-analyses
- **Sailer & Homner (2020):** cognitive **g = 0.49** (k = 19), motivational **g = 0.36** (k = 16), behavioural **g = 0.25** (k = 9). Motivational and behavioural effects were less stable, and the behavioural CI approached zero. **Game fiction (narrative)** and **social interaction** significantly moderated behavioural effects, and combining competition *with* collaboration looked promising (verified). [STRONG for "small positive"] — [Sailer & Homner, 2020, Educational Psychology Review 32](https://doi.org/10.1007/s10648-019-09498-w); [open PDF](https://opus.bibliothek.uni-augsburg.de/opus4/files/109056/109056.pdf)
- **Bai, Hew & Huang (2020):** medium overall effect of gamification on learning achievement (g ≈ 0.50). — [Bai, Hew & Huang, 2020, Educational Research Review 30](https://doi.org/10.1016/j.edurev.2020.100322)
- **Zeng et al. (2024):** studies from 2008–2023 gave a moderately positive effect on academic performance, **g = 0.782** (verified). — [Zeng et al., 2024, British Journal of Educational Technology 55(6)](https://researchr.org/publication/ZengSLF24)
- **Li, Ma & Shi (2023):** 41 studies gave g = 0.822 [0.567, 1.078] (verified). — [Li, Ma & Shi, 2023, Frontiers in Psychology](https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1253549/full)
- **SAGE Open (2026), higher education:** d = 1.12 with a very wide CI [0.42, 1.83]. Effects were largest on deep learning and academic performance and smaller on engagement (verified from snippet). — [SAGE Open, 2026](https://journals.sagepub.com/doi/10.1177/21582440261421375)
- **Intrinsic motivation:** a 2023 meta-analysis in ETR&D notes that findings on gamification and **intrinsic motivation are inconsistent**. — [ETR&D 2023](https://link.springer.com/article/10.1007/s11423-023-10337-7)

#### Which elements and why
- **Element-level experiment:** **badges, leaderboards and performance graphs** satisfied the need for **competence**, while **avatars, meaningful stories and teammates** satisfied **social relatedness**. — [Sailer, Hense, Mayr & Mandl, 2017, Computers in Human Behavior 69](https://doi.org/10.1016/j.chb.2016.12.033)
- **Performance without motivation:** points, levels and leaderboards **increased performance (quantity)** but had **no effect on intrinsic motivation, competence or autonomy** (verified). — [Mekler et al., 2017, Computers in Human Behavior 71](https://doi.org/10.1016/j.chb.2015.08.048)
- **Why games motivate:** enjoyment of video games is explained by satisfying **competence, autonomy and relatedness**, the same SDT needs. — [Ryan, Rigby & Przybylski, 2006, Motivation and Emotion 30](https://doi.org/10.1007/s11031-006-9051-8)
- **Immediate, informative feedback** is a robust learning lever (d ≈ 0.48). — [Wisniewski et al., 2020](https://doi.org/10.3389/fpsyg.2019.03087)

#### Backfire evidence
- **Hanus & Fox (2015):** over a 16-week semester, a course gamified with **badges, a leaderboard and coins** left students **less intrinsically motivated, less satisfied and less empowered**, and **lowered final exam scores via reduced intrinsic motivation**. Caveat: a between-course design with bundled elements, so badges and leaderboards cannot be isolated (verified). — [Hanus & Fox, 2015, Computers & Education 80](https://dblp.org/rec/journals/ce/HanusF15)
- **Overjustification effect:** expected extrinsic rewards reduced later free-choice interest. — [Lepper, Greene & Nisbett, 1973, JPSP 28(1)](https://doi.org/10.1037/h0035519). Meta-analytic confirmation for expected tangible rewards, with *informational* positive feedback enhancing motivation instead. — [Deci, Koestner & Ryan, 1999](https://doi.org/10.1037/0033-2909.125.6.627)
- **Broken streaks:** consumer research reports that **broken streaks reduce subsequent engagement**: people disengage after the streak breaks, beyond what the missed day alone would predict. — [Silverman & Barasch, 2023, Journal of Consumer Research, "On or Off Track: How (Broken) Streaks Affect Consumer Decisions"](https://doi.org/10.1093/jcr/ucac029) (link not re-verified)
- **One miss is harmless:** missing a single day does not materially impair habit formation (Lally 2010), so strict daily streaks over-penalise something that is behaviourally harmless. — [Lally et al., 2010](https://doi.org/10.1002/ejsp.674)
- **Brain-training games:** they improve the trained tasks but show little evidence of far transfer. Getting good at a gamified app is not the same as learning the target skill. — [Simons et al., 2016, Psychological Science in the Public Interest 17(3)](https://doi.org/10.1177/1529100616661983)

### Inferences (gamification design for this plan)

**Reward process and mastery, not time or volume.**
- **XP sources:**
  - Completed retrieval sessions
  - Problems solved *without AI*
  - Re-solve-queue items passed
  - Projects shipped
  - Weekly cumulative test score
- **Avoid XP for:** minutes watched or lines of code, which incentivise tutorial-watching and verbosity (Mekler: points raise quantity, not motivation).

**Progress bar / skill tree:** a visual map of the curriculum with nodes unlocked only by **mastery checkpoints**, e.g., "Functions unlocked: passed a no-AI test of 3 problems". This gives competence feedback and resists the fluency illusion.

**Levels tied to projects:**
- Level 1 "Script" (CLI calculator / quiz game)
- Level 2 "Data" (file parsing + dict analysis)
- Level 3 "Tool" (an API consumer or web scraper with tests)
- Level 4 "App" (OOP + packaging + pytest + git)
- Level 5 "Advanced" (async / web framework / data science / automation, by choice for autonomy)

**Narrative:** frame the 14 weeks as a quest with a final "boss" project (e.g., something useful for UnB life or a personal interest). Sailer & Homner found fiction helps behavioural outcomes.

**Streaks (designed against streak anxiety):**
- Use a **weekly streak** (e.g., "≥5 of 7 days met minimum") instead of a daily all-or-nothing streak, or a daily streak with **2 built-in "freeze" days per week** plus planned holiday freezes for Christmas, New Year and Carnaval.
- Count the "minimum viable day" (20 min) as streak-preserving.
- Pre-commit to the rule "never miss twice".

**Social layer:**
- **Cooperative** rather than competitive: a shared group goal (e.g., the group collectively solves 300 problems), pair-programming quests, weekly demo show-and-tell.
- If competition is used, use **personal bests** or **small-group, opt-in, relative-to-own-baseline** boards, not a global ranking where the weakest learner is always last (Hanus & Fox).

**Rewards:**
- Keep tangible rewards **unexpected or celebratory** (e.g., a treat after shipping a project), not contingent per task.
- Emphasise **informational feedback** (tests passing, retention %, skill tree growth) over "points as payment".

**Duolingo-style lessons to borrow:**
- Tiny daily minimum
- Immediate feedback
- Spaced review built in
- Visible progress
- Streak *freezes*

**Duolingo-style lessons to avoid:**
- Loss-aversion pressure
- Optimising the app metric instead of the skill
- Endless easy lessons that inflate streaks without desirable difficulty

**Self-check:** if the learner starts doing activities *for the XP* (e.g., easy problems to farm points), remove that XP source. That is an overjustification warning sign.

### Gaps
- **Element isolation:** no meta-analysis isolates the effect of **leaderboards** or **streaks** alone on learning. Hanus & Fox bundled elements, and the streak research is from consumer behaviour, not education.
- **Duolingo data:** Duolingo's internal streak data (e.g., claims about streak length and retention) were not retrieved from a primary or peer-reviewed source, so no numbers are reported.
- **Bai 2020 details:** study counts and CI were not re-verified this session.
- **Self-gamification:** no research was found on gamification designed by and for a *single self-learner* (most studies are classroom or app based); the design above is inference from SDT and the element-level studies.

---

## Q7. What doesn't work (myths and weak practices the plan should avoid)

### Takeaway
Exclude learning-style matching, rereading/highlighting as primary strategies, "21 days to a habit", "10,000 hours", the "learning pyramid", the strict "10-minute attention span" and "Pomodoro must be 25/5". Also exclude passive tutorial consumption, AI-as-answer-machine for beginners, and cramming. Replace them with retrieval, spacing, worked→faded→problem progressions and projects with real feedback.

### Cited Findings
- **Learning styles** (matching instruction to "visual/auditory/kinesthetic"): no adequate evidence supports the meshing hypothesis. [STRONG against] — [Pashler, McDaniel, Rohrer & Bjork, 2008, Psychological Science in the Public Interest 9(3)](https://doi.org/10.1111/j.1539-6053.2009.01038.x)
- **Rereading, highlighting, summarising** as main strategies: low utility. — [Dunlosky et al., 2013](https://doi.org/10.1177/1529100612453266)
- **"21 days to form a habit":** the median was 66 days, with a huge range (18–254). — [Lally et al., 2010](https://doi.org/10.1002/ejsp.674)
- **"10,000 hours / practice is everything":** deliberate practice explains only part of the variance, and just 4% in education. — [Macnamara et al., 2014](https://doi.org/10.1177/0956797614535810)
- **"Learning pyramid" (retain 10% of what you read, 90% of what you teach):** the percentages have no empirical origin. — [Letrud & Hernes, 2018, Cogent Education 5(1)](https://doi.org/10.1080/2331186X.2018.1518638)
- **"Attention span is 10 minutes":** poorly supported. — [Bradbury, 2016](https://doi.org/10.1152/advan.00109.2016)
- **"25/5 Pomodoro is optimal":** systematic breaks help, but Flowtime and self-regulated variants perform comparably on productivity. — [Biwer et al., 2023](https://pubmed.ncbi.nlm.nih.gov/36859717/); [Smits et al., 2025](https://www.mdpi.com/2076-328X/15/7/861)
- **"Feeling of learning = learning":** wrong; fluent instruction and passive lectures inflate judgments. — [Carpenter et al., 2013](https://doi.org/10.3758/s13423-013-0442-z); [Deslauriers et al., 2019](https://doi.org/10.1073/pnas.1821936116)
- **"Pure discovery is best for beginners":** minimally guided instruction is less effective for novices. — [Kirschner, Sweller & Clark, 2006](https://doi.org/10.1207/s15326985ep4102_1). Productive failure is *not* pure discovery: it requires structured consolidation. — [Sinha & Kapur, 2021](https://doi.org/10.3102/00346543211019105)
- **"AI makes learning faster, so use it from day one":** for novices, unguarded AI raises practice performance but can lower independent performance (−17% on exams in Bastani 2025; −17 percentage points on comprehension in the Anthropic 2026 RCT). — [Bastani et al., 2025](https://doi.org/10.1073/pnas.2422633122); [Anthropic, 2026](https://www.anthropic.com/research/AI-assistance-coding-skills)
- **"Brain-training / gamified apps transfer broadly":** little evidence of far transfer. — [Simons et al., 2016](https://doi.org/10.1177/1529100616661983)
- **"Cramming / all-nighters before a deadline":** massed practice is inferior to spacing, and sleep loss impairs next-day encoding. — [Cepeda et al., 2006](https://doi.org/10.1037/0033-2909.132.3.354); [Yoo et al., 2007](https://doi.org/10.1038/nn1851)
- **"Extrinsic rewards for every task keep me motivated":** expected tangible rewards undermine intrinsic motivation. — [Deci, Koestner & Ryan, 1999](https://doi.org/10.1037/0033-2909.125.6.627)

### Inferences (planner checklist distilled from Q1–Q7)
- **Every session:**
  - Begins with retrieval (brain dump / Anki).
  - Contains generation (typing and writing code from a blank file).
  - Ends with an exit quiz + TIL + new cards.
- **Every new concept:** follows predict → trace → modify → make, or worked → faded → independent, with self-explanation comments.
- **Every week:**
  - 1 cumulative closed-book test
  - 1 mixed/interleaved problem day
  - 1 AI-free day
  - 1 teach-back artifact (video or post)
  - 1–2 pair or group sessions
  - Re-solve-queue items
  - Weekly review + plan with implementation intentions
  - 1 rest day
- **Every 2 weeks:** demo/checkpoint with friends (external deadline). **Every 4 weeks:** deload week + timed no-AI project checkpoint.
- **AI permissions** fade in by phase: tutor-only → reviewer → pair programmer with "generation-then-comprehension".
- **Gamification** rewards mastery and process, uses weekly or freeze-tolerant streaks, cooperative social features, a narrative quest and a mastery-gated skill tree, with no global leaderboard.
- **Non-negotiables:** sleep 7–9 h, regular aerobic exercise, planned holiday load reductions (Christmas, New Year, Carnaval 2027).

### Gaps
- **Evidence for the overall package:** no single study tests this combined package for a 14-week adult self-study period. The checklist is a synthesis of the separate evidence bases above, and the order of priorities rests on judgement.
- **Brazilian Portuguese resources:** availability and quality of Portuguese-language resources (e.g., Beecrowd, Python Brasil community, Curso em Vídeo) was out of scope and not verified here.
