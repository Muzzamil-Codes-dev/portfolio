import type { LucideIcon } from "lucide-react";
import { Bot, FlaskConical, Server, Users } from "lucide-react";

/* All site copy lives here. Every claim is checked against the verified
   profile; keep metric context when editing. */

export const profile = {
  name: "Muzzamil Rasully",
  role: "Financial Data Analyst · Société Générale · London",
  location: "London",
  headline: "I build AI systems with the teams who use them.",
  intro: "At Ginseng, I built AI systems that cut manual processing time by 30%. My 300-case evaluation suite caught 14 critical regressions before staging, including five hallucinations.",
  background: "I work with clients from discovery through deployment, building APIs, interfaces and tests for reliability and security. Today I’m a Financial Data Analyst at Société Générale in London, building AI agents for front- and middle-office teams.",
  about:
    "Most of my work sits between a model and the people using it. I talk to the team that will use the system, design the API, decide what gets retrieved, validate what comes back and write the tests that stop a bad prompt change from reaching staging. I have a BSc in Mathematics from Queen Mary University of London.",
  cvHref: undefined as string | undefined,
};

export const socials = {
  email: "Rasully.m1@gmail.com",
  github: "https://github.com/Muzzamil-Codes-dev",
  linkedin: "https://www.linkedin.com/in/muzzamil-rasully-0989191a0/",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
] as const;

export type Tile = { title: string; body: string; icon: LucideIcon };

export const aboutTiles: Tile[] = [
  {
    title: "LLM backends",
    body: "FastAPI services with PostgreSQL, background queues and retries, deployed on AWS.",
    icon: Server,
  },
  {
    title: "Agents",
    body: "LangGraph pipelines with supervisor checks and human approval before anything is final.",
    icon: Bot,
  },
  {
    title: "Working with clients",
    body: "Discovery with the people who will use the system, plain-language write-ups of trade-offs, and saying so when AI isn't the right fix.",
    icon: Users,
  },
  {
    title: "Evaluation & CI",
    body: "Regression suites in GitHub Actions that block a release when schema validity, classification or critical-regression checks fail.",
    icon: FlaskConical,
  },
];

export type Capability = { n: string; title: string; body: string; tools: string[] };

export const capabilities: Capability[] = [
  {
    "n": "01",
    "title": "Client delivery",
    "body": "I work with users to map a workflow, agree on success criteria and turn feedback into changes to the product.",
    "tools": [
      "Discovery",
      "Prototyping",
      "React",
      "TypeScript"
    ]
  },
  {
    "n": "02",
    "title": "AI agents & APIs",
    "body": "I build Python services that coordinate tool calls, validate structured output and pause for human approval.",
    "tools": [
      "LangGraph",
      "FastAPI",
      "Pydantic",
      "MCP"
    ]
  },
  {
    "n": "03",
    "title": "Retrieval & ML",
    "body": "I compare search and machine learning models against simple baselines, then investigate the cases they miss.",
    "tools": [
      "FAISS",
      "BM25",
      "scikit-learn",
      "LightGBM"
    ]
  },
  {
    "n": "04",
    "title": "Evals & deployment",
    "body": "I test prompts and models against labelled cases, block regressions in CI and trace failed runs.",
    "tools": [
      "pytest",
      "GitHub Actions",
      "OpenTelemetry",
      "AWS"
    ]
  }
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  result: string;
  highlight: string;
  evaluation: string;
  limitation: string;
  implementation: [string, string][];
  tech: string[];
  github?: string;
  badge?: "Private repo" | "Client work" | "Coursework";
};

