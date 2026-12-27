interface Props {
  number: string;
  label: string;
  title: string;
}

export default function SectionTitle({ number, label, title }: Props) {
  return (
    <div className="ttl">
      <span className="n" aria-hidden="true">{number}</span>
      <div>
        <span className="jp" lang="ja">{label}</span>
        <h2>{title}</h2>
      </div>
    </div>
  );
}
