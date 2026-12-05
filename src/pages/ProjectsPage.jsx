import { Link } from "react-router-dom"
import styles from "./ProjectsPage.module.css"
import { ALL_PROJECTS } from "../data/projects"

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <Link to="/#top" className={styles.back}>
          <span aria-hidden="true">←</span> Back to Home
        </Link>

        <header className={styles.header}>
          <p className={styles.eyebrow}>Selected work</p>
          <h1 className={styles.title}>All Projects</h1>
        </header>

        <div className={styles.list}>
          {ALL_PROJECTS.map((project) => (
            <article
              key={project.slug}
              id={`project-${project.slug}`}
              className={styles.project}
            >
              <Link to={`/work/${project.slug}`} className={styles.projectLink}>
                <h2 className={styles.projectTitle}>{project.title}</h2>
                <p className={styles.summary}>{project.summary}</p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