export const featuredProjects: Project[] = [
  {
    slug: "contract-rag",
    title: "Contract Intelligence RAG",
    summary: "I built a contract search API that returns the supporting clause with each answer. If it can’t verify a claim, it withholds the answer.",
    highlight: "88.2% correct on held-out contracts",
    result: "An LLM grader marked 45 of 51 answers correct across five held-out contracts. Citation precision was 100% on that set.",
    evaluation: "I measured retrieval separately from answer quality. Recall@5 was 93.5%. The pipeline checks that quotes and numbers match the source before returning an answer.",
    limitation: "High retrieval scores also appeared on unanswerable questions. I replaced the score cutoff with evidence checks and used SQL for questions spanning many contracts.",
    implementation: [["Python", "FastAPI serves requests. LangGraph coordinates retrieval, generation and validation."], ["Search", "BM25 matches terms and FAISS searches BGE embeddings."], ["Data", "PyMuPDF extracts clauses. SQL stores a searchable contract register."]],
    tech: ["Python", "FastAPI", "LangGraph", "FAISS", "BM25", "SQL"],
    badge: "Private repo",
  },
  {
    slug: "bug-triage",
    title: "Agentic Bug Triage",
    summary: "I built a multi-agent workflow that investigates bug reports, proposes severity and next steps, then pauses for a reviewer to approve or revise the triage.",
    highlight: "13 s to 0.5 s for repeat triage",
    result: "Caching cut repeat triage time from about 13 seconds to 0.5 seconds. The private version classified severity correctly in 88% of 25 labelled cases.",
    evaluation: "The evaluator checks grounding, completeness, consistency, severity policy and whether the proposed actions are useful. Failed checks trigger up to five revisions per review round.",
    limitation: "The severity sample is small. The 36 automated tests cover 99% of backend lines using a simulated LLM, so they measure code coverage separately from live model quality.",
    implementation: [["Python", "LangGraph plans parallel investigations. FastAPI and Pydantic validate requests and responses."], ["Review", "SQLite saves checkpoints. React and Vite power the human review interface."], ["Deployment", "I used an Amazon ECS sandbox on AWS to reproduce bugs and OpenTelemetry to trace the private workflow."]],
    tech: ["Python", "LangGraph", "FastAPI", "Pydantic", "React", "SQLite"],
    github: "https://github.com/Muzzamil-Codes-dev/Bug-Triage",
  },
  {
    slug: "nq-retrieval-rag",
    title: "Retrieval & RAG on Natural Questions",
    summary: "I built a question-answering pipeline and tested whether semantic search and reranking could retrieve better evidence than keyword matching alone.",
    highlight: "93.8% Recall@1 across 871 queries",
    result: "The top result contained the relevant passage for 93.8% of queries, up from 54.8% with TF-IDF.",
    evaluation: "I compared keyword, dense and hybrid retrieval on the same 871 Natural Questions queries, then reviewed missed passages.",
    limitation: "Expanding queries with Flan-T5 didn’t improve retrieval. Recall@1 measures the retrieved evidence, so it can’t establish whether the generated answer is correct.",
    implementation: [["Python", "scikit-learn supplies the TF-IDF baseline. Sentence Transformers encodes queries with MiniLM."], ["Retrieval", "FAISS finds candidates. Reciprocal rank fusion combines rankings before a cross-encoder reranks them."], ["Generation", "Flan-T5 generates answers from the retrieved passages."]],
    tech: ["Python", "FAISS", "MiniLM", "Cross-encoders", "TF-IDF", "Flan-T5"],
    github: "https://github.com/Muzzamil-Codes-dev/nlp-retrieval-rag-coursework",
    badge: "Coursework",
  },
  {
    slug: "finsight-ai",
    title: "FinSight AI",
    summary: "I built a research dashboard to test whether machine learning could outperform momentum and reversal strategies across seven US stocks.",
    highlight: "9 ML approaches · 148 test periods",
    result: "In the historical backtest, the ensemble returned 35.93% after trading costs, compared with 22.10% for reversal and −12.34% for momentum.",
    evaluation: "I compared nine ML approaches with both baselines over 148 periods. Each strategy traded at the next open, held for five sessions and paid 0.10% per dollar traded.",
    limitation: "The 95% confidence intervals for both return differences included zero. The study couldn’t establish a reliable edge, and the fixed seven-stock sample limits how far the results generalise.",
    implementation: [["Python", "I built the backtest and used block bootstrapping to estimate uncertainty in the return differences."], ["Model evals", "A separate walk-forward study compared logistic regression, random forests and LightGBM using macro F1 and probability quality."], ["Dashboard", "FastAPI serves the research results to a React and TypeScript interface built with Tailwind CSS and TradingView Lightweight Charts."]],
    tech: ["Python", "LightGBM", "FastAPI", "React", "TypeScript", "Tailwind CSS"],
    badge: "Private repo",
  },
];

export type ExperienceItem = { role: string; company: string; dates: string; highlights?: { outcome: string; detail: string }[]; bullets: string[] };

