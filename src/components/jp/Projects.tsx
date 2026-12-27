import { GITHUB_URL, projects } from '../../data/portfolio';
import SectionTitle from './SectionTitle';

export default function Projects() {
  return (
    <section id="proyectos" className="sec">
      <SectionTitle number="03" label="作品" title="Proyectos y open source" />
      <div className="projs">
        {projects.map((p) => (
          <a
            key={p.title}
            className={p.featured ? 'proj dark' : 'proj'}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="m lab">{p.label}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <span className="go">Ver ↗</span>
          </a>
        ))}
      </div>
      <p className="more">
        Más proyectos personales, como TimeLock para Android, Outside Brand y Mercados Central, en{' '}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>.
      </p>
    </section>
  );
}
