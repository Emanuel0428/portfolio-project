import { areas } from '../../data/portfolio';
import SectionTitle from './SectionTitle';
import TechChips from './TechChip';

export default function Areas() {
  return (
    <section id="areas" className="sec">
      <SectionTitle number="01" label="専門" title="Dónde aporto" />
      <div className="areas">
        {areas.map((a) => (
          <article key={a.title} className="card">
            <span className="jp lab" lang="ja">{a.label}</span>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
            <TechChips items={a.tech} />
          </article>
        ))}
      </div>
    </section>
  );
}
