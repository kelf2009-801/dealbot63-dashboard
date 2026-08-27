// Товары больше не захардкожены — грузятся из public/data.json,
// который генерируется из РЕАЛЬНОЙ prices.db скриптом export_data.py

export type Product = {
  id: number;
  sku: string;
  title: string;
  url: string;
  price: number;      // текущая цена
  prevPrice: number;  // цена на прошлой проверке
  target: number;     // целевая цена (когда бот пришлёт алерт)
  alertType: string;
  alertValue: number;
  notified: boolean;
  checkedAt: string;
};
