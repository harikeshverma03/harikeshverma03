import Link from "next/link";
import { publications, scholarStats, SCHOLAR_URL } from "../lib/data";

const skills = ["Distributed systems", "Cloud-native infra", "Go", "TypeScript", "Machine learning", "Deep learning", "Docker", "Next.js"];

export default function HomePage() {
  return (
    <div className="space-y-16 sm:space-y-24">
      <section className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <span className="chip mb-5">Engineer · Researcher · AI enthusiast</span>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
            Hi, I&apos;m <span className="bg-gradient-to-r from-accent to-accent-alt bg-clip-text text-transparent">Harikesh</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            I build scalable systems and do machine-learning research. I work at the intersection of
            software engineering and ML to solve real-world problems, from cloud-native infrastructure
            to deep learning for materials and energy.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/publications" className="btn-primary">View publications</Link>
            <a href="mailto:harikeshverma03@gmail.com" className="btn-ghost">Get in touch</a>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/profile.jpg"
          alt="Harikesh Verma"
          width={176}
          height={176}
          className="h-32 w-32 rounded-full object-cover ring-2 ring-accent/40 ring-offset-4 ring-offset-ink-950 sm:h-44 sm:w-44"
        />
      </section>

      <section aria-label="Research metrics" className="grid grid-cols-3 gap-3 sm:gap-5">
        {[
          ["Citations", scholarStats.citations],
          ["h-index", scholarStats.hIndex],
          ["i10-index", scholarStats.i10Index],
        ].map(([label, value]) => (
          <div key={label} className="card text-center !p-4 sm:!p-6">
            <div className="text-3xl font-bold text-white sm:text-4xl">{value}</div>
            <div className="mt-1 text-xs text-slate-400 sm:text-sm">{label}</div>
          </div>
        ))}
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold text-white">Selected research</h2>
          <Link href="/publications" className="text-sm text-accent hover:text-accent-soft">All →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {publications.map((p) => (
            <a key={p.title} href={SCHOLAR_URL} target="_blank" rel="noopener noreferrer" className="card flex flex-col">
              <span className="text-xs text-accent">{p.year} · {p.citations} citations</span>
              <h3 className="mt-2 line-clamp-4 font-semibold leading-snug text-white">{p.title}</h3>
              <p className="mt-auto pt-4 text-xs text-slate-500">{p.venue.split(",")[0]}</p>
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-white">Focus areas</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => <span key={s} className="chip">{s}</span>)}
        </div>
      </section>
    </div>
  );
}
