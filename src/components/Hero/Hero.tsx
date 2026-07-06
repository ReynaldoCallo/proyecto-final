function Hero({ title, text }: { title: string; text: string }) {
  return (
    <section className="hero section">
      <div>
        <span className="eyebrow">Potosi - Bolivia</span>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="hero-panel">
        <strong>3600+</strong>
        <span>m.s.n.m.</span>
        <p>Patrimonio, aventura, cultura y naturaleza extrema en rutas inteligentes.</p>
      </div>
    </section>
  );
}

export default Hero;
