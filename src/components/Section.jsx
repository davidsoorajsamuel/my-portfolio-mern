function Section({ id, number, title, children }) {
  return (
    <section id={id} className="section container">
      <div className="section-label">
        <span className="section-number">{number}</span>
        <h2>{title}</h2>
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

export default Section;
