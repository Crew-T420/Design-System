function Header() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="ct-header">
      <div className="ct-header-inner">
        <a className="ct-lockup" href="#">
          <img src="../../assets/crew-t-mark-black.svg" alt="Crew-T" />
        </a>
        <nav className="ct-nav">
          <a className="active" href="#">Work</a>
          <a href="#">Manifesto</a>
          <a href="#">Notes</a>
          <a href="#">Hire us</a>
        </nav>
        <div className="ct-actions">
          <button className="ct-btn ct-btn-ghost">Sign in</button>
          <button className="ct-btn ct-btn-primary" onClick={() => setOpen(true)}>Get in touch</button>
        </div>
      </div>
      {open && (
        <div className="ct-modal-scrim" onClick={() => setOpen(false)}>
          <div className="ct-modal" onClick={e => e.stopPropagation()}>
            <div className="ct-eyebrow">Get in touch</div>
            <h3 className="ct-h3" style={{margin: '6px 0 18px'}}>Tell us what's broken.</h3>
            <input className="ct-input" placeholder="you@company.com" defaultValue="" />
            <textarea className="ct-input" placeholder="What are you trying to ship?" rows={4} style={{marginTop:8}} />
            <div style={{display:'flex', gap:8, justifyContent:'flex-end', marginTop:16}}>
              <button className="ct-btn ct-btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
              <button className="ct-btn ct-btn-primary" onClick={() => setOpen(false)}>Send</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
window.Header = Header;
