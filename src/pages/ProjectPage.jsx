import { useEffect, useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import styles from "./ProjectPage.module.css"
import ProjectScreens from "../components/ProjectScreens"
import { PROJECTS, getProject } from "../data/projects"

export default function ProjectPage() {
  const { slug } = useParams()
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 400)
    updateVisibility()
    window.addEventListener("scroll", updateVisibility, { passive: true })
    return () => window.removeEventListener("scroll", updateVisibility)
  }, [])

  const project = getProject(slug)
  if (!project) return <Navigate to="/" replace />

  const index = PROJECTS.findIndex((p) => p.slug === slug)
  const next = PROJECTS[(index + 1) % PROJECTS.length]

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <Link to={`/projects#project-${project.slug}`} className={styles.back}>
          <span aria-hidden="true">←</span> Back to Work
        </Link>

        <header className={styles.head}>
          <p className={styles.eyebrow}>{project.category}</p>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.lead}>{project.summary}</p>
        </header>

        {project.sections.map((s) => {
          const lines = s.text
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean)

          return (
            <section key={s.title} className={styles.row}>
              <h2 className={styles.rowTitle}>{s.title}</h2>

              <div className={styles.rowText}>
                {s.title === "The Approach" ? (
                  <>
                    <h3 className={styles.approachHeading}>{lines[0]}</h3>

                    <p className={styles.approachDescription}>{lines[1]}</p>

                    <ul className={styles.approachList}>
                      {lines.slice(2).map((line, i) => (
                        <li key={i}>{line.replace(/^-\s*/, "")}</li>
                      ))}
                    </ul>
                  </>
                ) : s.title === "The Solution" ? (
                  <>
                    {s.heading && (
                      <h3 className={styles.approachHeading}>{s.heading}</h3>
                    )}
                    {!lines[0]?.startsWith("-") && (
                      <p className={styles.approachDescription}>{lines[0]}</p>
                    )}
                    <ul className={styles.approachList}>
                      {lines
                        .slice(lines[0]?.startsWith("-") ? 0 : 1)
                        .map((line, i) => (
                        <li key={i}>{line.replace(/^-\s*/, "")}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p>{s.text}</p>
                )}
              </div>
            </section>
          )
        })}

        <section className={styles.row}>
          <h2 className={styles.rowTitle}>{project.ui.title}</h2>
          <p className={styles.rowText}>{project.ui.text}</p>
        </section>
        {project.mobileScreenshots?.length > 0 && (
          <div className={styles.screens}>
            <ProjectScreens
              type="mobile"
              tone={project.tone}
              images={project.mobileScreenshots}
            />
          </div>
        )}
        {project.screenshots.length > 0 && (
          <div className={styles.screens}>
            <ProjectScreens
              type={project.screenType}
              tone={project.tone}
              images={project.screenshots}
            />
          </div>
        )}

        {project.impact.length > 0 && (
          <section className={styles.row}>
            <h2 className={styles.rowTitle}>Expected Impact</h2>
            <div className={styles.impact}>
              {project.impact.map((item) => {
                if (typeof item === "string") {
                  return (
                    <p key={item} className={styles.impactText}>
                      {item}
                    </p>
                  )
                }

                return (
                  <article key={item.impact} className={styles.impactMetric}>
                    <strong className={styles.impactPercentage}>
                      {item.percentage}
                    </strong>
                    <span className={styles.impactLabel}>{item.impact}</span>
                  </article>
                )
              })}
            </div>
          </section>
        )}

        <footer className={styles.next}>
          <span className={styles.nextLabel}>Next project</span>
          <Link to={`/work/${next.slug}`} className={styles.nextLink}>
            {next.title} <span aria-hidden="true">→</span>
          </Link>
        </footer>
        {showBackToTop && (
          <button
            type="button"
            className={styles.backToTop}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span aria-hidden="true">↑</span> Back to Top
          </button>
        )}
      </div>
    </div>
  )
}
