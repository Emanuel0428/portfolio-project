import { techIcons, type TechIcon } from '../../data/techIcons';

export function Logo({ name }: { name: TechIcon }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={techIcons[name].path} />
    </svg>
  );
}

export default function TechChips({ items }: { items: TechIcon[] }) {
  return (
    <ul className="chips">
      {items.map((name) => (
        <li key={name} className="chip">
          <Logo name={name} />
          {techIcons[name].label}
        </li>
      ))}
    </ul>
  );
}
