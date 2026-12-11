# Python job market 2026–2030 (global + Brazil): what a beginner should prioritize

Research date: 10 Dec 2026. Every statistic carries the publication date or the period it measures. Data from earlier years is flagged. "Via search summary" means the number came from search-engine snippets of the cited page, not from a full fetch, so check it before quoting.

---

## 1. Python's standing: surveys and rankings (SO 2025/2026, JetBrains/PSF, TIOBE, IEEE Spectrum, Octoverse 2025/2026)

### Takeaway
At the end of 2026, Python is first or second on every major index:
- #1 on TIOBE.
- #1 on IEEE Spectrum, including its jobs ranking (2025 edition).
- #2 on GitHub by monthly contributors (2025 and 2026). TypeScript has been #1 since Aug 2025, a lead driven by AI agents.
- Tied #2–#4 in Stack Overflow 2026 usage at about 58%, and #1 as the language developers most want to use.

Python's distinctive strength is AI and data. Popularity alone no longer sets it apart: usage was flat from 2025 to 2026 in the SO survey, and AI agents favour typed languages.

### Cited Findings
**Stack Overflow Developer Survey 2026** (results published 6 Oct 2026; more than 30,000 respondents)
- Usage: JavaScript 62%, SQL 58% (now #2, ahead of HTML/CSS), HTML/CSS 58%, Python 58%. Rust rose to 12th. — [Stack Overflow blog, 06 Oct 2026](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)
- Python was essentially flat: 58% in 2026 against 57.9% in 2025. Exact ranks: SQL 58.4%, HTML/CSS 58.2%, Python 58.0%. Python is #1 in "want to use next year" (33.4%), ahead of SQL (32%). Among languages used with AI coding assistants or agents, Python leads at 39% against JavaScript at 38.4%. These figures are via search summary of the TechRepublic article; the Japanese outlet @IT gives Python 58.1%. — [TechRepublic](https://www.techrepublic.com/article/news-stack-overflow-2026-javascript-rust-python/); [@IT](https://atmarkit.itmedia.co.jp/ait/articles/2610/27/news029.html)
- AI use (SO 2026):
  - 73% of AI-tool users use them daily. Among daily users, 31% spend 4 or more hours a day with AI.
  - Coding agents are used by 66% and chatbots by 63%.
  - Agent tools: Claude Code 66%, GitHub Copilot 59%.
  - Tasks: generating code in familiar areas 67%, debugging 61%, deploying and operating production systems 20%.
  - 93% say AI output needs source attribution before they trust it.
  - 79% want to learn AI skills; 52% are still learning new coding skills.
  - 70% ask an AI agent for answers and 83% search online. 64% visit Stack Overflow less for simple questions.
  - "Organization of one" (solo developers) rose from 4% to 10%. 18% go into an office every day.
  - Source: [Stack Overflow blog, 06 Oct 2026](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)
- Stack Overflow 2025 (earlier year): Python at 57.9%, a jump of about 7 percentage points from 2024 (reported; not re-fetched in this session). — [SO Survey 2025 – Technology](https://survey.stackoverflow.co/2025/technology/)

**JetBrains/PSF Python Developers Survey** (latest published edition: the 2024 survey, fielded Oct–Nov 2024, published Aug 2025)
- More than 30,000 respondents from almost 200 countries; more than 25,000 after filtering.
- Experience: half have 2 years or less of professional coding (31% under 1 year, 19% 1–2 years).
- Main use (single choice): web development 23%, machine learning 13%, data analysis 10%, academic research 8%, education 8%, data engineering 7%, DevOps/automation 6%.
- Web frameworks: FastAPI 38% (up from 29%), Django 35%, Flask 34%, Requests 33%, asyncio 23%, Django REST Framework 20%.
- Data libraries: pandas 80%, NumPy 75%, Spark 16%, Polars 15%.
- ML libraries: scikit-learn 68%, PyTorch 66%, TensorFlow 49%, SciPy 42%, Hugging Face Transformers 28%, XGBoost 23%.
- Testing: pytest 53%, unittest 23%; 36% use no testing framework at all.
- Environments and packaging: venv 62%, Poetry 18%, uv 11% (environments) or 12% (dependency management); pip 74%.
- CI: GitHub Actions 35%, GitLab CI 22%.
- Databases: PostgreSQL 49%, SQLite 37%, MySQL 31%.
- Deployment: 53% run code in containers; 44% use Kubernetes.
- AI coding tools: ChatGPT 82%, GitHub Copilot 39%, Gemini 23%, Claude 17%.
- Python versions: 3.12 35%, 3.13 15%.
- Sources: [JetBrains/PSF 2024 results page](https://lp.jetbrains.com/python-developers-survey-2024/); [PSF blog, 18 Aug 2025](https://pyfound.blogspot.com/2025/08/the-2024-python-developer-survey.html)
- The 2026 Python Developers Survey was open in 2026. No results had been found as of 10 Dec 2026. — [discuss.python.org](https://discuss.python.org/t/your-python-your-voice-join-the-python-developers-survey-2026/105883)

**TIOBE** (measures search-engine visibility, not usage)
- Python was #1 in Nov 2026 with 20.86%. — [TechRepublic, Nov 2026](https://www.techrepublic.com/de/article/news-tiobe-november-2026-java-overtakes-cpp/); [dev.co](https://dev.co/graphics/python-popularity-statistics)
- Python stayed #1 in the Dec 2026 index (TechRepublic, 7 Dec 2026); the exact December percentage was not found. — [TechRepublic, Dec 2026](https://www.techrepublic.com/article/news-tiobe-december-2026-rust-php/)
- Python dropped below 18% in Sep 2026, then climbed from 17.76% to 19.23% in Oct 2026. TIOBE had added Mandarin search terms, so some movement reflects the methodology change. — [TechRepublic, Sep 2026](https://www.techrepublic.com/fr/article/news-tiobe-september-2026-julia-nears-top-20/); [TechRepublic, Oct 2026](https://www.techrepublic.com/article/news-tiobe-october-2026-java-closes-cpp-gap/)

**IEEE Spectrum Top Programming Languages 2025** (data gathered Jul–Aug 2025)
- Python #1 overall for a reported 10th consecutive year.
- For the first time, Python also took #1 in the **Jobs** ranking, ending SQL's four-year run at the top.
- JavaScript fell from #3 to #6.
- IEEE questioned whether a 2026 ranking would be produced at all, given AI's impact on programming.
- Sources (via search summaries): [IEEE Spectrum 2025](https://spectrum.ieee.org/amp/top-programming-languages-2025-2674010559); [i-programmer](https://i-programmer.info/news/99-professional/18338-python-supreme-in-era-of-ai.html)

**GitHub Octoverse 2025** (published 28 Oct 2025)
- In Aug 2025, TypeScript passed Python to become #1 by monthly contributors, with about 2.64M (+66% year over year). Python is #2. — [GitHub blog](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/); [Visual Studio Magazine](https://visualstudiomagazine.com/Articles/2025/10/31/TypeScript-Tops-GitHub-Octoverse-as-AI-Era-Reshapes-Language-Choices.aspx)
- As of Aug 2025, nearly half of new AI projects on GitHub were built primarily in Python. — [GitHub blog – fastest-growing tools](https://github.blog/news-insights/octoverse/what-the-fastest-growing-tools-reveal-about-how-software-is-being-built/)

**GitHub Octoverse 2026** (published 28 Oct 2026; covers Oct 2025–Sep 2026)
- More than 225M developers on GitHub.
- **Brazil has 10.2M developers (#4 country)** and added 3.28M in the year, the third-largest gain of any country.
- Ranking by contributors: TypeScript #1, Python #2, JavaScript #3. Monthly contributors added from Sep 2025 to Sep 2026: TypeScript +3.62M, Python +3.23M, JavaScript +1.82M.
- Year-over-year community growth: Python 118%, TypeScript 134%, Rust 162%.
- 41.1% of merged Python PRs showed detected AI involvement.
- More than 40% of PRs started from an AI agent's first draft in Sep 2026, up from 17% in Mar 2026.
- Forecast for Sep 2027: TypeScript about 13.07M monthly contributors, Python about 12.56M.
- Among repos created in 2026 that show agent signals, TypeScript is the primary language in 35%, against 24% for repos without agent signals.
- Source: [GitHub Octoverse 2026 blog](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)

### Inferences
- What the metrics show:
  - Python is the default language for data and AI, and it is the "jobs" language in IEEE's 2025 measure.
  - The SO 2026 plateau and TypeScript's lead on GitHub suggest Python is no longer gaining share for general application work. For a beginner, Python is still the best first language, but Python alone is not a differentiator.
- Half of Python users have 2 years of experience or less. Competition at entry level is crowded with beginners, so depth (tests, SQL, deployment) and domain knowledge set candidates apart.
- Over 40% of PRs start with an agent's draft, so a junior's value moves towards reviewing, testing and integrating code rather than typing it.

### Gaps
- Exact TIOBE Dec 2026 percentage not retrieved.
- No IEEE Spectrum 2026 ranking found; its existence is uncertain.
- The JetBrains "State of Python 2025" blog returned HTTP 403; the figures above come from the official results page.
- Not found: Python's share of new AI repos in Octoverse 2026 (only the Aug 2025 "nearly half" figure).
- Not found: SO 2026 per-framework figures for FastAPI, Django, uv or Docker. The full dataset was "coming in a few weeks" as of Oct 2026.

---

## 2. Career paths that use Python: demand and junior saturation

### Takeaway
Demand is growing fastest for AI/ML, AI engineering, big data and data engineering, cybersecurity and fintech roles (WEF 2025; Robert Half 2026/2027 Brazil). In the US, the software rebound of 2025–2026 is concentrated in senior and AI-titled roles. In Brazil, the most realistic entry doors are data/BI analyst and internships (estágio). Generic junior backend, manual QA and pure "prompt" roles look crowded or fragile.

### Cited Findings
- **WEF Future of Jobs 2025** (published 7 Jan 2025):
  - AI and big data is the fastest-growing skill, followed by networks and cybersecurity, then technology literacy.
  - The three fastest-growing jobs in percentage terms are big data specialists, fintech engineers, and AI/ML specialists.
  - The report projects 170M jobs created and 92M displaced by 2030, with about 22% of jobs disrupted.
  - Sources: [WEF press release](https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/); [WEF skills chapter](https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/)
- **Indeed Hiring Lab (US)**:
  - US software development postings are up about 15% since Feb 2025, while overall postings fell 7%. Software postings are still about 27.5% below pre-pandemic levels.
  - 71% of the May 2025–May 2026 increase came from senior roles, and 37% came from jobs with AI in the title.
  - These figures are via search summary of Hiring Lab articles. — [Indeed Hiring Lab](https://hiringlab.indeed.com/?p=20778); [CIO](https://www.cio.com/article/4195780/it-hiring-sees-a-boost-as-software-development-jobs-slowly-bounce-back.html)
- **Indeed Hiring Lab, Jan 2026**: jobs mentioning AI are growing amid broader hiring weakness. — [Hiring Lab, 22 Jan 2026](https://www.hiringlab.org/2026/01/22/january-labor-market-update-jobs-mentioning-ai-are-growing-amid-broader-hiring-weakness)
- **Robert Half Guia Salarial 2027 (Brazil)** (published Nov 2026; interviews in June 2026 with 500 hiring managers and 1,000 professionals):
  - In-demand roles: data & BI analyst, ERP analyst, information security / IT GRC, infrastructure coordinator, IT manager.
  - Skills that raise pay: cybersecurity and tech-risk management, data science and data engineering, automation and AI-solution development, software development, agentic and generative AI, and language proficiency.
  - Source: [O Hoje, 22 Nov 2026](https://ohoje.com/2026/11/22/profissionais-de-ti-podem-ganhar-ate-r-282-mil-por-mes-em-2027-aponta-guia-salarial/)
- **JetBrains/PSF 2024**: what Python users mainly do (single choice): web development 23%, ML 13%, data analysis 10%, data engineering 7%, DevOps/automation 6%. 38% train or run ML models. — [JetBrains/PSF 2024](https://lp.jetbrains.com/python-developers-survey-2024/)
- **Brasscom** (Brazil): the 2025 labour-market report found a 30.2% gap between supply and demand. From 2019 to 2024 the market needed 665k new professionals but only about 464k were trained. The ICT sector is projected to create 33k formal (CLT) jobs through Dec 2026. — [DCD Brasil](https://www.datacenterdynamics.com/br/not%C3%ADcias/relat%C3%B3rio-da-brasscom-projeta-33-mil-novas-vagas-clt-no-setor-de-tic-no-brasil-at%C3%A9-2026/); [Brasscom PDF, Jul 2026](https://brasscom.org.br/wp-content/uploads/2026/07/Relatorio-Pespectivas-do-Mercado-de-Trabalho-Apresentacao-v9.pdf)
- **Brasscom 2026 material** (via search summary): headcount grew by +125.4k professionals across CLT, informal and MEI arrangements, but only +23.7k were formal CLT jobs. Growth is mostly outside formal employment (PJ, freelance). — [Brasscom PDF](https://brasscom.org.br/wp-content/uploads/2026/07/Relatorio-Pespectivas-do-Mercado-de-Trabalho-Apresentacao-v9.pdf)
- **IT Forum example (Brasília)**: Mirante Tecnologia, a government-tech supplier, had 83 open roles, at least 7 of them directly tied to AI. — [IT Forum](https://itforum.com.br/?p=9626388)

### Inferences (growing vs. saturated for juniors)
These ratings are my synthesis, not measured data.
- **Data analysis / BI (SQL + Python + Power BI): growing, best Brazilian entry door.** Robert Half 2027 lists data & BI analyst among in-demand roles. Public-sector and bank employers in Brasília hire many data interns.
- **Data engineering: growing, but few true junior openings.** It is usually reached from analyst or backend roles after 1–2 years.
- **AI/LLM engineering (RAG, agents, MCP, evals): growing fastest, but senior-heavy.** AI-titled jobs are 37% of the US rebound, and Brazil's highest pay bands are AI engineer and prompt engineer. For juniors this works best as a layer on top of solid backend or data skills, not as a first job title.
- **Data science / ML (classic modelling): competitive for juniors.** Entry usually needs a strong maths and statistics base, or a master's degree.
- **Backend web (FastAPI/Django): steady demand, crowded entry level.** Python competes with TypeScript, Java and Go here, and AI agents automate a lot of CRUD work.
- **Automation / scripting / RPA: useful in internships and the public sector.** It is rarely a career track on its own.
- **DevOps/SRE/cloud: well paid** (DevSecOps up to R$27,350 in the RH 2027 guide). Seldom a first job.
- **QA: automated testing (pytest/Playwright) beats manual QA.** Manual QA is the most AI-exposed.
- **Cybersecurity: WEF #2 fastest-growing skill and a Robert Half in-demand area.** Python is a supporting language here, not the core.
- **Scientific computing: academia and research niche.** Relevant to university research projects (iniciação científica).

### Gaps
- No reliable Brazil-specific breakdown of Python postings by career path (data vs backend vs AI) for 2026 was found.
- Brazilian sources such as Gupy, Catho and LinkedIn "Empregos em Alta 2026" were not retrieved in this session.

---

## 3. Concrete skills and tools employers demand (2025–2026), ranked for a junior or intern

### Takeaway
Postings consistently show **Python + SQL as the baseline**. The next layers are **Git, cloud (AWS), Docker**, then frameworks (Django and FastAPI), then data or AI stacks. "AI" now appears as a requested skill in its own right. Tests, type hints and modern tooling (uv, ruff) are cheap ways to stand out, because many Python users skip them.

### Cited Findings
- **Qarera, 360k+ postings (2026)**: "AI" is the most-requested hard skill, followed by Python (18.6% of postings), SQL (11.7%), AWS (11.3%) and Java (10.5%). — [Qarera](https://www.qarera.com/reports/most-in-demand-skills-2026)
- **Data-engineering postings, 78 postings (Jul 2026)**: SQL is named in over half; Python in exactly half. Small sample. — [moderndataengineering.dev](https://moderndataengineering.dev/docs/career/skills-in-demand)
- **"Python Developer" postings, 82 postings**: Django appears in 35.4%, FastAPI in 22.0%. The page also reports a 48% drop in "Python Developer"-titled postings. Small sample; method unclear. — [Skillenai](https://skillenai.com/data/role/python-developer)
- **Software engineer postings, 48k-posting analysis (2026)**: Docker + Kubernetes is the strongest skill pair in the dataset. — [DEV Community](https://dev.to/gnana_6392e836fd500a957dc/software-engineer-skills-companies-want-in-2026-48k-posting-analysis-2i61)
- **IEEE Spectrum 2025**: SQL topped its Jobs ranking for 4 years until Python displaced it in 2025. SQL remains one of the most demanded job skills. — [i-programmer](https://i-programmer.info/news/99-professional/18338-python-supreme-in-era-of-ai.html)
- **Stack Overflow 2026**: SQL at 58% (#2) — [SO blog](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)
- **Python practitioner adoption (JetBrains/PSF 2024)**:
  - pandas 80%, NumPy 75%, scikit-learn 68%, PyTorch 66%
  - FastAPI 38%, Django 35%, Flask 34%
  - pytest 53% (36% don't test at all)
  - PostgreSQL 49%; containers 53%; GitHub Actions 35%; uv 11–12%; Polars 15%; Hugging Face Transformers 28%
  - Source: [JetBrains/PSF 2024](https://lp.jetbrains.com/python-developers-survey-2024/)
- **Brazil, Inteli + WKS "Estudo em Carreiras de Tecnologia 2026"** (about 20k postings from Apr–Jun 2025, reviewed in 2026):
  - Cloud appears in 13.8% of tech postings; agile methods in 6.7%.
  - Soft skills named in postings: communication 21%, creativity 17.8%, organisation 15.1%, teamwork 11.4%.
  - Source: [Descomplica, 14 Aug 2026](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)
- **Modern tooling** is increasingly written in Rust:
  - uv: "An extremely fast Python package and project manager, written in Rust" — [Astral uv docs](https://docs.astral.sh/uv/)
  - ruff: linter and formatter written in Rust — [Astral ruff docs](https://docs.astral.sh/ruff/)
  - Polars: DataFrame library written in Rust — [pola.rs](https://pola.rs/)
- **AI tools at work (SO 2026)**: coding agents used by 66%, Claude Code 66%, Copilot 59% — [SO blog](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)
- **AI in Brazil (Robert Half 2027)**: 41% of employers already pay more for generative-AI experience — [O Hoje](https://ohoje.com/2026/11/22/profissionais-de-ti-podem-ganhar-ate-r-282-mil-por-mes-em-2027-aponta-guia-salarial/)
- **AI in Brazilian postings (Inteli + WKS)**: postings that mention AI offer more than R$10k twice as often (16.2% vs 8.1%) — [Descomplica](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)

### Inferences: junior/intern priority ranking (synthesis)
1. **Core Python + problem solving.** Every role needs it.
2. **SQL** (PostgreSQL/SQLite: joins, aggregations, window functions). Co-equal with Python in postings.
3. **Git/GitHub + Linux/CLI.** Assumed in almost every posting and needed to show a portfolio.
4. **pandas + NumPy + visualisation + Jupyter**, plus a BI tool such as Power BI for analyst internships.
5. **HTTP/REST + APIs.** Consume them with requests/httpx; build them with FastAPI + Pydantic (Django if targeting web).
6. **Testing and code quality:** pytest, type hints with mypy or pyright, ruff, uv.
7. **Docker + basic CI** (GitHub Actions).
8. **One cloud's fundamentals**, AWS first by posting frequency.
9. **LLM application skills:** OpenAI/Anthropic APIs, structured outputs, RAG with embeddings and a vector store (pgvector), tool calling/MCP, basic evals. Plus disciplined use of coding agents.
10. **Specialisation stack.** Data engineering: Airflow, dbt, Spark/Polars. ML: scikit-learn, then PyTorch and Hugging Face. Async: asyncio.

LangChain and LlamaIndex rank lower than knowing the underlying APIs and patterns, because frameworks churn. This is inference; no posting data was found on these frameworks.

### Gaps
- No large, rigorous 2026 dataset of Python-specific job postings with per-tool percentages (Pydantic, asyncio, uv, Airflow, dbt, LangChain, vector DBs) was found. The Qarera, Skillenai and DEV samples are vendor or blog data with unclear methods.
- Search summaries mentioned an "800k US tech postings, Python 46%, SQL 45%" figure, but its source could not be attributed, so it is excluded.
- No Brazil-specific posting counts by tool (e.g., Gupy data) were found.

---

## 4. Generative AI's impact on junior hiring (2024–2026), and which skills gain or lose value

### Takeaway
The best evidence points the same way:
- Stanford/ADP (revised Aug 2026): employment of 22–25-year-olds in highly AI-exposed jobs, software developers prominent among them, is about 19% below the trend of less-exposed peers. The adjustment comes through **fewer junior hires**, not layoffs.
- Indeed (Q1 2026): only **4.5%** of US software postings are entry-level, against 69.3% senior.

Brazil has a weaker AI-displacement signal. About 31% of tech postings are junior-level, internships included, but 59% ask for pleno or senior. Value is shifting from typing code towards judgement: reading and verifying code, debugging, testing, system understanding, domain knowledge and communication.

### Cited Findings
- **Stanford Digital Economy Lab, "Canaries in the Coal Mine?"** (Brynjolfsson, Chandar, Chen):
  - First version: Aug 2025. Workers aged 22–25 in the most AI-exposed occupations saw a 16% relative employment decline after controlling for firm shocks. — [Stanford DEL](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/); [The Register, 26 Aug 2025](https://www.theregister.com/2025/08/26/ai_hurts_recent_college_grads_jobs/)
  - Revised version: Aug 2026, using ADP data through Jun 2026. The gap widened to about 19%.
  - The effect is concentrated where AI **automates** tasks rather than augments workers. It works through reduced hiring of young workers, not layoffs, and shows up in employment, not wages.
  - Software developers are among the hardest-hit groups.
  - The authors describe the results as descriptive, not causal.
  - Sources: [Stanford DEL, Aug 2026 update](https://digitaleconomy.stanford.edu/news/canariesaug26/); [canaries dashboard](https://digitaleconomy.stanford.edu/project/canaries-dashboard/)
  - Date conflict: one search summary placed the first version in Nov 2025, but The Register covered it on 26 Aug 2025.
- **Stanford DEL follow-up, 9 Feb 2026**: interest rates and timing also drive young-worker employment changes. The decline among young software developers has multiple causes. — [Stanford DEL, 9 Feb 2026](https://digitaleconomy.stanford.edu/news/canaries-interest-rates-and-timinga-more-on-recent-drivers-of-employment-changes-for-young-workers)
- **Indeed Hiring Lab, "The labor market is tilting toward seniority"** (23 Jul 2026; US only):
  - Software development, Q1 2026: entry-level 4.5% of postings (lowest of all sectors), senior 69.3% (highest).
  - Tech, 2019–2025: senior share +9 pp, mid-level −7.7 pp, entry-level about −1 pp.
  - US overall, May 2026: senior postings +14.7% year over year; entry-level −7.5% year over year. Entry-level postings have trended down since their 2022 peak.
  - Indeed's taxonomy: entry = 0–1 years of experience, with "additional certifications not required."
  - Source: [Indeed Hiring Lab](https://hiringlab.indeed.com/2026/07/23/the-labor-market-is-tilting-toward-seniority/)
- **"Experience creep"**: entry-level postings asking for more experience. — [Fortune, 3 Apr 2026](https://fortune.com/2026/04/03/experience-creep-jobs-ai-entry-level/)
- **Big Tech new-grad hiring** is reportedly down about 65% vs 2019 at the 12 largest tech companies (SignalFire figure, via secondary blog; not verified). — [DEV Community](https://dev.to/pickuma/getting-hired-as-a-junior-engineer-in-2026-what-actually-changed-with-ai-1o15)
- **Brazil, Inteli + WKS 2026**:
  - 31% of tech postings are junior (including interns and apprentices); 59% require pleno or senior.
  - Internships account for 39% of entries into tech; career-transition and bootcamp paths for 36% of profiles.
  - AI-exposed roles change 2.3 times faster than others.
  - Source: [Descomplica](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)
- **Brazil, State of Data Brazil 2025** (Bain + Data Hackers; fielded 14 Oct–18 Dec 2025; 3,200 respondents; published 24 Apr 2026):
  - 98% use AI daily as a productivity tool; 90% have generative-AI initiatives at work.
  - Main barriers to AI adoption: unprepared data (34%) and lack of expertise (33.5%).
  - 25% report layoffs (29.5% in the previous edition).
  - Average salary increase 6.7%, against 4.26% inflation.
  - Source: [Bain – State of Data 2025](https://www.bain.com/pt-br/insights/state-of-data-2025/)
- **Developer behaviour (SO 2026)**: 93% require source attribution to trust AI output. The most trusted context is project goals and requirements (85%). Only 20% use AI for deploying and operating production systems. — [SO blog](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)
- **Robert Half 2027 behavioural skills** valued in Brazil: continuous learning, clear communication, systems thinking, business vision, decision-making. A Global Tech CEO quoted there calls AI knowledge a "ponto de partida" (starting point); the differentiator is applying it responsibly with business understanding. — [O Hoje](https://ohoje.com/2026/11/22/profissionais-de-ti-podem-ganhar-ate-r-282-mil-por-mes-em-2027-aponta-guia-salarial/)

### Inferences
- **Becoming more valuable:**
  - Reading and reviewing unfamiliar code, since agents draft over 40% of PRs (Octoverse 2026).
  - Debugging; testing and verification (pytest, type checking); SQL and data reasoning.
  - Understanding systems, deployment and data pipelines.
  - Domain knowledge (finance, public administration, health).
  - Written communication and requirements clarification (SO: 85% trust project requirements as context).
  - Knowing how to use agents productively and safely: prompting with context, verifying output, cost awareness.
- **Becoming less valuable:** memorised syntax and boilerplate CRUD, "tutorial clone" portfolios, isolated LeetCode-only preparation, and manual QA.
- **Implication for a Brazilian student:** the internship (estágio) is the critical entry door (39% of entries). The junior band is shrinking more in US tech than in Brazil, but Brazil follows with a lag, so build "senior-like" signals early.

### Gaps
- No Brazilian time series (Caged, Gupy, Catho, Revelo) isolating AI's effect on junior developer hiring in 2024–2026 was found.
- No layoffs.fyi 2026 totals were retrieved.

---

## 5. Brazil specifics: demand, salaries (estágio/júnior/pleno), remote USD work, English, Brasília internships

### Takeaway
- **Talent gap:** Brazil has a structural shortfall of about 200k professionals over 2019–2024 (Brasscom). Formal CLT tech hiring is modest (about 33k new CLT jobs projected through 2026), and growth is mostly PJ or informal.
- **Salaries:** the top bands in Robert Half's guide are AI engineer (R$19.5–28.2k/month) and data scientist (R$14.7–25.6k). These are experienced hires, not juniors.
- **Internships in Brasília:** typically R$1.1–1.6k/month for 6 h/day in federal bodies, up to about R$2.4k at Dataprev with benefits.
- **English** roughly doubles access to higher pay bands. Remote work for US firms averages about US$110k/year for experienced developers (2024 data).

### Cited Findings
**Demand (Brasscom)**
- The 2021 study projected 797k professionals needed over 2021–2025, with only about 53k tech graduates per year, i.e., a deficit of about 106k per year. This is old data that the media still often cites. — [Bem Paraná](https://www.bemparana.com.br/noticias/economia/brasil-forma-53-mil-profissionais-em-ti-por-ano-mas-mercado-precisa-de-159-mil/amp/)
- 2019–2024: 665k needed against 464k trained, a 30.2% gap; 33k CLT jobs projected through Dec 2026. — [DCD Brasil](https://www.datacenterdynamics.com/br/not%C3%ADcias/relat%C3%B3rio-da-brasscom-projeta-33-mil-novas-vagas-clt-no-setor-de-tic-no-brasil-at%C3%A9-2026/)

**Salaries: Robert Half**
- **Guia Salarial 2026** (national hiring ranges, base salary only):
  - Data scientist / data specialist R$14,700–24,600 (median R$19,100)
  - AI engineer R$19,500–27,100
  - Prompt engineer R$19,050–26,100
  - Software architect R$15,450–25,900
  - Source: [Canaltech](https://canaltech.com.br/mercado/salario-de-r-19-mil-guia-mostra-as-profissoes-de-tecnologia-em-alta-em-2026/); [Robert Half guia (tecnologia)](https://www.roberthalf.com/br/pt/insights/guia-salarial/tecnologia)
- **Guia Salarial 2027** (published Nov 2026; maximums):
  - AI engineer up to R$28,200; DevSecOps up to R$27,350; prompt engineer up to R$27,150; software architect up to R$26,950; data scientist up to R$25,600.
  - 53% of managers pay above plan to secure tech hires.
  - Source: [O Hoje, 22 Nov 2026](https://ohoje.com/2026/11/22/profissionais-de-ti-podem-ganhar-ate-r-282-mil-por-mes-em-2027-aponta-guia-salarial/)

**Salaries: Python developers in general**
- salario.com.br: average "Desenvolvedor Python" (CBO 3171-10) R$6,103.56/month for 42 h/week. The page's breakdown by level was not visible and the date is unclear. — [Salario.com.br](https://www.salario.com.br/profissao/desenvolvedor-python-cbo-317110/)
- Indeed BR and Jooble pages show inconsistent, tiny-sample figures and are not reliable. — [Indeed BR](https://br.indeed.com/career/python-developer/salaries); [Jooble](https://br.jooble.org/salary/desenvolvedor-python-j%C3%BAnior)
- Data Hackers: data professional salaries range from about R$4k (junior lower bound) to R$17k (senior upper bound). The page is undated, so treat it as older data. — [Data Hackers](https://www.datahackers.news/p/data-science-o-que-e-quanto-ganha)

**English and AI premium in postings** (Inteli + WKS 2026)
- Among postings with a stated salary, 46.2% of those requiring English fall in the R$5–10k band, against 22.3% of those that don't.
- Postings mentioning AI offer more than R$10k twice as often (16.2% vs 8.1%).
- Source: [Descomplica](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)

**Remote work for foreign companies**
- TechFX survey (interviews Nov–Dec 2024): 1,428 Brazilian developers working for foreign firms, 1,220 of them for US companies. Average pay US$110,140/year. TechFX, a forex vendor, also claims about 40% a year growth in global demand for Brazilian programmers. — [TI Inside, 25 Aug 2025](https://tiinside.com.br/25/08/2025/eua-lideram-contratacoes-de-devs-brasileiros-com-salarios-de-ate-us-110-mil-por-ano/); [Canaltech](https://canaltech.com.br/mercado/devs-contratados-por-empresas-americanas-recebem-em-media-r-595-mil-por-ano/)
- Computer Weekly BR (2026): Brazilian developers are experiencing a "new wave of global hiring." — [Computer Weekly BR](https://www.computerweekly.com/br/noticias/366638844/Desenvolvedores-brasileiros-vivem-nova-onda-de-contratacoes-globais-em-2026)

**Remote share in data roles** (State of Data Brazil 2025)
- 39.6% are 100% remote, down from 45.7%. Fully on-site rose to 20.7% from 16.3%. 71.6% would look for another job if their company went fully on-site. — [Bain](https://www.bain.com/pt-br/insights/state-of-data-2025/)

**Internships in Brasília (public sector and state companies)**
- Federal agencies under IN 213/2019 (ITI 2026 notice): R$787.98 for 4 h/day and R$1,125.69 for 6 h/day, at undergraduate level. — [ITI Edital 01/2026](https://www.gov.br/iti/pt-br/canais_atendimento/Edital_01_2026.pdf)
- CADE (IT coordination): R$1,055.89 for 4 h and R$1,508.42 for 6 h. — [CADE](https://www.gov.br/cade/pt-br/assuntos/noticias/cade-abre-duas-vagas-de-estagio-para-coordenacao-geral-de-tecnologia-da-informacao-cgti)
- Dataprev (headquartered in Brasília; selection via CIEE): stipend R$1,575.60, about R$2.4k with benefits; reserve-list selection. — [Click Petróleo e Gás](https://clickpetroleoegas.com.br/dataprev-abre-selecao-de-estagio-com-bolsa-de-ate-r-24-mil-vagas-em-brasilia-sao-paulo-rio-e-mais-capitais-inscricoes-pelo-ciee-btl96/); [Engenharia 360](https://engenharia360.com/vagas-de-estagio-dataprev-em-2026/)
- IFB internship bulletin: IT internships at R$1,386.73/month. — [IFB Boletim 07/2026](https://www.ifb.edu.br/attachments/article/45851/Boletim%20de%20Est%C3%A1gio%2007.2026_Semana%2016.02.2026%20a%2020.02.2026.pdf)
- Senac internships in Rio and Brasília highlight data, software, cloud, AI and cybersecurity. — [Convergência Digital](https://convergenciadigital.com.br/inovacao/senac-abre-selecao-de-estagios-no-rio-e-brasilia-com-destaque-para-dados-software-nuvem-ia-e-ciberseguranca/)
- HUB-UnB runs a "Residência em TIC" (ICT residency) programme. — [HUB-UnB edital](https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-centro-oeste/hub-unb/ensino-e-pesquisa/pesquisa/residencia-em-tecnologia-da-informacao-e-comunicacao-tic/edital-projeto_residencia_em_tic_53-docx.pdf)
- Mirante Tecnologia (Brasília gov-tech supplier): 83 open roles, at least 7 in AI. — [IT Forum](https://itforum.com.br/?p=9626388)

### Inferences
- Typical ladder in BRL (rough, from the mixed sources above):
  - Estágio: about R$1.1–2.4k.
  - Junior: often about R$3–6k. The Data Hackers lower bound is about R$4k; the general average Python developer earns about R$6.1k.
  - Pleno: roughly R$7–12k.
  - Specialist/senior data or AI: R$15–28k (Robert Half).
  - These bands are only weakly sourced. A good Glassdoor/Gupy pull would sharpen them.
- **Brasília has a distinctive market:** government bodies, state companies (Dataprev, Serpro, Banco do Brasil, Caixa) and their suppliers. They value SQL, data analysis/BI, Python automation, data governance and LGPD awareness. Public-sector internships pay less but are plentiful and give credible experience.
- **English is the single biggest multiplier** for both higher domestic bands and USD remote work. It belongs in the study plan from day 1, not as an afterthought.

### Gaps
- No reliable 2026 per-level (estágio/júnior/pleno) salary table specific to Python developers in Brazil was found. Not retrieved this session: Glassdoor Brasil, Gupy, Catho, Michael Page.
- Robert Half per-level developer and data-engineer ranges were not found.
- No 2026 update to the TechFX USD salary figure; no data on junior-level remote hiring by foreign firms.
- No Brasília-specific posting counts.

---

## 6. Certifications vs. portfolio; what recruiters look for; interview formats in 2026

### Takeaway
Evidence is thin and mostly secondary. Entry-level postings generally do not require certifications (Indeed taxonomy). Recruiters weigh demonstrable projects, internships and communication. Interviews in 2026 are moving from pure LeetCode towards practical, repo-based exercises (extending existing code, debugging, building a feature), often with AI allowed and an obligation to explain AI-assisted decisions. Big Tech has changed less than startups.

### Cited Findings
- Indeed's experience taxonomy: entry level (0–1 years) has "additional certifications not required"; mid and senior levels have "sometimes required." — [Indeed Hiring Lab](https://hiringlab.indeed.com/2026/07/23/the-labor-market-is-tilting-toward-seniority/)
- Big Tech is not changing its interview process much, but startups are. — [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/how-genai-changes-tech-hiring)
- Google reportedly replaced one traditional technical interview with an open-ended engineering-problem session for earlier-career candidates, as an AI-assisted coding interview format. — [Univ. of Miami career blog, 14 May 2026](https://customcareer.miami.edu/blog/2026/05/14/googles-ai-assisted-coding-interview-2026-guide/)
- Typical 2026 junior loop (secondary, blog): 60–90 min live coding that extends an existing repo, debugs a broken file or builds one feature end to end; AI tools usually allowed. — [DEV Community](https://dev.to/pickuma/getting-hired-as-a-junior-engineer-in-2026-what-actually-changed-with-ai-1o15)
- Generative AI lets candidates ace LeetCode rounds without the underlying skills. — [Built In](https://builtin.com/articles/leetcode-replacement)
- Some argue LeetCode-style rounds are back as "the best way" to interview. Views conflict. — [Level Up Coding](https://levelup.gitconnected.com/leetcode-interviews-are-now-the-best-way-to-interview-swe-again-05b1c3ea2b49)
- Changes are "not much and a whole lot" depending on the company. — [interviewing.io](https://interviewing.io/blog/how-is-ai-changing-interview-processes-not-much-and-a-whole-lot)
- Brazil: language proficiency and behavioural skills (communication, continuous learning, systems thinking) raise pay. — [O Hoje / Robert Half 2027](https://ohoje.com/2026/11/22/profissionais-de-ti-podem-ganhar-ate-r-282-mil-por-mes-em-2027-aponta-guia-salarial/)
- Brazil: communication is the most-cited soft skill in postings (21%). — [Descomplica / Inteli+WKS](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)

### Inferences
- **Certifications:**
  - Treat PCEP/PCAP (Python Institute) as optional confidence builders with low hiring signal.
  - A cloud fundamentals cert (e.g., AWS Cloud Practitioner) or a Google Data Analytics certificate helps mainly with automated CV filters and public-sector or consulting employers. It never substitutes for projects.
- **Portfolio that works in 2026:**
  - 2–4 finished, deployed projects with clean READMEs, tests, type hints, CI (GitHub Actions), a Dockerfile and a short write-up of decisions, including how AI was used and what was rejected.
  - At least one project on real Brazilian public data (IBGE, Portal da Transparência, dados.gov.br). This aligns with Brasília public-sector employers.
- **Interview prep:**
  - Practice reading and extending unfamiliar repos, debugging, explaining trade-offs, and SQL exercises.
  - Keep a moderate amount of data-structures/algorithms practice (arrays, hash maps, two pointers, recursion) for Big Tech and bank processes.

### Gaps
- No primary 2026 data was found on recruiter preferences: certifications vs portfolio, or GitHub weighting.
- No data on how Brazilian companies (Gupy-based processes, banks, Nubank, Itaú, public-sector selections) format Python technical tests in 2026.
- Unverified secondary claims ("64% of companies ban AI in interviews", "80% of candidates used LLMs on take-homes") are excluded for lack of a primary source.

---

## 7. Future outlook 2026–2030: Python 3.13/3.14/3.15, no-GIL, JIT, Python as "language of AI", Rust interplay

### Takeaway
CPython is becoming faster and more parallel:
- Python 3.14 (Oct 2025): free-threaded (no-GIL) builds are officially supported but opt-in; the JIT is experimental and off by default.
- Python 3.15: adds a free-threaded stable ABI, lazy imports and a faster JIT.

The performance-critical ecosystem is increasingly Rust underneath (uv, ruff, Polars), and AI agents favour typed, verifiable code. Python's long-term role is "the glue and orchestration language of data and AI." Skills that will age well: typing, testing, concurrency basics, and understanding the tooling rather than memorising syntax.

### Cited Findings
- **Python 3.14** (released 7 Oct 2025):
  - PEP 779: the free-threaded build is officially supported but must be explicitly selected (e.g., `python3.14t`).
  - The JIT ships in Windows and macOS binaries, is disabled by default (enable with `PYTHON_JIT=1`), and is not available in the free-threaded build.
  - Sources: [python.org 3.14.0](https://python.org/downloads/release/python-3140); [The Register, 8 Oct 2025](https://www.theregister.com/2025/10/08/python_314_released_with_cautious/); [What's New in 3.14](https://docs.python.org/3/whatsnew/3.14.html)
  - Other 3.14 features: template string literals (t-strings), deferred annotations, subinterpreters. — [Socket](https://www.socket.dev/blog/python-3-14-released)
- **Python 3.15 beta** (via search summary of secondary coverage; check against the official What's New):
  - Stable ABI for free-threaded CPython; lazy imports; zero-overhead sampling profiler; UTF-8 as default encoding.
  - Faster JIT: about 8–9% mean speedup on x86-64 Linux and 12–13% on Apple silicon, but some code runs up to 15% slower.
  - Source: [InfoWorld (3.14 features overview)](https://www.infoworld.com/article/3975624/the-best-new-features-and-fixes-in-python-3-14.html)
  - In late 2025 it was undecided whether free-threading would become the default in 3.15; ecosystem readiness is the key factor. — [@IT](https://atmarkit.itmedia.co.jp/ait/articles/2510/09/news014.html)
- **Python and AI:**
  - Nearly half of new AI projects on GitHub were primarily Python as of Aug 2025. — [GitHub blog](https://github.blog/news-insights/octoverse/what-the-fastest-growing-tools-reveal-about-how-software-is-being-built/)
  - In 2026, Python added 3.23M monthly contributors (+118%). — [Octoverse 2026](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
  - Fastest-growing open-source repos in 2026 are AI-agent tooling (claude-code, codex, opencode, awesome-mcp-servers, llama.cpp, vLLM). — [Octoverse 2026](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
- **Typed languages:**
  - TypeScript leads among agent-signal repos (35% vs 24%). — [Octoverse 2026](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
  - Agent users tend to choose languages that are easier to verify. — [@IT on Octoverse 2026](https://atmarkit.itmedia.co.jp/ait/articles/2610/31/news006.html)
- **Rust:**
  - Fastest-growing top language on GitHub (+162% year over year to Sep 2026). — [Octoverse 2026](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
  - Rust reached #12 in SO 2026 usage. — [SO blog](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)
  - Python tools written in Rust: uv — [Astral](https://docs.astral.sh/uv/); ruff — [Astral](https://docs.astral.sh/ruff/); Polars — [pola.rs](https://pola.rs/)
- **WEF to 2030:** AI and big data is the fastest-growing skill; programming and technological literacy separate growing jobs from declining ones. — [WEF](https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/)

### Inferences
- **Through 2030**, expect Python to remain the dominant orchestration language for data and AI work: notebooks to pipelines, model serving, LLM apps and agents. Heavy computation will keep moving to Rust, C++ and CUDA underneath.
- **Learn typed, tested Python** (type hints, Pydantic, mypy/pyright). AI agents and teams both favour verifiable code. This also bridges to TypeScript and Rust later.
- **Concurrency literacy** (threads vs processes vs asyncio; what the GIL is) becomes more relevant as free-threading matures. This is an intermediate topic, not a beginner one.
- **Learning Rust or Mojo as a beginner is not a priority.** Awareness is enough; Rust is a sensible optional second language after 2+ years.

### Gaps
- Not confirmed in this session: whether Python 3.15 final was released by Dec 2026, and whether free-threading became the default.
- No reliable data was found on Mojo adoption or job demand.
- No quantitative skill forecasts to 2030 specific to Python were found.

---

## 8. Synthesis: what to learn, in what order, and why (beginner at a Brazilian university, e.g., Brasília)

### Takeaway
Optimise for the realistic entry door: an **estágio in data/BI or Python automation**, often in Brasília's public sector, banks or gov-tech suppliers. Then branch into data engineering, AI/LLM engineering or backend. Fundamentals and verification skills come first, because AI agents now write most first drafts and employers hire for judgement. SQL and English run in parallel with Python from the start.

### Cited Findings (key evidence driving the order)
- **Python + SQL are the baseline:**
  - Python #1 in IEEE Jobs 2025 — [i-programmer](https://i-programmer.info/news/99-professional/18338-python-supreme-in-era-of-ai.html)
  - SQL #2 in SO 2026 at 58% — [SO blog](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)
  - SQL in more than 50% of data-engineering postings — [moderndataengineering.dev](https://moderndataengineering.dev/docs/career/skills-in-demand)
- **Entry doors:**
  - In Brazil, internships are 39% of entries into tech, and 31% of postings are junior — [Descomplica / Inteli+WKS](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)
  - Data & BI analyst is an in-demand role — [O Hoje / Robert Half 2027](https://ohoje.com/2026/11/22/profissionais-de-ti-podem-ganhar-ate-r-282-mil-por-mes-em-2027-aponta-guia-salarial/)
- **Juniors are squeezed by AI:**
  - Entry-level is 4.5% of US software postings — [Indeed](https://hiringlab.indeed.com/2026/07/23/the-labor-market-is-tilting-toward-seniority/)
  - Employment of 22–25-year-olds in highly AI-exposed jobs is about 19% below trend — [Stanford DEL](https://digitaleconomy.stanford.edu/news/canariesaug26/)
  - More than 40% of PRs start from an agent — [Octoverse 2026](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
- **English and AI premia:**
  - English-requiring postings: 46.2% in the R$5–10k band vs 22.3% — [Descomplica](https://descomplica.com.br/blog/vagas-junior-tecnologia-ia-ingles-salario-2/)
  - 41% of employers pay more for generative-AI experience — [O Hoje](https://ohoje.com/2026/11/22/profissionais-de-ti-podem-ganhar-ate-r-282-mil-por-mes-em-2027-aponta-guia-salarial/)
- **Tool adoption** (pandas 80%, pytest 53% with 36% not testing, FastAPI 38%, PostgreSQL 49%, containers 53%) — [JetBrains/PSF 2024](https://lp.jetbrains.com/python-developers-survey-2024/)

### Inferences: prioritized learning order
Timing assumes about 10–15 h/week alongside university. This is synthesis.

0. **Throughout: technical English and an "AI as tutor, not autopilot" discipline.** Read the docs in English. Write READMEs in English (or bilingual). Use AI to explain and review, but write the code yourself first in phase 1.
   - *Why:* the English pay premium; USD remote work; 93% of developers require verification of AI output.
1. **Months 0–3: Python fundamentals and computational thinking.**
   - Content: types, control flow, functions, data structures (list/dict/set/tuple), strings, files and CSV/JSON, exceptions, modules and packages, venv/uv, basic OOP, comprehensions.
   - Practice: reading tracebacks and using a debugger; small algorithm exercises.
   - *Why:* everything else depends on it, and verifying AI code requires it.
2. **Months 1–4, in parallel: Git/GitHub + terminal (Linux/WSL) + VS Code.** Commit every exercise.
   - *Why:* assumed in every posting; it is your portfolio channel.
3. **Months 2–6: SQL**, from SELECT through joins, GROUP BY and window functions, on PostgreSQL/SQLite. Add basic data modelling.
   - *Why:* co-equal with Python in postings; the core of data/BI internships in Brasília and banks.
4. **Months 4–8: the data analysis stack.**
   - Tools: pandas, NumPy, matplotlib/seaborn or plotly, Jupyter; basic statistics; Power BI (or Looker Studio).
   - Project: one end-to-end analysis on Brazilian public data.
   - *Why:* pandas 80% / NumPy 75% adoption; data & BI analyst is in demand; it is the most accessible estágio route.
5. **Months 6–10: professional-quality Python.**
   - Tools: pytest, type hints with mypy or pyright, ruff, uv project layout, logging, the `requests`/`httpx` library for APIs, and automation scripts (Excel/CSV, web APIs, scheduled tasks).
   - *Why:* cheap differentiators; 36% of Python users don't test; agents favour verifiable code.
6. **Months 9–14: building APIs and shipping.**
   - Tools: FastAPI + Pydantic (or Django if aiming at web/backend), Docker, GitHub Actions CI, deploying one app to a cloud free tier, AWS fundamentals.
   - *Why:* FastAPI 38% / Django 35%; containers 53%; AWS among the top posting skills.
7. **Months 12–18: AI engineering layer.**
   - Content: calling LLM APIs (OpenAI/Anthropic), structured outputs, RAG (embeddings, chunking, pgvector or similar), tool calling and MCP basics, simple evals and cost awareness.
   - Practice: using coding agents such as Claude Code or Copilot effectively, with review.
   - Add ML basics with scikit-learn before any PyTorch.
   - *Why:* AI-titled jobs drive the rebound; AI mentions double the share of postings above R$10k; 41% of Brazilian employers pay a generative-AI premium.
8. **From month 18: choose a specialisation.**
   - (a) Data engineering: Airflow, dbt, Spark or Polars, cloud warehouses.
   - (b) AI/LLM engineering: agents, evals, observability, PyTorch and Hugging Face.
   - (c) Backend: Django/FastAPI depth, async, system design.
   - (d) Security or automation.
   - Pick based on what your internship exposes you to.
9. **Ongoing career actions:**
   - Apply for estágios from about the 2nd–3rd semester: federal bodies, Dataprev, Serpro, banks, gov-tech suppliers.
   - Build 2–4 polished, deployed and tested projects, each with a short decision log covering AI use.
   - Practise explaining code; do moderate algorithm (LeetCode-style) practice for bank and Big Tech processes.
   - Certifications are optional and low priority (maybe AWS Cloud Practitioner or a data-analytics certificate later). Never pursue them at the expense of projects.
10. **Deprioritise for a beginner:** memorising framework-specific APIs (LangChain etc.), Mojo/Rust, deep ML theory before data fundamentals, and multiple web frameworks at once.

### Gaps
- The timeline is an inference, not empirically validated.
- Brazilian per-level salary data for Python and data juniors is weak; the bands above are rough.
- No source quantified which first job (data analyst vs backend vs automation) leads to the best 2030 outcomes.
