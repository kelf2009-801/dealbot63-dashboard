"use client";

// Клиентская «живая» часть: useState + фильтрация без перезагрузки.
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/data";

const fmt = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });

export default function Dashboard({
  products,
  exportedAt,
}: {
  products: Product[];
  exportedAt: string;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      products.filter((p) =>
        (p.title + " " + p.sku).toLowerCase().includes(query.toLowerCase())
      ),
    [query, products]
  );

  const dropped = products.filter((p) => p.price < p.prevPrice).length;
  const targets = products.filter((p) => p.target > 0 && p.price <= p.target).length;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8">
        <div className="mb-2 inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs text-amber-300">
          DealBot63 · живые данные из prices.db
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">
          Дашборд <span className="text-amber-400">React + Next.js</span>
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Товары, которые ты отслеживаешь ботом. Поиск фильтрует мгновенно — без перезагрузки.
        </p>
      </header>

      <section className="mb-8 grid grid-cols-3 gap-3">
        {[
          { label: "Отслеживается", value: fmt.format(products.length) },
          { label: "Цена упала", value: fmt.format(dropped) },
          { label: "Цель достигнута", value: fmt.format(targets) },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/10 bg-zinc-900/80 p-4">
            <div className="text-2xl font-bold text-amber-400">{s.value}</div>
            <div className="mt-1 text-xs text-zinc-500">{s.label}</div>
          </div>
        ))}
      </section>

      <div className="mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по названию или SKU…"
          className="w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-amber-400/50 sm:max-w-md"
        />
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center">
          <div className="text-3xl">📦</div>
          <p className="mt-3 text-sm text-zinc-400">
            Пока пусто. Добавь товар в <b className="text-amber-400">@DealBot63</b> — он появится здесь
            после обновления данных.
          </p>
        </div>
      ) : filtered.length ? (
        <section className="grid gap-3 sm:grid-cols-2">
          {filtered.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </section>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center text-sm text-zinc-500">
          Ничего не нашлось по «{query}» 🤷
        </div>
      )}

      <footer className="mt-10 text-center text-xs text-zinc-600">
        Показано {filtered.length} из {products.length} · данные сняты {exportedAt}
      </footer>
    </main>
  );
}
