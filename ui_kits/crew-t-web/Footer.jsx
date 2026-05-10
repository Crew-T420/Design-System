function Footer() {
  return (
    <footer className="ct-footer">
      <div className="ct-footer-inner">
        <div className="ct-footer-brand">
          <div className="ct-lockup">
            <img src="../../assets/crew-t-mark.svg" alt="" />
            <span>Crew-T</span>
          </div>
          <div className="ct-footer-tag">Three people. Built in a weekend.</div>
        </div>
        <div className="ct-footer-col">
          <div className="ct-eyebrow">Work</div>
          <a href="#">Case studies</a>
          <a href="#">Open source</a>
          <a href="#">Notes</a>
        </div>
        <div className="ct-footer-col">
          <div className="ct-eyebrow">Crew</div>
          <a href="#">Manifesto</a>
          <a href="#">Hire us</a>
          <a href="#">press@crew-t.dev</a>
        </div>
        <div className="ct-footer-col">
          <div className="ct-eyebrow">Index</div>
          <a href="#">Changelog</a>
          <a href="#">Status</a>
          <a href="#">RSS</a>
        </div>
      </div>
      <div className="ct-footer-bottom">
        <div className="mono">© 2026 Crew-T · v0.4.2</div>
        <div className="mono">Built in 1,847 lines.</div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
