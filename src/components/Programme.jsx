import FeatureCard from "./FeatureCard";

export default function Programme() {
  return (
    <section id="programme" className="section wrap">
      <p className="eyebrow">LE PROGRAMME</p>
      <h2>Apprendre, pratiquer, livrer.</h2>
      <p className="muted">Trois temps forts, un même objectif : rendre chaque résultat concret.</p>
      <div className="cards">
        <FeatureCard title="Apprendre" text="Découvrir les bases de React, une notion à la fois, avec des exemples concrets." />
        <FeatureCard title="Pratiquer" text="Un mini-projet par semaine pour découper l’interface et écrire du code." />
        <FeatureCard title="Livrer" text="Publier sur GitHub, présenter et partager un travail terminé." />
      </div>
    </section>
  );
}
