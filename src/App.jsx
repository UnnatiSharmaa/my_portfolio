import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Atom,
  BookOpen,
  Check,
  Code2,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Play,
  Send,
  Sparkles,
  Sun,
  Youtube,
  X,
} from "lucide-react";
import { aiInterests, portfolio, skillGroups } from "./data/portfolio.js";

const navigation = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Work", "work"],
  ["Creator", "creator"],
  ["Journey", "journey"],
  ["Contact", "contact"],
];

const socialItems = [
  { key: "email", label: "Email", icon: Mail },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin },
  { key: "github", label: "GitHub", icon: Github },
  { key: "youtube", label: "YouTube", icon: Youtube },
  { key: "instagram", label: "Instagram", icon: Instagram },
];

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}

function SocialLink({ item, compact = false }) {
  const Icon = item.icon;
  const href = item.key === "email"
    ? (portfolio.email ? `mailto:${portfolio.email}` : "")
    : portfolio.socials[item.key];

  if (!href) {
    return (
      <span className={`social-link unavailable ${compact ? "compact" : ""}`} aria-label={`${item.label} link not added yet`}>
        <Icon size={16} aria-hidden="true" />
        {!compact && <span>{item.label}</span>}
      </span>
    );
  }

  return (
    <a className={`social-link ${compact ? "compact" : ""}`} href={href} target={item.key === "email" ? undefined : "_blank"} rel={item.key === "email" ? undefined : "noreferrer"} aria-label={item.label}>
      <Icon size={16} aria-hidden="true" />
      {!compact && <span>{item.label}</span>}
    </a>
  );
}

