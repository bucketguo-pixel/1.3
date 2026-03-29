import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero home-hero">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">ELLA WINDSOR</p>
            <h1>
              Elegance is not about appearance.
              <br />
              It is about depth, discipline, and the grace to remain grounded.
            </h1>
            <p className="lead">
              A refined multi-page website centered on character, worldview,
              resilience, and meaningful living.
            </p>
            <div className="button-row">
              <Link href="/about" className="button">
                Discover Her Story
              </Link>
              <Link href="/charity" className="button button-ghost">
                View Charity Page
              </Link>
            </div>
          </div>

          <div className="hero-panel">
            <p className="panel-kicker">A QUIET LUXURY PROFILE</p>
            <p>
              This version is designed to feel more complete and elevated:
              multiple pages, richer copy, smoother navigation, and a stronger
              sense of inner quality.
            </p>
            <ul className="feature-list">
              <li>Multi-page navigation</li>
              <li>Editorial layout</li>
              <li>Richer personal storytelling</li>
              <li>More warmth, restraint, and substance</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="three-col">
            <article className="card">
              <span>01</span>
              <h3>Presence</h3>
              <p>
                Calm confidence, emotional steadiness, and the ability to carry
                oneself with intention.
              </p>
            </article>
            <article className="card">
              <span>02</span>
              <h3>Perspective</h3>
              <p>
                A global outlook shaped by culture, learning, travel, and
                thoughtful observation.
              </p>
            </article>
            <article className="card">
              <span>03</span>
              <h3>Purpose</h3>
              <p>
                A life measured not only by achievement, but by compassion,
                dignity, and contribution.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="shell split">
          <div>
            <p className="eyebrow">A BETTER INTRODUCTION</p>
            <h2 className="section-title">More than a title, more than a resume.</h2>
          </div>
          <div>
            <p>
              This website presents a woman whose character is as visible as her
              accomplishments. The emphasis is on emotional maturity, self-respect,
              cultural depth, and a balanced understanding of modern life.
            </p>
            <p>
              It is meant to feel polished without being distant, elegant without
              being performative, and confident without becoming loud.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
