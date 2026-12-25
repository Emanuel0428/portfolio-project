import { jobs } from '../../data/portfolio';
import SectionTitle from './SectionTitle';

export default function Experience() {
  return (
    <section id="experiencia" className="sec">
      <SectionTitle number="02" label="経歴" title="Experiencia profesional" />
      <div className="jobs">
        {jobs.map((j) => (
          <div key={j.org} className="job">
            <span className="m when">{j.period}</span>
            <div>
              <h3>{j.org}</h3>
              <span className="role">{j.role}</span>
            </div>
            <p>{j.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
