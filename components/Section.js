export default function Section({ title, children }) {
  return (
    <section className="section">
      <div className="shell">
        <h2 className="section-title">{title}</h2>
        {children}
      </div>
    </section>
  );
}
