// Серверная часть Next.js: читает data.json ОДИН раз при сборке/рендер
// и передаёт данные в клиентский дашборд. Так делает бэкенд — без запросов
// к базе из браузера.
import Dashboard from "@/components/Dashboard";
import data from "@/../public/data.json";
import type { Product } from "@/data";

export default function Home() {
  const products = data.products as Product[];
  return <Dashboard products={products} exportedAt={data.meta.exportedAt} />;
}
