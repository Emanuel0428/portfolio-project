import { highlights } from '../../data/portfolio';

export default function Highlights() {
  return (
    <section className="short" aria-label="En corto">
      {highlights.map((h) => (
        <div key={h.title}>
          <b>{h.title}</b>
          <span>{h.text}</span>
        </div>
      ))}
    </section>
  );
}
