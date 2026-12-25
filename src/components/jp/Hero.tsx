import { GITHUB_URL } from '../../data/portfolio';

const pills = ['Programando desde 2019', 'Experiencia profesional desde 2025', 'Remoto o híbrido', 'Inglés B2'];

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="txt">
        <span className="jp kick" lang="ja">本番に耐えるバックエンド</span>
        <h1>
          Backends multi-tenant, <b>seguros</b> y en producción.
        </h1>
        <p className="lead">
          Soy Emanuel, desarrollador Full Stack en Medellín. Trabajo a la vez en Nheo y en Cyclops SAS:
          diseño APIs y servicios, endurezco la seguridad, automatizo pruebas y despliego en AWS.
        </p>
        <ul className="pills">
          {pills.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="cta">
          <a className="pri" href="#experiencia">Ver experiencia</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
      <div className="aura-box" aria-hidden="true">
        <div className="aura" />
        <span className="v jp big" lang="ja">本番</span>
        <span className="m cap">TYPESCRIPT · .NET 8 · AWS</span>
      </div>
    </section>
  );
}
