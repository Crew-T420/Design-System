function Hero() {
  return (
    <section className="ct-hero">
      <div className="ct-eyebrow">Est. 2024 · Three engineers</div>
      <h1 className="ct-display">
        Things that shouldn't<br/>be possible. Built anyway.
      </h1>
      <p className="ct-lead">
        Crew-T is a three-person crew. We pick up problems most teams have written off, ship the
        smallest thing that works, and disappear before the press release.
      </p>
      <div className="ct-hero-cta">
        <button className="ct-btn ct-btn-primary ct-btn-lg">Read the manifesto</button>
        <button className="ct-btn ct-btn-ghost ct-btn-lg">
          See recent work
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft:6, verticalAlign:'-3px'}}><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </button>
      </div>
      <div className="ct-hero-stats">
        <div><span className="num">03</span><span className="lbl">people</span></div>
        <div><span className="num">16w</span><span className="lbl">median ship</span></div>
        <div><span className="num">40ms</span><span className="lbl">p50 routing</span></div>
        <div><span className="num">01</span><span className="lbl">binary</span></div>
      </div>
    </section>
  );
}
window.Hero = Hero;
