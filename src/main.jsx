import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Database,
  BarChart3, BrainCircuit, FileSpreadsheet, Code2, Menu, X,
  Star, GitFork, ExternalLink, LoaderCircle, MapPin, Phone, GraduationCap, Award, Palette
} from "lucide-react";
import "./styles.css";

const GITHUB_USER = "YoussefSayed40";
const LINKEDIN_URL = "https://www.linkedin.com/in/youssef-sayed-saad-84ab72306/";
const CV_URL = "/Youssef_Sayed_Saad_CV.pdf";
const EMAIL = "youssefsayed2006m@gmail.com";
const WHATSAPP_URL = "https://wa.me/201147273385";
const PHONE_TEXT = "+20 114 727 3385";
const HIDDEN_REPOS = ["my-team", "youssef-portfolio", "customer-churn-prediction-and-analysis"];

const skills = [
  { icon: Code2, title: "Python", text: "My main language. I use it to clean data, explore it and train models." },
  { icon: Database, title: "SQL & PostgreSQL", text: "Querying, joins and aggregation to answer questions from tables." },
  { icon: BarChart3, title: "Data Analysis & EDA", text: "Pandas, NumPy, Matplotlib and Seaborn to find patterns and explain them." },
  { icon: BrainCircuit, title: "Machine Learning", text: "scikit-learn and XGBoost: training, comparing and evaluating models." },
  { icon: FileSpreadsheet, title: "Excel & Power BI", text: "Preparing data and building dashboards and reports." },
  { icon: Palette, title: "Figma & Flutter", text: "UI/UX design and app screens, from my graduation project." }
];

const doing = [
  "Clean messy data and explore it to find what matters",
  "Train and compare machine learning models, and measure them honestly",
  "Turn results into charts, reports and dashboards people can read",
  "Design app screens and user flows in Figma"
];

const featured = [
  {
    tag: "MACHINE LEARNING",
    title: "Customer Churn Prediction",
    text: "My end-to-end ML project on the Telco Customer Churn dataset (7,043 customers). I cleaned the data, explored it, engineered features, balanced the classes with SMOTE and compared Logistic Regression, Random Forest and XGBoost. XGBoost came out best with a ROC-AUC of 0.825 (0.84 in 5-fold cross-validation). I also wrote a training pipeline and a Flask API that returns a churn prediction for a customer.",
    tech: ["Python", "pandas", "scikit-learn", "XGBoost", "SMOTE", "Flask"],
    link: `https://github.com/${GITHUB_USER}/customer-churn-prediction-and-analysis`,
    linkText: "View on GitHub"
  },
  {
    tag: "GRADUATION PROJECT",
    title: "Senmar: AI House-Design App",
    text: "A web and mobile app idea where a user enters their land size and preferences and gets AI-generated house designs, a 3D view and a cost estimate, instead of waiting weeks for an engineering office. I worked in the UI/UX and mobile team: I designed the four core screens in Figma (property setup, design requirements, comparing alternatives, 3D view and export) and worked on the Flutter screens and user flows.",
    tech: ["Figma", "Flutter", "UI/UX"]
  },
  {
    tag: "DATA SCIENCE",
    title: "Titanic Survival Prediction",
    text: "A classic data science project: cleaning the passenger data, exploring what affected survival, preparing features and building a predictive model.",
    tech: ["Python", "pandas", "Matplotlib"]
  }
];

