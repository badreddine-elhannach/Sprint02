const points = ["Vite + React", "JSX & props", "CSS responsive", "Livraison GitHub"];

const code = `// Une page, des composants
<App>
  <Header />
  <Hero />
  <Programme />
  <Project />
  <CTA />
  <Footer />
</App>`;

export default function Project() {
  return (
    <section id="projet" className="project">
      <div className="wrap project-grid">
        <div>
          <p className="eyebrow">PROJET DU SPRINT 02</p>
          <h2>Une landing page en React.</h2>
          <p>Composez une page responsive à partir de composants réutilisables.</p>
          <ul>
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <pre><code>{code}</code></pre>
      </div>
    </section>
  );
}
