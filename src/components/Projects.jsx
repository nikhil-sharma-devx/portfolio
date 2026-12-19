import { FiDatabase, FiGithub, FiHeart, FiSmartphone, FiFileText, FiBriefcase } from 'react-icons/fi'

const GH = 'https://github.com/nikhil-sharma-devx'

const more = [
  {
    icon: <FiHeart />,
    title: 'RNDA: Naturopathy Doctors Association Platform',
    date: 'December 2026',
    desc: 'Membership, payment and verification platform for the Rajasthan Naturopathy Doctors Association, built first in Python and re-implemented in TypeScript as a drop-in API.',
    points: [
      'FastAPI + Supabase (Auth, RLS, Storage) and a Fastify + MySQL/Postgres re-implementation serving the same /api/v1 contract',
      'TOTP 2FA, audit log, role-based admin permissions, PDF certificates and public QR verification',
      'Encrypted backups, mail retry queue, CodeQL and gitleaks in CI, deployed on Hostinger',
    ],
    tags: ['FastAPI', 'Fastify', 'React', 'TypeScript', 'Supabase'],
    link: GH + '/Naturopathy-WebApp',
  },
  {
    icon: <FiSmartphone />,
    title: 'Finora: Offline-first Expense Tracker',
    date: 'November to December 2026',
    desc: 'Android expense tracker with Supabase sync, built on Expo and released through multiple Play Store builds.',
    points: [
      'Statement import (CSV, Excel, PDF) for major Indian banks, budgets, goals, loans, EMIs and recurring transactions',
      'Offline-first SQLite storage with Supabase sync, app lock and optional bring-your-own Gemini key',
    ],
    tags: ['Expo', 'React Native', 'SQLite', 'Supabase', 'Gemini'],
    link: GH + '/Finora',
  },
  {
    icon: <FiFileText />,
    title: 'RepoDocs: Code Summariser',
    date: 'November 2026',
    desc: 'Paste a public GitHub repo URL and get generated documentation, architecture diagrams and a grounded chat with line-level citations.',
    points: [
      'Mermaid diagrams built from the real import graph using tree-sitter',
      'Prompt-injection guardrails, LLM observability and a retrieval eval suite that gates CI',
    ],
    tags: ['FastAPI', 'React', 'tree-sitter', 'Postgres', 'Gemini'],
    link: GH + '/code-summariser-backend',
  },
  {
    icon: <FiBriefcase />,
    title: 'JobSwipe: Local-first Job Search',
    date: 'December 2026',
    desc: 'Private tool to swipe through openings from Greenhouse, Lever and Ashby, track applications and tailor resumes with optional AI.',
    points: [
      'Drafts cover letters and recruiter emails and prefills forms, never auto-submits',
      'Works with Gemini, Groq, OpenRouter or local Ollama',
    ],
    tags: ['Node.js', 'LLMs', 'Docker'],
    link: null,
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="reveal">
          <div className="section-label"><span className="line" /> 🚀 Projects</div>
          <h2 className="section-title">Personal Projects</h2>
        </div>
        <div className="featured-project reveal">
          <div className="fp-glow" />
          <div className="fp-badge">Personal Project</div>
          <div className="fp-date">June 2026 to Present</div>
          <div className="fp-header">
            <div className="project-icon fp-icon"><FiDatabase /></div>
            <div>
              <h3>Vectrix: Natural Language to SQL using RAG</h3>
              <p className="fp-hook">
                Built a production grade RAG system that converts natural language
                into accurate SQL queries in real time.
              </p>
            </div>
          </div>
          <p className="fp-desc">
            Built a production grade NL2SQL system that converts natural language
            queries into SQL using Retrieval Augmented Generation (RAG).
            Demonstrates ability to build scalable, production ready AI systems
            integrating LLMs with structured data.
          </p>
          <ul className="fp-highlights">
            <li>Designed modular architecture with SOLID principles and CQRS pattern</li>
            <li>Implemented semantic retrieval with embeddings and cross-encoder re-ranking</li>
            <li>Built query rewriting and expansion pipeline for improved accuracy</li>
            <li>Enabled real-time streaming responses using async APIs</li>
            <li>Optimized performance with semantic caching, dynamic TTL, and connection pooling</li>
            <li>Developed analytics and feedback system for continuous improvement</li>
            <li>Added schema-grounded validation, answer trust signals, audit log and per-user query limits</li>
            <li>Supports Anthropic and Gemini providers, multi-connection schemas and scheduled queries and alerts</li>
          </ul>
          <div className="fp-impact">
            <strong>💡 Impact:</strong> Demonstrates ability to build scalable,
            production ready AI systems integrating LLMs with structured data.
          </div>
          <div className="fp-footer">
            <div className="pc-tags">
              <span className="tag">Python</span>
              <span className="tag">FastAPI</span>
              <span className="tag">RAG</span>
              <span className="tag">LLMs</span>
              <span className="tag">SQL</span>
              <span className="tag">PostgreSQL</span>
              <span className="tag">React</span>
              <span className="tag">Qdrant</span>
            </div>
            <div className="pc-actions">
              <a href={GH + '/Nl2SQL-Backend'} target="_blank" rel="noreferrer" className="pc-btn">
                <FiGithub /> GitHub
              </a>
            </div>
          </div>
        </div>
        <div className="projects-grid-new reveal" style={{ marginTop: 24 }}>
          {more.map((p) => (
            <div className="project-card-new" key={p.title}>
              <div className="pc-top">
                <div className="project-icon">{p.icon}</div>
                <span className="fp-date" style={{ margin: 0 }}>{p.date}</span>
              </div>
              <h3>{p.title}</h3>
              <p className="pc-desc">{p.desc}</p>
              <ul className="pc-highlights">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <div className="pc-tags">
                {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
              {p.link && (
                <div className="pc-actions">
                  <a href={p.link} target="_blank" rel="noreferrer" className="pc-btn">
                    <FiGithub /> GitHub
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
