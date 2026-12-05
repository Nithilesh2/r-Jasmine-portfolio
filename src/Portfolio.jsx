import { Link } from "react-router-dom";
import styles from "./Portfolio.module.css";
import { FEATURED_PROJECTS } from "./data/projects";

/* Swap for your own asset, e.g. import heroImg from "./assets/hero.jpg" */
const HERO_IMAGE = null;

const NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const FOCUS = ["UX Research", "UX & UI Design", "Design Systems", "Mobile & Web"];

const EXPERIENCE = [
  { company: "DXC Technologies", role: "Product Designer", period: "Aug 2024 – Present" },
  { company: "Cognizant", role: "Program Analyst Trainee", period: "Feb 2022 – Apr 2023" },
  { company: "Tata Consultancy Services", role: "System Engineer", period: "Jan 2019 – Feb 2022" },
];

const LINKS = [
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "Email", href: "mailto:hello@example.com" },
];

const Arrow = () => (
  <svg className={styles.arrow} viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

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
        <a href="#top" className={styles.logo}>
          Jasmine Noor.
        </a>
        <nav aria-label="Primary">
          <ul className={styles.nav}>
            {NAV.map((item, i) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`${styles.navLink} ${i === 0 ? styles.navActive : ""}`}
                  aria-current={i === 0 ? "page" : undefined}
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
            <p className={styles.eyebrow}>Product Designer / UX · UI · Mobile</p>
            <h1 className={styles.heroTitle}>
              Designing thoughtful digital experiences for real people.
            </h1>
            <p className={styles.heroLead}>
              I craft clean, intuitive and meaningful product experiences across web and mobile.
            </p>
            <a href="#work" className={styles.button}>
              View Work <Arrow />
            </a>
          </div>
          <div className={styles.heroImage}>
            {HERO_IMAGE ? (
              <img src={HERO_IMAGE} alt="Monstera leaves in soft window light" />
            ) : (
              <div className={styles.heroPlaceholder} role="img" aria-label="Hero image placeholder" />
            )}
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
              <li key={job.company} className={styles.job}>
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
        <span className={styles.logo}>Jasmine Noor.</span>
        <ul className={styles.footerLinks}>
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} className={styles.textLink}>
                {l.label} <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
