import { projects } from "../../lib/data";

export const metadata = { title: "Projects — Harikesh Verma" };

export default function Projects() {
  return (
    <div>
      <h1 className="page-title">Projects</h1>
      <p className="page-sub">Research projects (from my Google Scholar profile) and engineering work.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => {
          const body = (
            <>
              <span className={`text-xs font-medium ${p.kind === "Research" ? "text-accent" : "text-accent-alt"}`}>{p.kind}</span>
              <h2 className="mt-2 text-lg font-semibold leading-snug text-white">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </>
          );
          return p.href ? (
            <a key={p.title} href={p.href} target="_blank" rel="noopener noreferrer" className="card block">{body}</a>
          ) : (
            <div key={p.title} className="card">{body}</div>
          );
        })}
      </div>
    </div>
  );
}
