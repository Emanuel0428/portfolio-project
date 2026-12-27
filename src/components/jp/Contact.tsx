import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../../data/portfolio';
import { Logo } from './TechChip';

export default function Contact() {
  return (
    <section id="contacto" className="contact">
      <div className="aura" aria-hidden="true" />
      <div className="ct">
        <span className="jp" lang="ja">連絡</span>
        <h2>
          Backend, seguridad, pruebas o nube: <b>hablemos</b>.
        </h2>
        <p>Remoto o híbrido, desde Medellín. Respondo en menos de 24 horas.</p>
        <p className="mail">{EMAIL}</p>
      </div>
      <div className="cta">
        <a className="pri" href={`mailto:${EMAIL}`}>Escribir un correo</a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
          <span className="ico"><Logo name="linkedin" />LinkedIn</span>
        </a>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          <span className="ico"><Logo name="github" />GitHub</span>
        </a>
      </div>
    </section>
  );
}
