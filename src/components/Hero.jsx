const stats = [
  { value: 7, label: "sprints" },
  { value: 5, label: "jours / sprint" },
  { value: 1, label: "groupes" },
];

export default function Hero() {
  return (
    <section className="hero wrap">
      <div>
        <p className="eyebrow">FORMATION WEB · 2026–2027</p>
        <h1>Une semaine.<br />Un sprint. Un projet.</h1>
        <p className="muted">
          Apprenez en construisant. Chaque semaine, un nouveau défi pour passer
          du JavaScript à une application React complète.
        </p>
        <div className="actions">
          <a href="#programme" className="btn btn-dark">Découvrir le programme</a>
          <a href="#projet" className="btn btn-light">Voir le projet React</a>
        </div>
        <p className="note">Prochain sprint : React Fondamentaux · 21 décembre 2026</p>
      </div>

      <div className="stats">
        <p className="eyebrow">LE PROGRAMME EN CHIFFRES</p>
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <div className="stats-foot">
          <span>Projet du sprint 02</span>
          <b>Landing page React</b>
        </div>
      </div>
    </section>
  );
}
