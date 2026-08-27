"use client";

// Карточка РЕАЛЬНОГО товара из prices.db
import type { Product } from "@/data";

const fmt = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });

export default function ProductCard({ p }: { p: Product }) {
  const diff = p.price - p.prevPrice;
  const dropped = diff < 0;
  const rose = diff > 0;
  const reached = p.target > 0 && p.price <= p.target;

  // прогресс к целевой цене: от первой увиденной цены до target
  const range = Math.max(p.prevPrice - p.target, 1);
  const progress = Math.min(100, Math.max(0, ((p.prevPrice - p.price) / range) * 100));

  return (
    <a
      href={p.url || undefined}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-2xl border border-white/10 bg-zinc-900/80 p-4 transition hover:border-amber-400/40 hover:bg-zinc-900"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="line-clamp-3 text-sm font-medium leading-snug text-zinc-100">
          {p.title}
        </h3>
        {reached && (
          <span className="shrink-0 rounded-lg bg-emerald-400/15 px-2 py-0.5 text-xs font-bold text-emerald-300">
            цель ✓
          </span>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-xl font-bold text-amber-400">{fmt.format(p.price)} ₽</span>
        {diff !== 0 && (
          <span className={`text-xs font-semibold ${dropped ? "text-emerald-400" : "text-rose-400"}`}>
            {dropped ? "▼" : "▲"} {fmt.format(Math.abs(diff))}
          </span>
        )}
      </div>

      {p.target > 0 && (
        <div className="mt-3">
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full transition-all ${reached ? "bg-emerald-400" : "bg-amber-400"}`}
              style={{ width: `${reached ? 100 : progress}%` }}
            />
          </div>
          <div className="mt-1 flex justify-between text-[11px] text-zinc-500">
            <span>цель: {fmt.format(p.target)} ₽</span>
            <span>было: {fmt.format(p.prevPrice)} ₽</span>
          </div>
        </div>
      )}

      <div className="mt-2 flex items-center justify-between text-xs text-zinc-500">
        <span>проверка: {p.checkedAt || "—"}</span>
        {p.notified && <span className="text-amber-400">🔔 алерт отправлен</span>}
      </div>
    </a>
  );
}
