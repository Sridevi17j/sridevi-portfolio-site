import Image from "next/image";

const LINKS = {
  email: "sridevi17j@gmail.com",
  linkedin: "https://www.linkedin.com/in/sridevi-panneerselvam",
  github: "https://github.com/Sridevi17j",
  medium: "https://medium.com/@sridevi17j",
};

// The timeline axis runs from 2006 to the end of 2026. A bar covers whole
// calendar years: it starts at the first year listed and ends after the last.
const AXIS_START = 2006;
const AXIS_END = 2027;
const AXIS_TICKS = [2006, 2010, 2015, 2020, 2025];

type Span = {
  period: string;
  name: string;
  role: string;
  from: number;
  to: number;
  kind: "work" | "study" | "now";
};

const CAREER: Span[] = [
  { period: "2026 to now", name: "PiHive Technologies", role: "Founder", from: 2026, to: 2027, kind: "now" },
  { period: "2024 to 2026", name: "Go To Market", role: "AI Engineer", from: 2024, to: 2027, kind: "work" },
  { period: "2023 to 2024", name: "Tcare", role: "Machine Learning Engineer", from: 2023, to: 2025, kind: "work" },
  { period: "2023", name: "Codincity", role: "AI Consultant", from: 2023, to: 2024, kind: "work" },
  { period: "2022 to 2023", name: "iNeuron and Grroom", role: "Machine Learning Intern", from: 2022, to: 2024, kind: "work" },
  { period: "2017 to 2019", name: "Roever Engineering College", role: "M.E. Computer Science", from: 2017, to: 2020, kind: "study" },
  { period: "2015 to 2017", name: "HCL", role: "Technical Specialist", from: 2015, to: 2018, kind: "work" },
  { period: "2010 to 2015", name: "IBM India Pvt Ltd", role: "Middleware Engineer", from: 2010, to: 2016, kind: "work" },
  { period: "2006 to 2010", name: "Tagore Engineering College", role: "B.E. Computer Science", from: 2006, to: 2011, kind: "study" },
];

const EXPERTISE = [
  "Generative AI",
  "RAG",
  "MCP",
  "Agentic AI",
  "LangGraph",
  "CrewAI",
  "Inference optimization",
  "Multi-agent workflows",
];

const pct = (year: number) => ((year - AXIS_START) / (AXIS_END - AXIS_START)) * 100;

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="hero">
        <div className="hero__inner">
          <h1 className="hero__name">
            <span className="hero__line">
              <span>Sridevi</span>
            </span>{" "}
            <span className="hero__line">
              <span>Panneerselvam</span>
            </span>
          </h1>
          <p className="hero__lede">
            I build AI products, autonomous agents and workflow automations.
          </p>
          <p className="hero__where">Founder of PiHive Technologies, Chennai, India</p>
          <nav className="hero__links" aria-label="Profiles and contact">
            <a href={LINKS.linkedin} rel="me noopener">LinkedIn</a>
            <a href={LINKS.github} rel="me noopener">GitHub</a>
            <a href={LINKS.medium} rel="me noopener">Medium</a>
            <a href={`mailto:${LINKS.email}`}>Email</a>
          </nav>
          <div className="hero__photo">
            <Image
              src="/sridevi.jpg"
              alt="Portrait of Sridevi Panneerselvam"
              width={800}
              height={800}
              sizes="(min-width: 56rem) 19rem, 12rem"
              preload
            />
          </div>
        </div>
      </header>

      <main id="main">
        <section className="block block--about" aria-labelledby="about">
          <h2 id="about" className="block__title">About</h2>
          <div className="block__body prose">
            <p>
              I am the founder of PiHive Technologies and an AI product builder. I build AI
              products, autonomous agents and workflow automations using LLMs, RAG, MCP and
              Python.
            </p>
            <p>
              My work includes building AI SaaS products, fine-tuning and deploying language
              models, creating private conversational agents, developing Python APIs and hosting
              AI applications on cloud platforms.
            </p>
            <p>
              I also write about AI engineering and run practical cohorts, webinars and live
              sessions.
            </p>
          </div>
        </section>

        <section className="block" aria-labelledby="products">
          <h2 id="products" className="block__title">Products</h2>
          <div className="block__body products">
            <article className="product product--lead">
              <h3>ProMarshal AI</h3>
              <p>Open-source AI executive assistant for project owners.</p>
            </article>
            <article className="product product--second">
              <h3>TutorMa</h3>
              <p>Voice-led AI tutor that teaches from a child&rsquo;s own books.</p>
            </article>
          </div>
        </section>

        <section className="block" aria-labelledby="experience">
          <h2 id="experience" className="block__title">Experience</h2>
          <div className="block__body">
            <p className="career__intro">
              Sixteen years of work, from enterprise middleware to AI agents. Each bar sits on one shared
              timeline, so you can see how the roles follow each other.
            </p>
            <div className="career">
              <div className="career__axis" aria-hidden="true">
                {AXIS_TICKS.map((year) => (
                  <span key={year} style={{ left: `${pct(year)}%` }}>
                    {year}
                  </span>
                ))}
              </div>
              <ol className="career__list">
                {CAREER.map((item) => (
                  <li key={item.name} className={`span span--${item.kind}`}>
                    <p className="span__period">{item.period}</p>
                    <p className="span__who">
                      <strong>{item.name}</strong>
                      <em>{item.role}</em>
                    </p>
                    <div className="span__track" aria-hidden="true">
                      <span
                        className="span__bar"
                        style={{
                          left: `${pct(item.from)}%`,
                          width: `${pct(item.to) - pct(item.from)}%`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="block" aria-labelledby="expertise">
          <h2 id="expertise" className="block__title">Expertise</h2>
          <ul className="block__body skills">
            {EXPERTISE.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section className="block" aria-labelledby="recognition">
          <h2 id="recognition" className="block__title">Recognition</h2>
          <div className="block__body prose">
            <h3 className="award__title">Silver Prize, Innovate.DTCC AI-Powered Hackathon</h3>
            <p className="award__meta">Cyber security, February 2025</p>
            <p>
              Co-developed Cyber Third Eye, a tool that calculates third-party cyber-risk scores.
              I built the Python backend and a Groq-powered LLM pipeline.
            </p>
          </div>
        </section>
      </main>

      <footer className="contact">
        <div className="contact__inner">
          <h2 className="contact__title">Work with me</h2>
          <a className="contact__mail" href={`mailto:${LINKS.email}`}>
            {LINKS.email}
          </a>
          <p className="contact__links">
            <a href={LINKS.linkedin} rel="me noopener">LinkedIn</a>
            <a href={LINKS.github} rel="me noopener">GitHub</a>
            <a href={LINKS.medium} rel="me noopener">Medium</a>
          </p>
          <p className="contact__where">Chennai, India</p>
        </div>
      </footer>
    </>
  );
}
