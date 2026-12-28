"use client";
import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler } from "chart.js";

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

interface Metrics {
  cpu_usage: number; memory_used: number; memory_total: number;
  disk_used: number; disk_total: number; temperature: number;
  uptime: number; net_in: number; net_out: number;
}

export default function MetricsPage() {
  const [data, setData] = useState<Metrics[]>([]);

  useEffect(() => {
    const tick = () =>
      fetch("/api/metrics")
        .then((r) => r.json())
        .then((json) => setData((prev) => [...prev.slice(-29), json]))
        .catch(console.error);
    tick();
    const id = setInterval(tick, 2000);
    return () => clearInterval(id);
  }, []);

  const l = data.at(-1);
  const gb = (n: number) => (n / 1e9).toFixed(1);

  return (
    <div>
      <h1 className="page-title">System Metrics</h1>
      <p className="page-sub">Live stats from my home server, refreshed every 2 seconds.</p>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        <Stat label="CPU" value={l && `${l.cpu_usage.toFixed(1)}%`} />
        <Stat label="Temperature" value={l && `${l.temperature.toFixed(1)}°C`} />
        <Stat label="Uptime" value={l && `${Math.round(l.uptime / 60)} min`} />
        <Stat label="Memory" value={l && `${gb(l.memory_used)} / ${gb(l.memory_total)} GB`} />
        <Stat label="Disk" value={l && `${gb(l.disk_used)} / ${gb(l.disk_total)} GB`} />
        <Stat label="Network ↓ / ↑" value={l && `${(l.net_in / 1e6).toFixed(1)} / ${(l.net_out / 1e6).toFixed(1)} MB`} />
      </div>

      {data.length > 1 && (
        <div className="card mt-6 h-64 sm:h-80">
          <Line
            options={{
              responsive: true,
              maintainAspectRatio: false,
              animation: false,
              plugins: { legend: { display: false } },
              scales: {
                x: { display: false },
                y: { grid: { color: "rgba(255,255,255,0.06)" }, ticks: { color: "#94a3b8" }, suggestedMin: 0, suggestedMax: 100 },
              },
            }}
            data={{
              labels: data.map((_, i) => String(i)),
              datasets: [{
                label: "CPU Usage (%)",
                data: data.map((d) => d.cpu_usage),
                borderColor: "#7c9cff",
                backgroundColor: "rgba(124,156,255,0.15)",
                fill: true,
                tension: 0.35,
                pointRadius: 0,
              }],
            }}
          />
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="card !p-4 sm:!p-5">
      <div className="text-xs text-slate-400 sm:text-sm">{label}</div>
      <div className="mt-1 break-words text-lg font-semibold text-white sm:text-xl">{value || "…"}</div>
    </div>
  );
}
