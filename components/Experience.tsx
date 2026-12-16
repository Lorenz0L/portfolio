import { experience } from "@/lib/content";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <Reveal>
        <div className="section-head">
          <h2 className="section-title">Where I&apos;ve been</h2>
          <p className="section-note">
            Internships and research I&apos;ve been part of.
          </p>
        </div>
      </Reveal>
      <div className="jobs">
        {experience.map((job, i) => (
          <Reveal key={job.org + job.role} delay={i * 80}>
            <article className="job">
              <div>
                <div className="job-stage">0{i + 1}</div>
                <div className="job-when">{job.when}</div>
              </div>
              <div>
                <h3 className="job-role">{job.role}</h3>
                <p className="job-org">{job.org}</p>
                <ul>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
