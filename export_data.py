#!/usr/bin/env python3
"""Экспорт реальных товаров из prices.db -> public/data.json

Читает ОБЕ копии базы DealBot63 (источник и рабочую), склеивает по URL.
Чтобы товар появился на дашборде: добавить через бота, затем
  python export_data.py   (или дождаться cron-обновления)
"""
import json
import sqlite3
from datetime import datetime, timezone, timedelta
from pathlib import Path

DBS = [
    Path(r"D:/bot_ozon/prices.db"),
    Path(r"D:/Hermes_Projects/Bots/DealBot63/bot_ozon/prices.db"),
]
OUT = Path(__file__).parent / "public" / "data.json"
MSK = timezone(timedelta(hours=3))


def to_ts(v):
    """last_check может быть float-unixepoch или строкой — приводим к float."""
    if v is None or v == "" or v == 0:
        return 0.0
    if isinstance(v, (int, float)):
        return float(v)
    for fmt in ("%Y-%m-%d %H:%M:%S", "%Y-%m-%d %H:%M:%S.%f", "%Y-%m-%dT%H:%M:%S"):
        try:
            return datetime.strptime(str(v), fmt).replace(tzinfo=MSK).timestamp()
        except ValueError:
            pass
    try:
        return float(v)
    except (TypeError, ValueError):
        return 0.0


merged = {}
for db in DBS:
    if not db.exists():
        continue
    con = sqlite3.connect(db)
    cur = con.cursor()
    try:
        rows = cur.execute(
            "SELECT id, sku, title, url, current_price, target_price, last_price, "
            "alert_type, alert_value, notified, created_at, last_check "
            "FROM tracked_products ORDER BY id"
        ).fetchall()
    except sqlite3.OperationalError:
        con.close()
        continue
    for (pid, sku, title, url, cur_p, tgt_p, last_p, atype, avalue,
         notified, created, checked) in rows:
        key = (url or title or f"{db.name}:{pid}").strip().lower()
        ts = to_ts(checked)
        rec = {
            "id": pid,
            "sku": sku or "",
            "title": title or "—",
            "url": url or "",
            "price": round(cur_p or 0, 2),
            "prevPrice": round(last_p or cur_p or 0, 2),
            "target": round(tgt_p or 0, 2),
            "alertType": atype or "amount",
            "alertValue": round(avalue or 0, 2),
            "notified": bool(notified),
            "checkedAt": datetime.fromtimestamp(ts, MSK).strftime("%d.%m %H:%M") if ts else "",
        }
        old = merged.get(key)
        if old is None or ts >= to_ts(old.get("checkedAt")):
            merged[key] = rec
    con.close()

products = sorted(merged.values(), key=lambda p: p["id"])
meta = {
    "source": " + ".join(str(d) for d in DBS if d.exists()),
    "bot": "DealBot63",
    "exportedAt": datetime.now(MSK).strftime("%d.%m.%Y %H:%M MSK"),
    "count": len(products),
}
OUT.write_text(json.dumps({"meta": meta, "products": products}, ensure_ascii=False, indent=2),
               encoding="utf-8")
print(f"OK: {len(products)} товаров -> {OUT}")
