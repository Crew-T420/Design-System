function Manifesto() {
  return (
    <section className="ct-manifesto">
      <div className="ct-eyebrow" style={{color:'rgba(255,255,255,0.5)'}}>Manifesto · §01</div>
      <p className="ct-manifesto-text">
        Three people can do what fifty cannot — <em>if</em> they refuse the meetings, refuse the
        roadmap, refuse the comfort of process. We're not for everyone. We're not even for most.
      </p>
      <div className="ct-manifesto-sig">
        <span>— The crew</span>
        <span className="mono">May 2026</span>
      </div>
    </section>
  );
}
window.Manifesto = Manifesto;
