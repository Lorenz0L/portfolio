import { profile } from "@/lib/content";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-main">
        <div className="hero-sticker">Open to roles</div>
        <p className="hero-kicker">
          {profile.school} · {profile.degree} · {profile.grad}
        </p>
        <h1 className="hero-name">
          Lorenzo
          <span>Lemus</span>
        </h1>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <a className="btn btn-accent" href="#projects">
            See projects
          </a>
          <a className="btn btn-violet" href={profile.links.resume} download>
            Resume
          </a>
          <a
            className="btn btn-ghost"
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>

      <aside className="hero-panel">
        <h2>Right now</h2>
        <ul>
          {profile.now.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <a className="hero-panel-link" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </aside>
    </header>
  );
}
