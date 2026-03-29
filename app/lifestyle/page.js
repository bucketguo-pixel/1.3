import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function LifestylePage() {
  return (
    <main>
      <PageHero
        eyebrow="LIFESTYLE"
        title="A beautiful life is not rushed. It is curated with calm, taste, and balance."
        text="This page emphasizes wellness, culture, and the quiet rituals that make a person feel grounded and complete."
      />

      <Section title="Daily Rhythm">
        <div className="split">
          <div>
            <h3>Morning</h3>
            <p>Slow starts, intentional movement, and a few quiet moments before the demands of the day begin.</p>
            <h3>Afternoon</h3>
            <p>Thoughtful work, meaningful conversations, and space for reflection instead of constant urgency.</p>
          </div>
          <div>
            <h3>Evening</h3>
            <p>A return to beauty and calm — reading, dining well, or simply enjoying a softer pace.</p>
            <h3>Weekend</h3>
            <p>Travel, culture, nature, and the kind of leisure that restores rather than distracts.</p>
          </div>
        </div>
      </Section>

      <Section title="Lifestyle Values">
        <div className="three-col">
          <article className="card"><h3>Wellness</h3><p>Movement, stillness, and routines that support both body and mind.</p></article>
          <article className="card"><h3>Culture</h3><p>Travel, museums, books, and a curiosity that keeps life intellectually alive.</p></article>
          <article className="card"><h3>Taste</h3><p>Choosing quality over quantity and appreciating details that feel timeless.</p></article>
        </div>
      </Section>
    </main>
  );
}
