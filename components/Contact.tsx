import { profile } from "@/lib/content";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <Reveal>
        <div className="contact">
          <div className="contact-banner">
            <h2>Lets Connect!</h2>
            <p>
              Open to internships, new-grad roles, and interesting projects.
              Happy to chat.
            </p>
            <a className="btn" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <div className="contact-list">
            <a href={profile.links.resume} download>
              Resume
              <span>Download PDF</span>
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
              <span>lorenzo-lemus</span>
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
              <span>Lorenz0L</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
