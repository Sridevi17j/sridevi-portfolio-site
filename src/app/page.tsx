import Image from "next/image";

const LINKS = {
  email: "sridevi17j@gmail.com",
  linkedin: "https://www.linkedin.com/in/sridevi-panneerselvam",
  github: "https://github.com/Sridevi17j",
  medium: "https://medium.com/@sridevi17j",
};

const NAV = [
  { href: "#about", label: "About" },
  { href: "#products", label: "Products" },
  { href: "#experience", label: "Experience" },
  { href: "#expertise", label: "Expertise" },
  { href: "#recognition", label: "Recognition" },
];

const STATS = [
  { value: "16 years", label: "in technology, from middleware to AI" },
  { value: "2 products", label: "ProMarshal AI and TutorMa" },
  { value: "Silver Prize", label: "Innovate.DTCC AI-Powered Hackathon, 2025" },
];

const PRODUCTS = [
  {
    name: "ProMarshal AI",
    tag: "Open source",
    text: "Open-source AI executive assistant for project owners.",
  },
  {
    name: "TutorMa",
    tag: "Voice-led",
    text: "Voice-led AI tutor that teaches from a child\u2019s own books.",
  },
];

const EXPERIENCE = [
  { period: "2026 to present", company: "PiHive Technologies", role: "Founder", current: true },
  { period: "2024 to 2026", company: "Go To Market", role: "AI Engineer" },
  { period: "2023 to 2024", company: "Tcare", role: "Machine Learning Engineer" },
  { period: "2023", company: "Codincity", role: "AI Consultant" },
  { period: "2022 to 2023", company: "iNeuron and Grroom", role: "Machine Learning Intern" },
  { period: "2015 to 2017", company: "HCL", role: "Technical Specialist" },
  { period: "2010 to 2015", company: "IBM India Pvt Ltd", role: "Middleware Engineer" },
];

const EDUCATION = [
  { degree: "M.E. Computer Science", school: "Roever Engineering College", period: "2017 to 2019" },
  { degree: "B.E. Computer Science", school: "Tagore Engineering College", period: "2006 to 2010" },
];

const EXPERTISE = [
  "Generative AI",
  "RAG",
  "MCP",
  "Agentic AI",
  "LangGraph",
  "CrewAI",
  "Inference Optimization",
  "Multi-Agent Workflows",
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="nav">
        <div className="wrap nav__inner">
          <a className="nav__brand" href="#top">
            Sridevi Panneerselvam
          </a>
          <nav aria-label="Primary" className="nav__links">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="btn btn--solid btn--small" href="#contact">
            Contact me
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero__inner">
            <div className="hero__copy">
              <p className="pill">Founder, PiHive Technologies</p>
              <h1 className="hero__title">
                Sridevi Panneerselvam, AI product builder
              </h1>
              <p className="hero__lead">
                I build AI products, autonomous agents and workflow automations using LLMs, RAG,
                MCP and Python. Based in Chennai, India.
              </p>
              <div className="hero__cta">
                <a className="btn btn--solid" href="#contact">
                  Get in touch
                </a>
                <a className="btn btn--ghost" href={LINKS.linkedin} rel="me noopener">
                  View LinkedIn
                </a>
              </div>
            </div>
            <div className="hero__media">
              <div className="hero__photo">
                <Image
                  src="/sridevi.jpg"
                  alt="Portrait of Sridevi Panneerselvam"
                  width={800}
                  height={800}
                  sizes="(min-width: 60rem) 24rem, 16rem"
                  preload
                />
              </div>
            </div>
          </div>
          <div className="wrap">
            <dl className="stats">
              {STATS.map((s) => (
                <div key={s.value} className="stats__item">
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-h">
          <div className="wrap split">
            <div>
              <h2 id="about-h" className="section__title">About</h2>
              <p className="section__sub">Building practical AI, and teaching others to do the same.</p>
            </div>
            <div className="prose">
              <p>
                I am the founder of PiHive Technologies and an AI product builder. I build AI
                products, autonomous agents and workflow automations using LLMs, RAG, MCP and
                Python.
              </p>
              <p>
                My experience includes building AI SaaS products, fine-tuning and deploying
                language models, creating private conversational agents, developing Python APIs
                and hosting AI applications on cloud platforms.
              </p>
              <p>
                I also write about AI engineering and run practical cohorts, webinars and live
                sessions.
              </p>
            </div>
          </div>
        </section>

        <section className="section section--tint" id="products" aria-labelledby="products-h">
          <div className="wrap">
            <h2 id="products-h" className="section__title">Current products</h2>
            <div className="cards">
              {PRODUCTS.map((p) => (
                <article key={p.name} className="card">
                  <span className="card__tag">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="exp-h">
          <div className="wrap">
            <h2 id="exp-h" className="section__title">Professional experience</h2>
            <p className="section__sub">
              A career spanning AI product development, machine learning, business analysis and
              enterprise infrastructure, from 2010 to today.
            </p>
            <ol className="timeline">
              {EXPERIENCE.map((e) => (
                <li key={e.company} className={e.current ? "timeline__item is-current" : "timeline__item"}>
                  <p className="timeline__period">{e.period}</p>
                  <h3>{e.company}</h3>
                  <p className="timeline__role">{e.role}</p>
                </li>
              ))}
            </ol>

            <h3 className="subhead">Education</h3>
            <div className="cards cards--compact">
              {EDUCATION.map((e) => (
                <article key={e.degree} className="card card--plain">
                  <h3>{e.degree}</h3>
                  <p>{e.school}</p>
                  <p className="card__meta">{e.period}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--tint" id="expertise" aria-labelledby="skills-h">
          <div className="wrap">
            <h2 id="skills-h" className="section__title">Areas of expertise</h2>
            <ul className="chips">
              {EXPERTISE.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="recognition" aria-labelledby="rec-h">
          <div className="wrap">
            <h2 id="rec-h" className="section__title">Selected recognition</h2>
            <article className="award">
              <p className="award__meta">Cyber security, February 2025</p>
              <h3>Silver Prize, Innovate.DTCC AI-Powered Hackathon</h3>
              <p>
                Co-developed Cyber Third Eye, a tool that calculates third-party cyber-risk
                scores. I built the Python backend and a Groq-powered LLM pipeline.
              </p>
            </article>
          </div>
        </section>

        <section className="cta" id="contact" aria-labelledby="contact-h">
          <div className="wrap cta__inner">
            <h2 id="contact-h">Let&rsquo;s build something together</h2>
            <p>
              For AI products, agents, training cohorts or speaking, write to me or connect on
              LinkedIn.
            </p>
            <div className="hero__cta">
              <a className="btn btn--light" href={`mailto:${LINKS.email}`}>
                {LINKS.email}
              </a>
              <a className="btn btn--outline" href={LINKS.linkedin} rel="me noopener">
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <p>&copy; 2026 Sridevi Panneerselvam. Chennai, India.</p>
          <p className="footer__links">
            <a href={LINKS.linkedin} rel="me noopener">LinkedIn</a>
            <a href={LINKS.github} rel="me noopener">GitHub</a>
            <a href={LINKS.medium} rel="me noopener">Medium</a>
          </p>
        </div>
      </footer>
    </>
  );
}
