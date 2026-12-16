import { projects } from "@/lib/content";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <Reveal>
        <div className="section-head">
          <h2 className="section-title">Some projects</h2>
          <p className="section-note">
            A few things I&apos;ve built.
          </p>
        </div>
      </Reveal>
      <div className="project-grid">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 70}>
            <a
              className="project-card"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="project-top">
                <span className="project-year">{project.year}</span>
                <span className="project-go">View →</span>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-blurb">{project.blurb}</p>
              <div className="project-stack">
                {project.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
