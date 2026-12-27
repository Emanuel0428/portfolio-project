const links = [
  { href: '#areas', label: 'Áreas' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#proyectos', label: 'Proyectos' },
];

export default function Header() {
  return (
    <header className="head">
      <a href="#inicio" className="who">
        <b>Emanuel Londoño</b>
        <span className="jp" lang="ja">開発者</span>
      </a>
      <nav aria-label="Secciones">
        {links.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
        <a href="#contacto" className="hot">Contacto</a>
      </nav>
    </header>
  );
}