function ProjectPreview({ type }) {
  return (
    <div className={`project-preview preview-${type}`} aria-hidden="true">
      <div className="preview-topbar">
        <span />
        <span />
        <span />
        <i>✳</i>
      </div>
      {type === "pulsefit" && (
        <div className="pulse-preview-content">
          <div className="preview-brand">PULSE<span>FIT</span></div>
          <div className="preview-copy">MAKE<br />YOUR MOVE.</div>
          <div className="preview-pill">EXPLORE MEMBERSHIP <ArrowRight size={10} /></div>
          <div className="preview-orbit"><span>✦</span></div>
          <div className="preview-number">01 — TRAIN</div>
        </div>
      )}
      {type === "results" && (
        <div className="results-preview-content">
          <div className="results-sidebar"><b>R.</b><span>⌂</span><span>▤</span><span>◷</span></div>
          <div className="results-main">
            <div className="results-kicker">ACADEMIC PORTAL</div>
            <strong>Results overview</strong>
            <div className="results-chart"><span /><span /><span /><span /><span /><span /></div>
            <div className="results-row"><i /><i /><i /></div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Reveal className="project-card" delay={index * 0.09}>
      <ProjectPreview type={project.preview} />
      <div className="project-body">
        <div className="project-title-line">
          <div>
            <p className="project-subtitle">{project.subtitle}</p>
            <h3>{project.title}</h3>
          </div>
          {project.demo ? (
            <a className="round-link" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} demo`}><ArrowUpRight size={18} /></a>
          ) : (
            <span className="round-link disabled" aria-label="Demo link not added"><ArrowUpRight size={18} /></span>
          )}
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-bottom">
          <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          <div className="project-links">
            {project.github ? <a href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> Code</a> : <span className="link-muted"><Github size={15} /> Add link</span>}
            {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Demo</a> : <span className="link-muted"><ExternalLink size={14} /> Add link</span>}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("unnati-theme") === "dark");
  const [showTop, setShowTop] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    localStorage.setItem("unnati-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const sectionIds = ["home", ...navigation.map((item) => item[1])];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -58% 0px", threshold: [0, 0.15, 0.4] },
    );
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function handleContactSubmit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    if (!portfolio.email) {
      setFormStatus("Add your email address in src/data/portfolio.js to enable the mail link.");
      return;
    }
    const subject = encodeURIComponent(String(values.get("subject") || ""));
    const body = encodeURIComponent(
      `From: ${values.get("name")} (${values.get("email")})\n\n${values.get("message")}`,
    );
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
    setFormStatus("Your email app should open with your message ready to send.");
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Unnati Sharma home">
          <span className="wordmark-mark">u.</span>
          <span>unnati sharma<span className="wordmark-dot">/</span></span>
        </a>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? "active" : ""} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-connect" href="#contact" onClick={() => setMenuOpen(false)}>Say hello <ArrowUpRight size={14} /></a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle icon-button" onClick={() => setDarkMode(!darkMode)} aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}>
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="menu-toggle icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <span className="status-dot" /> {portfolio.role}
              </motion.p>
              <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.18 }}>
                Hey, I&apos;m<br /><span className="serif-word">Unnati</span> Sharma<span className="hero-period">.</span>
              </motion.h1>
              <motion.p className="hero-tagline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                {portfolio.heroTagline}
              </motion.p>
              <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.52 }}>
                {portfolio.heroIntro}
              </motion.p>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.62 }}>
                <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={16} /></a>
                <a className="button button-quiet" href="#contact">Let&apos;s connect <ArrowUpRight size={16} /></a>
              </motion.div>
              <motion.div className="hero-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                <span className="note-line" /> Currently learning, always building.
              </motion.div>
            </div>
            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.25 }}>
              <div className="photo-backdrop" />
              <div className="photo-frame">
                <img src={portfolio.photo} alt="Unnati Sharma outdoors" onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.parentElement.classList.add("photo-missing"); }} />
                <div className="photo-fallback"><span>u.</span><small>Add your portrait at<br />public/images/unnati.jpg</small></div>
              </div>
              <div className="photo-caption"><span>01 / A LITTLE INTRO</span><span>Mathura, IN</span></div>
              <div className="photo-sticker"><Sparkles size={15} /><span>curiosity<br />in progress</span></div>
              <div className="photo-orbit orbit-one" /><div className="photo-orbit orbit-two" />
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={14} /></a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-grid">
            <SectionHeading eyebrow="01 — A LITTLE INTRO" title={<>A little<br /><em>about me.</em></>} />
            <Reveal className="about-copy">
              <p className="about-lead">{portfolio.aboutLead}</p>
              {portfolio.aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className="beyond-card">
                <div className="beyond-icon"><BookOpen size={19} /></div>
                <div><p className="eyebrow">BEYOND THE SCREEN</p><p>{portfolio.beyondScreen}</p></div>
                <Sparkles className="beyond-sparkle" size={18} />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <SectionHeading eyebrow="02 — MY TOOLKIT" title={<>Things I like<br /><em>building with.</em></>} description="A growing toolkit, shaped by coursework, side projects, and plenty of curiosity." />
          <div className="skills-layout">
            <div className="skill-cards">
              {skillGroups.map((group, index) => (
                <Reveal key={group.title} className="skill-card" delay={index * 0.06}>
                  <div className="skill-card-top"><span className="skill-number">0{index + 1}</span><Code2 size={17} /></div>
                  <h3>{group.title}</h3>
                  <div className="tag-list">{group.items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
                </Reveal>
              ))}
              <Reveal className="ai-interest-card" delay={0.3}>
                <div className="ai-card-top"><span className="eyebrow">LEARNING & EXPLORATION</span><Atom size={22} /></div>
                <h3>AI &amp; Emerging Tech</h3>
                <p>Areas I&apos;m actively exploring with a learner&apos;s mindset.</p>
                <div className="tag-list">{aiInterests.map((item) => <span className="tag tag-lavender" key={item}>{item}</span>)}</div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="ai-section" id="innovation">
          <div className="ai-section-inner">
            <Reveal className="ai-copy">
              <p className="eyebrow eyebrow-light"><span className="tiny-star">✳</span> A FIELD OF POSSIBILITY</p>
              <h2>Curious about<br /><em>what&apos;s next.</em></h2>
              <p>{portfolio.aiIntroduction}</p>
              <a className="text-link text-link-light" href="#currently">See what I&apos;m exploring <ArrowRight size={15} /></a>
            </Reveal>
            <Reveal className="ai-visual">
              <div className="ai-visual-center"><Atom size={33} /><span>curiosity<br />→ possibility</span></div>
              <div className="ai-node node-ml"><span>01</span>Machine Learning</div>
              <div className="ai-node node-gen"><span>02</span>Generative AI</div>
              <div className="ai-node node-llm"><span>03</span>Large Language Models</div>
              <div className="ai-node node-agents"><span>04</span>AI Agents</div>
              <div className="ai-node node-apps"><span>05</span>Intelligent Applications</div>
              <div className="ai-ring ring-a" /><div className="ai-ring ring-b" />
              <div className="ai-spark spark-a">✳</div><div className="ai-spark spark-b">✳</div>
            </Reveal>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="work-heading-row">
            <SectionHeading eyebrow="03 — SELECTED PROJECTS" title={<>Made with<br /><em>intention.</em></>} description="Small steps, real practice, and plenty of room to make the next version better." />
            <Reveal className="work-side-note"><span className="side-note-mark">↘</span><p>Each project is a chance to learn something new and make it work in the real world.</p></Reveal>
          </div>
          <div className="projects-grid">
            {portfolio.projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
          </div>
          <p className="projects-note"><span className="note-line" /> Project links are intentionally left blank until you add your own in <code>src/data/portfolio.js</code>.</p>
        </section>

        <section className="creator-section" id="creator">
          <div className="creator-topline"><span className="eyebrow">04 — THE CREATOR CORNER</span><span className="creator-brand-mark">T<span>W</span>U.</span></div>
          <div className="creator-header">
            <Reveal><h2>Learning something new?<br /><em>Let&apos;s explore it together.</em></h2></Reveal>
            <Reveal className="creator-intro" delay={0.1}>
              <span className="creator-label"><Youtube size={15} /> TECH WITH UNNATI</span>
              <p>{portfolio.creatorIntroduction}</p>
              <div className="creator-actions">
                {portfolio.socials.youtube ? <a className="button button-dark" href={portfolio.socials.youtube} target="_blank" rel="noreferrer">Visit the channel <ArrowUpRight size={15} /></a> : <span className="button button-disabled"><Youtube size={15} /> Add channel link in data file</span>}
                {portfolio.socials.instagram && <a className="button button-quiet" href={portfolio.socials.instagram} target="_blank" rel="noreferrer"><Instagram size={15} /> Follow on Instagram <ArrowUpRight size={14} /></a>}
              </div>
            </Reveal>
          </div>
          <div className="video-grid">
            {portfolio.creatorVideos.map((video, index) => (
              <Reveal key={video.title} className="video-card" delay={index * 0.08}>
                <div className={`video-art video-${video.tone}`}>
                  <div className="video-art-label"><span>TECH WITH UNNATI</span><span>0{index + 1} / 03</span></div>
                  <div className="video-art-center"><span className="video-play"><Play size={16} fill="currentColor" /></span><span className="video-art-word">{index === 0 ? "git + github" : index === 1 ? "time complexity" : "frontend × backend"}</span></div>
                  <span className="video-art-caption">INSTAGRAM REEL</span>
                </div>
                <div className="video-card-copy"><div><p className="eyebrow">INSTAGRAM REEL</p><h3>{video.title}</h3><p>{video.description}</p></div>{video.url ? <a className="video-watch" href={video.url} target="_blank" rel="noreferrer" aria-label={`Watch ${video.title} on Instagram`}><Instagram size={16} /></a> : <span className="video-watch disabled" aria-label="Video link not added"><ArrowUpRight size={18} /></span>}</div>
              </Reveal>
            ))}
          </div>
          <div className="creator-bottom">
            <p>Made for curious minds. Shared as I go.</p>
          </div>
        </section>

        <section className="section journey-section" id="journey">
          <div className="journey-heading">
            <SectionHeading eyebrow="05 — THE JOURNEY SO FAR" title={<>Learning by<br /><em>doing.</em></>} description="Not a straight line. A collection of things that have taught me something." />
            <Reveal className="journey-aside"><span className="journey-aside-icon"><Sparkles size={18} /></span><p>Every milestone is a starting point for whatever comes next.</p></Reveal>
          </div>
          <div className="timeline">
            {portfolio.journey.map((item, index) => (
              <Reveal className="timeline-item" key={item.mark} delay={index * 0.07}>
                <div className="timeline-mark"><span>{item.mark}</span></div>
                <div className="timeline-copy"><p className="eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.detail}{item.batch && ` · B.Tech CSE batch ${item.batch}`}</p></div>
                <ArrowUpRight className="timeline-arrow" size={17} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="exploring-section" id="currently">
          <div className="exploring-inner">
            <Reveal className="exploring-heading">
              <p className="eyebrow"><span className="status-dot" /> RIGHT NOW</p>
              <h2>Currently<br /><em>exploring...</em></h2>
              <p>A living list. This is what has my attention these days.</p>
            </Reveal>
            <div className="exploring-list">
              {portfolio.exploring.map((item, index) => (
                <Reveal key={item} className="exploring-item" delay={index * 0.05}>
                  <span className="exploring-check"><Check size={13} /></span><span>{item}</span><span className="exploring-index">0{index + 1}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-grid">
            <div className="contact-left">
              <SectionHeading eyebrow="06 — YOUR TURN" title={<>Have an idea?<br /><em>Let&apos;s build something.</em></>} description="A project, a question, or a good conversation about tech — my inbox is open." />
              <Reveal className="contact-socials">
                <p className="eyebrow">FIND ME AROUND THE INTERNET</p>
                <div>{socialItems.map((item) => <SocialLink key={item.key} item={item} />)}</div>
                {!portfolio.email && <span className="contact-note">Add your profile links in <code>src/data/portfolio.js</code> to activate them.</span>}
              </Reveal>
            </div>
            <Reveal className="contact-form-wrap">
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-topline"><span>01 / SAY HELLO</span><Send size={16} /></div>
                <label>Your name<input name="name" type="text" placeholder="How should I call you?" required /></label>
                <label>Your email<input name="email" type="email" placeholder="you@example.com" required /></label>
                <label>Subject<input name="subject" type="text" placeholder="What's on your mind?" required /></label>
                <label>Your message<textarea name="message" rows="4" placeholder="Tell me a little about it..." required /></label>
                <button className="button button-dark form-submit" type="submit">Prepare email <ArrowUpRight size={16} /></button>
                <p className="form-disclaimer">This opens your email app — no message is sent or stored by this site.</p>
                {formStatus && <p className="form-status" role="status">{formStatus}</p>}
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#home"><span className="wordmark-mark">u.</span><span>unnati sharma<span className="wordmark-dot">/</span></span></a>
        <p>Built with curiosity, coffee &amp; a few semicolons.</p>
        <a className="footer-top" href="#home">Back to the top <ArrowUp size={14} /></a>
        <span className="footer-copy">© {new Date().getFullYear()} UNNATI SHARMA</span>
      </footer>
      {showTop && <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp size={17} /></button>}
    </div>
  );
}

export default App;
