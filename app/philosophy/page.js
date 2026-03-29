import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function PhilosophyPage() {
  return (
    <main>
      <PageHero
        eyebrow="PHILOSOPHY"
        title="Inner quality is revealed by how one thinks, chooses, and responds."
        text="This section focuses on principles: emotional steadiness, self-respect, lifelong learning, and dignity in action."
      />

      <Section title="Guiding Principles">
        <div className="three-col">
          <article className="card">
            <span>01</span>
            <h3>Discipline</h3>
            <p>Peace of mind is often built by small, consistent choices rather than dramatic moments.</p>
          </article>
          <article className="card">
            <span>02</span>
            <h3>Discernment</h3>
            <p>Not everything deserves a reaction. Wisdom often appears as restraint.</p>
          </article>
          <article className="card">
            <span>03</span>
            <h3>Dignity</h3>
            <p>True confidence does not need to dominate. It remains quiet and clear.</p>
          </article>
        </div>
      </Section>

      <Section title="Worldview">
        <div className="narrow text-block">
          <p>
            She believes a meaningful life is created through balance: ambition
            without arrogance, softness without weakness, and success without
            becoming disconnected from humanity.
          </p>
          <p>
            In a world that rewards noise, she values depth. In a culture that
            encourages performance, she chooses authenticity. And in moments of
            uncertainty, she returns to preparation, perspective, and self-command.
          </p>
        </div>
      </Section>
    </main>
  );
}
