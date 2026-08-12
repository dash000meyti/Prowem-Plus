# ۰۲ — محصول Event Care

## تعریف یک‌خطی

Event Care لایه‌ای است که **وضعیت واقعی رویداد** را می‌فهمد و **عملیات را به Support وصل می‌کند**.

## جریان اصلی

```
Event Readiness
  → Team / Service Readiness
  → Live Event Control
  → Operational Issue
  → PROWEM Support Ticket (در صورت مشکل سرویس)
  → Post-Event Report
```

### قبل از رویداد — Readiness

چک‌های داده‌محور (نه چک‌لیست ایستا):

- Teams
- Players
- Fixtures
- Venues
- Referees
- Live Scoring
- Streaming
- Graphics
- Payment Verification

وضعیت هر چک: `ready` | `warning` | `blocked`

### حین رویداد — Live Event Control

مدیر رویداد می‌بیند و مدیریت می‌کند:

- تأخیر بازی
- غیبت داور / تیم
- سلامت Live Score و Streaming

### مسیریابی مشکل

| نوع مشکل | مالک اقدام | نتیجه |
|----------|------------|--------|
| عملیاتی (داور نیامده، تیم تأخیر دارد) | برگزارکننده | Operational Issue داخل رویداد |
| سرویس PROWEM (Streaming / Live Score خراب) | Support | Ticket با Priority مناسب + Event Context |

### بعد از رویداد — Report

گزارش شامل:

- خلاصه اتفاقات
- تعداد مسائل و موارد حل‌شده
- تعداد تیکت‌های باز / P1
- پیشنهاد بهبود برای رویداد بعدی
- بازخورد CSAT / NPS (در صورت وجود)

## سناریوی دموی ماک

رویداد نمونه: **Vienna Youth Cup 2026**

1. یک تیم Payment Verification ندارد → `blocked` → رفع می‌شود → Event Ready
2. مسابقه شروع می‌شود → داور غایب → Operational Issue
3. Streaming خراب می‌شود → Ticket خودکار **P1** با event context
4. گزارش پس از رویداد (یا snapshot زنده) تولید می‌شود

## بسته تجاری پیشنهادی سند

Software subscription + Premium Event Care برای تورنمنت‌های بزرگ و مشتریان باارزش.