export const experience: ExperienceItem[] = [
  {
    role: "Financial Data Analyst",
    company: "Société Générale",
    dates: "Present",
    bullets: [
      "Work directly with clients and partner with front- and middle-office teams to analyse companies, profit and loss (P&L) and the sales portfolio.",
      "Build AI agents and automation tools to handle repetitive tasks in the teams’ existing workflows.",
      "Produce 20 reports a month, including analysis of risk-weighted assets (RWA), sales pipelines and facilities across Payments and Cash Management (PCM) and Trade Finance.",
    ],
  },
  {
    role: "Founder",
    company: "Sharpmind",
    dates: "Jul 2026 – Present",
    bullets: [
      "Grew a tutoring business to more than 25 students. Built an AI assistant that handles about 70% of routine enquiries, scheduling and administration.",
      "Cut response times from 2–3 hours to under 10 minutes.",
    ],
  },
  {
    role: "AI Engineer",
    company: "Ginseng",
    dates: "Aug 2025 – Aug 2026",
    bullets: [
      "Worked with clients to define requirements and explain system limitations. Built and deployed Python services across six or more concurrent client workstreams.",
    ],
    highlights: [
      {
        outcome: "40% fewer production incidents",
        detail: "I built 300 evaluation cases for classification, extraction and summarisation using Pydantic Evals, LLM-as-a-judge scoring and Logfire tracing. GitHub Actions blocked 14 critical regressions before staging, including five hallucinations.",
      },
      {
        outcome: "30% less manual processing time",
        detail: "I built retrieval-augmented generation (RAG) pipelines on AWS across 100,000+ records. I tuned chunking, vector search and reranking to ground answers in client data users had permission to access.",
      },
      {
        outcome: "One assistant used by about 200 employees",
        detail: "As one of three engineers, I helped build an internal assistant that managed Jira tickets through MCP, took meeting notes and answered questions about uploaded documents.",
      },
      {
        outcome: "Six client portfolios adopted a shared reporting standard",
        detail: "I led a team of ten across business functions to agree on metric definitions and presented the standard to directors across all six portfolios.",
      },
    ],
  },
  {
    role: "Sales Manager",
    company: "Flatpay",
    dates: "Dec 2025 – Feb 2026",
    bullets: [
      "Sold payment technology to business owners, matching products to their workflows and explaining costs and technical trade-offs.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Xceedure Business Solutions",
    dates: "Mar 2025 – Aug 2025",
    bullets: [
      "Used Python and SQL to validate more than 30,000 records, reducing reporting inaccuracies by 15%.",
      "Built and cross-validated models with scikit-learn, XGBoost and LightGBM. Presented results in Power BI.",
    ],
  },
];

export const education = {
  degree: "BSc Mathematics, 2:1",
  school: "Queen Mary University of London",
  dates: "2022 – 2026",
};

export type StackGroup = "Languages" | "Backend" | "AI" | "Evaluation & CI" | "Data & Cloud" | "Front end";

export const stack: { name: string; group: StackGroup }[] = [
  { name: "Python", group: "Languages" },
  { name: "TypeScript", group: "Languages" },
  { name: "SQL", group: "Languages" },
  { name: "Java", group: "Languages" },
  { name: "C++", group: "Languages" },
  { name: "FastAPI", group: "Backend" },
  { name: "REST APIs", group: "Backend" },
  { name: "GraphQL", group: "Backend" },
  { name: "Webhooks", group: "Backend" },
  { name: "Pydantic", group: "Backend" },
  { name: "PostgreSQL", group: "Backend" },
  { name: "SQLite", group: "Backend" },
  { name: "Docker", group: "Backend" },
  { name: "GitHub Actions", group: "Evaluation & CI" },
  { name: "pytest", group: "Evaluation & CI" },
  { name: "Pydantic Evals", group: "Evaluation & CI" },
  { name: "Logfire", group: "Evaluation & CI" },
  { name: "Drift monitoring", group: "Evaluation & CI" },
  { name: "LLM-as-a-judge", group: "Evaluation & CI" },
  { name: "Regression testing", group: "Evaluation & CI" },
  { name: "OpenTelemetry", group: "Evaluation & CI" },
  { name: "MCP", group: "AI" },
  { name: "Amazon ECS", group: "Data & Cloud" },
  { name: "LightGBM", group: "Data & Cloud" },
  { name: "SHAP", group: "Data & Cloud" },
  { name: "LangGraph", group: "AI" },
  { name: "LangChain", group: "AI" },
  { name: "LangSmith", group: "AI" },
  { name: "Claude API", group: "AI" },
  { name: "OpenAI API", group: "AI" },
  { name: "Grok", group: "AI" },
  { name: "PyTorch", group: "AI" },
  { name: "FAISS", group: "AI" },
  { name: "AWS", group: "Data & Cloud" },
  { name: "Databricks", group: "Data & Cloud" },
  { name: "pandas", group: "Data & Cloud" },
  { name: "scikit-learn", group: "Data & Cloud" },
  { name: "React", group: "Front end" },
  { name: "Next.js", group: "Front end" },
  { name: "Tailwind CSS", group: "Front end" },
  { name: "Vite", group: "Front end" },
];
