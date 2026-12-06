---
"@gokceno/bebop-server": minor
---

B1: events ve alt tablolarına index (migration 0005, IF NOT EXISTS), GraphQL `events` sorgusunda `limit` üst sınırı (varsayılan 100, `limits.max_limit`), opsiyonel saklama temizliği (`retention.days`, varsayılan kapalı; 200'lük partilerle siler).
