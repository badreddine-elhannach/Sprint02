export default function FeatureCard({ title, text }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p className="muted">{text}</p>
    </article>
  );
}