function App() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&direction=desc&per_page=100`)
      .then(async (res) => {
        if (!res.ok) throw new Error("GitHub API request failed");
        return res.json();
      })
      .then((data) => setRepos(data.filter((r) => !HIDDEN_REPOS.includes(r.name))))
      .catch(() => setError("Could not load more projects from GitHub right now."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <header className="nav">
        <a className="brand" href="#home">YS<span>.</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <a className="cv-link" href={CV_URL} download>CV <Download size={15}/></a>
          <a className="icon-link" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/></a>
          <a className="icon-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="dot"></span> DATA SCIENCE • MACHINE LEARNING</div>
            <p className="greet">Hi, my name is</p>
            <h1>Youssef Sayed.<br/><em>I work with data.</em></h1>
            <p className="hero-text">
              I'm a Computer and AI student and a DEPI Data Science graduate. I clean and
              explore data, build machine learning models and turn the results into something
              people can understand. I'm looking for a Data Science or ML internship.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#projects">See my projects <ArrowUpRight size={18}/></a>
              <a className="btn secondary" href={CV_URL} download>Download CV <Download size={17}/></a>
            </div>
            <div className="mini-stats">
              <div><strong><MapPin size={14}/> Cairo, Egypt</strong><span>Based in</span></div>
              <div><strong>Python</strong><span>Core language</span></div>
              <div><strong>2027</strong><span>Graduating</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="grid-bg"></div>
            <div className="orb orb-one"></div>
            <div className="orb orb-two"></div>
            <div className="data-card card-a"><span>DATA</span><b>→ INSIGHT</b></div>
            <div className="data-card card-b"><span>PYTHON</span><b>01</b></div>
            <div className="data-card card-c"><span>ROC-AUC</span><b>0.82</b></div>
            <div className="center-mark"><BarChart3 size={44}/></div>
          </div>
        </section>

        <section id="about" className="section about">
          <div className="section-label">01 / ABOUT</div>
          <div className="two-col">
            <h2>Curious about data.<br/><span>Serious about results.</span></h2>
            <div>
              <p>
                I'm in my final year at the Faculty of Computers and Artificial Intelligence,
                Minia National University, studying Data Science and AI. I also finished the
                Data Science track of the Digital Egypt Pioneers Initiative (DEPI).
              </p>
              <p>
                I work mostly in Python and SQL. I like the part of a project that most people
                skip: cleaning messy data and understanding it before touching a model. After
                that I train and compare models, and I check the results properly instead of
                trusting one number.
              </p>
              <p>What I can do for a team:</p>
              <ul className="do-list">
                {doing.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-label">02 / SKILLS</div>
          <div className="section-heading">
            <h2>Tools I use to <span>work with data.</span></h2>
          </div>
          <div className="skills-grid">
            {skills.map(({icon: Icon, title, text}) => (
              <article className="skill-card" key={title}>
                <div className="skill-icon"><Icon size={21}/></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects">
          <div className="section-label">03 / PROJECTS</div>
          <div className="section-heading project-heading">
            <div>
              <h2>Things I've built, <span>and what I did.</span></h2>
            </div>
            <a className="text-link" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={17}/></a>
          </div>

          <div className="featured-list">
            {featured.map((p) => (
              <article className="featured" key={p.title}>
                <span className="repo-type">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="tech">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                {p.link && <a className="repo-button" href={p.link} target="_blank" rel="noreferrer">{p.linkText} <ArrowUpRight size={16}/></a>}
              </article>
            ))}
          </div>

          {(loading || error || repos.length > 0) && (
            <h3 className="more-title">More on GitHub</h3>
          )}
          {loading && <div className="status"><LoaderCircle className="spin" size={20}/> Loading repositories...</div>}
          {error && <div className="status error">{error}</div>}

          <div className="projects-grid">
            {repos.map(repo => (
              <article className="project-card" key={repo.id}>
                <div className="project-top">
                  <span className="repo-type">REPOSITORY</span>
                  <a href={repo.html_url} target="_blank" rel="noreferrer" aria-label={`Open ${repo.name}`}><ExternalLink size={18}/></a>
                </div>
                <h3>{repo.name}</h3>
                <p>{repo.description || "A project by Youssef Sayed. Open the repository to explore the code."}</p>
                <div className="repo-meta">
                  <span>{repo.language || "Code"}</span>
                  <span><Star size={14}/> {repo.stargazers_count}</span>
                  <span><GitFork size={14}/> {repo.forks_count}</span>
                </div>
                <a className="repo-button" href={repo.html_url} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16}/></a>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-label">04 / EDUCATION & TRAINING</div>
          <div className="edu-grid">
            <article className="skill-card">
              <div className="skill-icon"><GraduationCap size={21}/></div>
              <h3>Minia National University</h3>
              <p>B.Sc. in Data Science and Artificial Intelligence, Faculty of Computers and Artificial Intelligence. Expected graduation: 2027.</p>
            </article>
            <article className="skill-card">
              <div className="skill-icon"><Award size={21}/></div>
              <h3>Digital Egypt Pioneers Initiative (DEPI)</h3>
              <p>Data Science track, completed Nov 2025 to Jul 2026. Python for data analysis, SQL, statistics and machine learning fundamentals.</p>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="section-label">05 / CONTACT</div>
          <h2>Let's talk about<br/><span>data and opportunities.</span></h2>
          <p className="contact-note"><MapPin size={15}/> Cairo, Egypt. Open to Data Science and ML internships, junior roles and freelance work.</p>
          <div className="contact-links">
            <a href={`mailto:${EMAIL}`}><Mail/> {EMAIL} <ArrowUpRight/></a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><Phone/> WhatsApp {PHONE_TEXT} <ArrowUpRight/></a>
            <a href={CV_URL} download><Download/> Download CV <ArrowUpRight/></a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a>
            <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Youssef Sayed</span>
        <span>Cairo, Egypt • Data Science</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
