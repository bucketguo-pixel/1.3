import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="ABOUT"
        title="A life shaped by culture, reflection, and resilience."
        text="This page introduces a more human, more dimensional version of the personal brand — one rooted in values, not just image."
      />

      <Section title="Who She Is">
        <div className="split">
          <div>
            <p>
              Ella Windsor is presented as a woman of poise, discernment, and
              emotional intelligence. She carries a multicultural background with
              ease and has learned to move through different worlds without losing
              her center.
            </p>
            <p>
              Rather than trying to impress through excess, her presence is built
              on clarity, composure, and a sense of self that feels complete.
            </p>
          </div>
          <div>
            <p>
              She values thoughtful conversation, personal discipline, quiet
              confidence, and the kind of growth that happens in private long
              before it becomes visible in public.
            </p>
            <p>
              Her identity is less about being seen and more about living with
              depth, consistency, and grace.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Personal Qualities">
        <div className="three-col">
          <article className="card"><h3>Refined</h3><p>She speaks with intention, chooses carefully, and favors substance over display.</p></article>
          <article className="card"><h3>Grounded</h3><p>She remains steady in changing environments and does not rely on outside validation.</p></article>
          <article className="card"><h3>Warm</h3><p>Her elegance is softened by empathy, kindness, and genuine regard for others.</p></article>
        </div>
      </Section>
    </main>
  );
}
