export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="shell narrow">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
        <p className="lead">{text}</p>
      </div>
    </section>
  );
}
