import { profile } from "@/lib/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="section" id="about">
      <Reveal>
        <div className="section-head">
          <h2 className="section-title">About</h2>
          <p className="section-note">
            A bit about me, what I care about, and the tools I use.
          </p>
        </div>
      </Reveal>
      <div className="about-grid">
        <Reveal>
          <div className="about-copy">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="skill-wall">
            {profile.skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
