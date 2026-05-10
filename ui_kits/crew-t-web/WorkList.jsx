const WORKS = [
  { id: '04', year: '2026', title: 'Sixteen weeks, one binary',  blurb: 'Reduced an enterprise router to 40ms median, deployed as a single static binary.', tag: 'infrastructure' },
  { id: '03', year: '2025', title: 'A compiler that fits in your head', blurb: 'Three people shipped a typed DSL with self-hosted compiler. 8,200 lines.', tag: 'languages' },
  { id: '02', year: '2025', title: 'Ten million webhooks, one Postgres', blurb: 'Replaced a five-service queue stack with a single Postgres LISTEN/NOTIFY loop.', tag: 'data' },
  { id: '01', year: '2024', title: 'The smallest auth service that works', blurb: 'OAuth, sessions, and audit logs in 1,400 lines of Go. No dependencies.', tag: 'identity' },
];

function WorkList() {
  return (
    <section className="ct-section">
      <div className="ct-section-head">
        <div className="ct-eyebrow">Recent work · 04 of 12 shown</div>
        <h2 className="ct-h2">What we've shipped.</h2>
      </div>
      <div className="ct-worklist">
        {WORKS.map(w => (
          <a key={w.id} className="ct-work" href="#">
            <div className="ct-work-id">{w.id}</div>
            <div className="ct-work-body">
              <div className="ct-work-title">{w.title}</div>
              <div className="ct-work-blurb">{w.blurb}</div>
            </div>
            <div className="ct-work-meta">
              <div>{w.year}</div>
              <div className="tag">{w.tag}</div>
            </div>
            <svg className="ct-work-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
        ))}
      </div>
    </section>
  );
}
window.WorkList = WorkList;
