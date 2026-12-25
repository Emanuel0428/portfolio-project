import { certifications, stack } from '../../data/portfolio';
import SectionTitle from './SectionTitle';
import TechChips from './TechChip';

export default function Stack() {
  return (
    <>
      <section className="sec">
        <SectionTitle number="04" label="技術" title="Stack" />
        <TechChips items={stack} />
      </section>
      <section className="edu">
        <div>
          <span className="jp" lang="ja">学歴</span>
          <h3>Formación</h3>
          <p>
            Ingeniería de Sistemas e Informática, UPB Medellín, desde 2023. Técnico en Sistemas, SENA
            Envigado, 2019 a 2021.
          </p>
        </div>
        <div>
          <span className="jp" lang="ja">資格</span>
          <h3>Certificaciones</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
