import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="CONTACT"
        title="A final page that keeps the tone personal, calm, and polished."
        text="You can replace the sample details below with real contact information, social links, or a form later."
      />

      <Section title="Get in Touch">
        <div className="contact-card">
          <p><strong>Email</strong><br />hello@ellawindsor.com</p>
          <p><strong>Location</strong><br />London · Miami · Global</p>
          <p><strong>Availability</strong><br />For thoughtful collaborations and select introductions.</p>
        </div>
      </Section>
    </main>
  );
}
