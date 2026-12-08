/**
 * Reusable card.
 *  - title:  optional heading; no heading is shown when missing
 *  - footer: a slot (JSX) shown at the bottom, only when given
 *  - children: the main content
 */
function Card({ title, footer, children }) {
  return (
    <section className="card">
      {title && <h2>{title}</h2>}
      {children}
      {footer && <div className="card-footer">{footer}</div>}
    </section>
  );
}

export default Card;
