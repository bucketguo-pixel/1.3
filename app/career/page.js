import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function CareerPage() {
  return (
    <main>
      <PageHero
        eyebrow="CAREER"
        title="A professional path defined by growth, adaptability, and long-term thinking."
        text="The timeline below is written to feel polished and capable while keeping the tone understated and credible."
      />

      <Section title="Career Journey">
        <div className="timeline">
          <div className="timeline-item">
            <strong>2010 — Early Foundation</strong>
            <p>Entered a highly disciplined professional environment and developed a strong respect for structure, preparation, and high standards.</p>
          </div>
          <div className="timeline-item">
            <strong>2013 — Broader Perspective</strong>
            <p>Expanded beyond routine execution and began thinking more independently about personal direction, quality of life, and long-term goals.</p>
          </div>
          <div className="timeline-item">
            <strong>2018 — Entrepreneurial Maturity</strong>
            <p>Moved into more self-directed projects and learned how vision, patience, and timing work together in real decision-making.</p>
          </div>
          <div className="timeline-item">
            <strong>2020 — Resilience Under Pressure</strong>
            <p>A challenging period deepened her adaptability and sharpened her ability to remain composed in uncertain conditions.</p>
          </div>
          <div className="timeline-item">
            <strong>2022 to Present — Curated Growth</strong>
            <p>Focused on building a life and public image that feel aligned: refined, intentional, and emotionally intelligent.</p>
          </div>
        </div>
      </Section>
    </main>
  );
}
