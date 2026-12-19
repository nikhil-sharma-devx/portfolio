import { FiServer } from 'react-icons/fi'

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="reveal">
          <div className="section-label"><span className="line" /> Experience</div>
          <h2 className="section-title">Professional Experience</h2>
        </div>
        <div className="timeline">
          <div className="timeline-item reveal">
            <div className="tl-dot" />
            <div className="tl-date">September 2026 to Present</div>
            <div className="tl-card">
              <div className="tl-header">
                <div className="tl-icon"><FiServer /></div>
                <div>
                  <h3>Software Services Engineer (Data / GenAI)</h3>
                  <p className="tl-sub">Key Management Technologies (KMG)</p>
                </div>
              </div>
              <p className="tl-desc">Building insurance analytics and document intelligence products on Databricks and LangGraph.</p>
              <p className="tl-desc"><strong>InsureKEY: Insurance Analytics &amp; AI Application</strong></p>
              <ul>
                <li>Built InsureKEY from scratch: one FastAPI service to monitor Databricks pipeline runs, browse Unity Catalog tables and ask questions about the data in plain English</li>
                <li>Question answering runs on Databricks Genie with LangGraph tracking each conversation. Users get the answer, the SQL it ran and follow-ups, and large results go to Azure Blob as CSV</li>
                <li>Databricks calls use caching, retries and a circuit breaker. Generated SQL is read-only, access uses Azure AD roles, and the code has 320 pytest tests</li>
              </ul>
              <p className="tl-desc"><strong>KeyConnect AI Agents: Insurance Document Intelligence</strong></p>
              <ul>
                <li>Built the LangGraph pipeline that takes PDF, Excel, Word, image and ACORD submissions, classifies each document and extracts fields into Pydantic models</li>
                <li>Classification tries rules, then pgvector similarity, then an LLM as a last resort. Scanned pages get OCR, weak fields are flagged for review and ACORD output is checked against 205 schemas</li>
                <li>Runs entirely on PostgreSQL 16 + pgvector, including the message queue. All LLM calls (OpenAI, Anthropic, Google) go through one module with fallback and cost tracking, served over REST and an MCP server</li>
              </ul>
            </div>
          </div>
          <div className="timeline-item reveal">
            <div className="tl-dot" />
            <div className="tl-date">September 2025 to September 2026</div>
            <div className="tl-card">
              <div className="tl-header">
                <div className="tl-icon"><FiServer /></div>
                <div>
                  <h3>Trainee Engineer (Data / GenAI)</h3>
                  <p className="tl-sub">Key Management Technologies (KMG)</p>
                </div>
              </div>
              <p className="tl-desc">Worked on insurance data engineering on Databricks.</p>
              <p className="tl-desc"><strong>DataPulse: Insurance Data Platform on Databricks</strong></p>
              <ul>
                <li>Built a config-driven Databricks ingestion pipeline (Medallion, Unity Catalog) alongside Policy Ingestion</li>
                <li>Tuned PySpark jobs that process 100K+ records a day, reducing latency by 25%</li>
                <li>Added HazardHub hazard and risk data to property locations and connected Power BI to Databricks</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
