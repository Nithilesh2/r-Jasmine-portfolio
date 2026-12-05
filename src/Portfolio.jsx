import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Portfolio.module.css";
import { FEATURED_PROJECTS } from "./data/projects";
import homePageImage from "./assests/Home_Page.png";
import resume from "./assests/D B Jasmine Resume.pdf";

const HERO_IMAGE = homePageImage;

const NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const FOCUS = ["UX Research", "UX & UI Design", "Design Systems", "Mobile & Web"];

const EXPERIENCE = [
  { company: "Cloudphysician.ai", role: "Freelance Product Designer", period: "Jul 2026 – Sep 2026" },
  { company: "HummingWave Technologies", role: "Product Designer", period: "Jun 2024 – Dec 2025" },
  { company: "HummingWave Technologies", role: "UI/UX Designer", period: "Jun 2023 – Jun 2024" },
  { company: "Predict Growth", role: "UI/UX Design Intern", period: "Mar 2023 – Jun 2023" },
];

const LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/uijasme" },
  { label: "Email", href: "mailto:uiuxwith@gmail.com" },
];

const rotatingTexts = ["Scaling ideas.", "Mobile and Web.", "Crafting experiences."];

const Arrow = () => (
  <svg className={styles.arrow} viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

function handleHeaderNavigation(event, href) {
  event.preventDefault();
  window.history.replaceState(
    window.history.state,
    "",
    window.location.pathname + window.location.search,
  );
  document.getElementById(href.slice(1))?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
}

function HeroTitle() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      setActiveIndex((previousIndex) => (previousIndex + 1) % rotatingTexts.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.heroTitleGroup}>
      <h1 className={styles.heroTitle}>Product Designer</h1>
      <div className={styles.rotatingText}>
        <span key={activeIndex}>{rotatingTexts[activeIndex]}</span>
      </div>
    </div>
  );
}

function PhoneMock({ variant }) {
  const isGarage = variant === "garage";
  return (
    <div className={styles.phone} aria-hidden="true">
      <div className={styles.phoneScreen}>
        {isGarage ? (
          <>
            <p className={styles.phoneTitle}>My Garage</p>
            <div className={styles.phoneBike} />
            <div className={styles.phoneTiles}>
              {["Fuel", "Service", "Expenses", "Trips"].map((t) => (
                <span key={t} className={styles.phoneTile} />
              ))}
            </div>
            <div className={styles.phoneStat}>
              <small>Mileage</small>
              <strong>42.8 km/l</strong>
            </div>
          </>
        ) : (
          <>
            <p className={styles.phoneTitle}>School Diary</p>
            <p className={styles.phoneGreeting}>
              Good Morning,
              <br />
              <strong>Student</strong>
            </p>
            <div className={styles.phoneTiles}>
              {["Homework", "Notices", "Attendance", "Reports"].map((t) => (
                <span key={t} className={styles.phoneTile} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="#top" className={styles.logo} onClick={(event) => handleHeaderNavigation(event, "#top")}>
          D B Jasmine.
        </a>
        <nav aria-label="Primary">
          <ul className={styles.nav}>
            {NAV.map((item, i) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`${styles.navLink} ${i === 0 ? styles.navActive : ""}`}
                  aria-current={i === 0 ? "page" : undefined}
                  onClick={(event) => handleHeaderNavigation(event, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>UX · UI · Mobile · Web</p>
            <HeroTitle />
            <p className={styles.heroLead}>
              I craft clean, intuitive and meaningful product experiences across web and mobile.
            </p>
            <div className={styles.heroActions}>
              <a href="#work" className={styles.button}>
                View Work
              </a>
              <a
                href={resume}
                className={`${styles.button} ${styles.resumeButton}`}
                download="D B Jasmine Resume.pdf"
              >
                Download Resume
              </a>
            </div>
          </div>
          <div className={styles.heroImage}>
            <img src={HERO_IMAGE} alt="Yamaha app home screen" />
          </div>
        </section>

        <section id="work" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Selected Works</h2>
            <Link to="/projects" className={styles.textLink}>
              View All Projects <Arrow />
            </Link>
          </div>
          <div className={styles.projects}>
            {FEATURED_PROJECTS.map((p) => (
              <article key={p.slug} className={styles.project}>
                <Link
                  to={`/work/${p.slug}`}
                  className={`${styles.projectMedia} ${styles[p.tone]}`}
                  aria-label={`View ${p.title} case study`}
                >
                  {p.cardImage ? (
                    <img src={p.cardImage} alt={`${p.title} screens`} />
                  ) : (
                    <PhoneMock variant={p.cardMock} />
                  )}
                </Link>
                <div className={styles.projectInfo}>
                  <div>
                    <h3 className={styles.projectTitle}>
                      <Link to={`/work/${p.slug}`}>{p.title}</Link>
                    </h3>
                    <p className={styles.projectText}>{p.summary}</p>
                  </div>
                  <Link to={`/work/${p.slug}`} className={styles.projectArrow} aria-label={`Open ${p.title}`}>
                    <Arrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className={`${styles.section} ${styles.split}`}>
          <h2 className={styles.sectionTitle}>About</h2>
          <div>
            <p className={styles.aboutText}>
              I&rsquo;m a Product Designer who enjoys turning ideas into simple, usable and visually
              compelling experiences. I care about the details, the flow and, most importantly, the
              people who use the products.
            </p>
            <div className={styles.focus}>
              <span className={styles.focusLabel}>Focus areas</span>
              <ul className={styles.focusList}>
                {FOCUS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="experience" className={`${styles.section} ${styles.split}`}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          <ul className={styles.jobs}>
            {EXPERIENCE.map((job) => (
              <li key={`${job.company}-${job.period}`} className={styles.job}>
                <div>
                  <p className={styles.jobCompany}>{job.company}</p>
                  <p className={styles.jobRole}>{job.role}</p>
                </div>
                <p className={styles.jobPeriod}>{job.period}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className={styles.footer}>
        <span className={styles.logo}>D B Jasmine.</span>
        <ul className={styles.footerLinks}>
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className={styles.textLink}
                target={l.href.startsWith("https://") ? "_blank" : undefined}
                rel={l.href.startsWith("https://") ? "noopener noreferrer" : undefined}
              >
                {l.label} <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
