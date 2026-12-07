---
"@gokceno/bebop-server": patch
---

events: `total` istenmezse COUNT(*) çalışmaz (null döner); `eventName.in` koşulu parantezlendi — diğer filtrelerle AND'lenince tarih/claim filtresini deliyordu.
