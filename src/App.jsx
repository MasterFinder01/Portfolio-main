import {
  profile,
  navLinks,
  services,
  tools,
  strengths,
  stats,
  experience,
  education,
  certifications,
  projects,
  designs,
} from './data.js';

function Nav() {
  return (
    <header className="container nav">
      <a href="#top" className="brand">
        {profile.name}
      </a>
      <nav className="nav-links" aria-label="Main">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} className="nav-link">
            {l.label}
          </a>
        ))}
        <a href="#contact" className="btn btn-small">
          Hire me
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="container hero">
      <p className="eyebrow">
        {profile.role} · {profile.location}
      </p>
      <h1 className="hero-title">{profile.headline}</h1>
      <p className="hero-intro">{profile.intro}</p>
      <div className="hero-actions">
        <a href="#showreel" className="btn">
          Watch showreel
        </a>
        <a href="#contact" className="btn btn-ghost">
          Get in touch
        </a>
      </div>
    </section>
  );
}

function Timeline() {
  const tracks = [
    { h: 22, clips: [[3, 'a'], [2, 'b'], [4, 'a'], [1, 'b'], [3, 'a']] },
    { h: 22, clips: [[1, 'gap'], [4, 'c'], [2, 'c'], [3, 'a'], [2, 'gap']] },
    { h: 12, clips: [[5, 'd'], [6, 'd'], [3, 'd']] },
  ];
  return (
    <div className="timeline" aria-hidden="true">
      {tracks.map((t, i) => (
        <div key={i} className="track" style={{ height: t.h }}>
          {t.clips.map(([flex, kind], j) => (
            <div key={j} className={`clip clip-${kind}`} style={{ flex }} />
          ))}
        </div>
      ))}
    </div>
  );
}

function Showreel() {
  return (
    <section id="showreel" className="container showreel">
      <div className="reel-frame">
        <div className="reel-center">
          <div className="play">
            <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </div>
          <p className="mono muted">[DROP YOUR SHOWREEL EMBED HERE]</p>
        </div>
        <span className="mono muted tc tc-left">00:00:00:00</span>
        <span className="mono muted tc tc-right">[00:00:00] · Showreel</span>
      </div>
      <Timeline />
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article>
      <div className={`thumb tone-${project.tone}`}>
        {project.thumbnail ? (
          <img src={project.thumbnail} alt={project.title} />
        ) : (
          <span className="mono muted small">[THUMBNAIL 16:9]</span>
        )}
        <span className="runtime mono">{project.runtime}</span>
      </div>
      <h3 className="card-title">
        {project.href ? <a href={project.href}>{project.title}</a> : project.title}
      </h3>
      <p className="muted card-meta">{project.meta}</p>
    </article>
  );
}

function Work() {
  return (
    <section id="work" className="container section">
      <div className="section-head">
        <h2>Selected work</h2>
        <span className="mono muted small">ADD YOUR SAMPLES BELOW</span>
      </div>
      <div className="grid cards">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}

function DesignCard({ design }) {
  let media;
  if (design.embedUrl) {
    media = (
      <iframe
        src={design.embedUrl}
        title={design.title}
        loading="lazy"
        allowFullScreen
      />
    );
  } else if (design.image) {
    media = <img src={design.image} alt={design.title} />;
  } else {
    media = <span className="mono muted small">[CANVA DESIGN]</span>;
  }
  const title = design.href ? <a href={design.href}>{design.title}</a> : design.title;
  return (
    <article>
      <div className={`thumb design-thumb tone-${design.tone}`}>{media}</div>
      <h3 className="card-title">{title}</h3>
      <p className="muted card-meta">{design.meta}</p>
    </article>
  );
}

function Designs() {
  return (
    <section id="designs" className="container section">
      <div className="section-head">
        <h2>Designs</h2>
        <span className="mono muted small">MADE IN CANVA</span>
      </div>
      <div className="grid designs">
        {designs.map((d) => (
          <DesignCard key={d.id} design={d} />
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="band">
      <div className="container section">
        <h2 className="mb-40">What I do</h2>
        <div className="grid services">
          {services.map((s, i) => (
            <div key={s.title}>
              <p className="mono accent small">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="card-title">{s.title}</h3>
              <p className="muted">{s.text}</p>
            </div>
          ))}
        </div>
        <ul className="chips tools">
          {tools.map((t) => (
            <li key={t} className="chip chip-outline mono">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="container section">
      <div className="about">
        <div className="photo">
          <span className="mono muted small">[YOUR PHOTO]</span>
        </div>
        <div className="about-text">
          <h2>About me</h2>
          <p className="lead">{profile.bio[0]}</p>
          <p className="muted">{profile.bio[1]}</p>
          <ul className="chips">
            {strengths.map((s) => (
              <li key={s} className="chip chip-fill">
                {s}
              </li>
            ))}
          </ul>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="muted small">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section id="resume" className="band">
      <div className="container section">
        <h2 className="mb-48">Resume</h2>
        <div className="resume-cols">
          <div>
            <p className="label">Experience</p>
            <h3 className="role">{experience.title}</h3>
            <p className="mono muted small">{experience.period}</p>
            <ul className="bullets">
              {experience.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <p className="label mt-48">Education</p>
            <h3 className="role">{education.school}</h3>
            <p className="lead-sm">{education.degree}</p>
            <p className="mono muted small">{education.meta}</p>
            <p className="muted mt-12">{education.note}</p>
          </div>
          <div>
            <p className="label">Certifications</p>
            <ul className="cert-list">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="container contact">
      <p className="eyebrow">Open to Jr. Video Editor roles</p>
      <h2 className="contact-title">Let's cut something together.</h2>
      <a href={`mailto:${profile.email}`} className="btn btn-large">
        {profile.email}
      </a>
      <footer className="footer">
        <span className="muted small">© {new Date().getFullYear()} {profile.fullName}</span>
        <span className="muted small">
          {profile.location}, {profile.country}
        </span>
      </footer>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Showreel />
        <Work />
        <Designs />
        <Skills />
        <About />
        <Resume />
        <Contact />
      </main>
    </>
  );
}
