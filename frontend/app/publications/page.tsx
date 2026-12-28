import { publications, scholarStats, SCHOLAR_URL } from "../../lib/data";

export const metadata = { title: "Publications — Harikesh Verma" };

export default function Publications() {
  return (
    <div>
      <h1 className="page-title">Publications</h1>
      <p className="page-sub">
        Peer-reviewed work in machine learning, materials and energy systems. {scholarStats.citations} citations ·
        h-index {scholarStats.hIndex} · i10-index {scholarStats.i10Index}.
      </p>

      <ol className="mt-10 space-y-4">
        {publications.map((p) => (
          <li key={p.title} className="card">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="chip">{p.year}</span>
              <span className="chip">{p.citations} citations</span>
            </div>
            <h2 className="mt-3 text-lg font-semibold leading-snug text-white sm:text-xl">{p.title}</h2>
            <p className="mt-2 text-sm text-slate-300">{p.authors}</p>
            <p className="mt-1 text-sm italic text-slate-500">{p.venue}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
          </li>
        ))}
      </ol>

      <a href={SCHOLAR_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
        Full Google Scholar profile ↗
      </a>
    </div>
  );
}
