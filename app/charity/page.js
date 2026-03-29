import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function CharityPage() {
  return (
    <main>
      <PageHero
        eyebrow="CHARITY"
        title="Compassion gives meaning to everything else."
        text="This page is designed to feel sincere, graceful, and emotionally credible — centered on dignity, empathy, and long-term care."
      />

      <Section title="Giving Back">
        <div className="narrow text-block">
          <p className="quote">
            Giving is not about how much you have. It is about how many lives
            you can make a little lighter.
          </p>
          <p>
            Her view of charity is rooted in responsibility, not performance.
            Real generosity is quiet, consistent, and respectful. It sees people
            not as symbols of suffering, but as human beings worthy of dignity,
            opportunity, and care.
          </p>
          <p>
            The long-term vision is simple: support education, improve basic
            living conditions, and help create the kind of stability from which
            real hope can grow.
          </p>
        </div>
      </Section>

      <Section title="What This Section Communicates">
        <div className="three-col">
          <article className="card"><h3>Empathy</h3><p>Success is more meaningful when it remains connected to humanity.</p></article>
          <article className="card"><h3>Responsibility</h3><p>Privilege is not only to be enjoyed. It should also be used with care.</p></article>
          <article className="card"><h3>Continuity</h3><p>True impact is built through consistency rather than one-time gestures.</p></article>
        </div>
      </Section>
    </main>
  );
}
