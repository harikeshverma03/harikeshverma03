export const metadata = { title: "Services — Harikesh Verma" };

const services = [
  { title: "NAS Login", url: "https://nas.harikeshverma03.com" },
  { title: "Media Server", url: "https://media.harikeshverma03.com" },
  { title: "Radarr", url: "https://radarr.harikeshverma03.com" },
  { title: "Jackett", url: "https://jackett.harikeshverma03.com" },
  { title: "Torrent Client", url: "https://torrent.harikeshverma03.com" },
];

export default function ServicesPage() {
  return (
    <div>
      <h1 className="page-title">Services</h1>
      <p className="page-sub">Self-hosted services running on my home lab.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {services.map((s) => (
          <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="card block">
            <h2 className="text-lg font-semibold text-white">{s.title} <span className="text-accent">↗</span></h2>
            <p className="mt-1 break-all text-sm text-slate-500">{s.url.replace("https://", "")}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
