# PROWEM Event Care

فرانت‌اند پروتوتایپ سرویس **Event Care** برای پلتفرم [PROWEM](https://prowem.com/index.php) — لایه مراقبت و کنترل رویداد فوتبالی.

- UI سایت: **انگلیسی**
- مستندات این ریپو: **فارسی**
- داده: **Mock** پشت لایه API آماده اتصال به بک‌اند
- استقرار: **Dockerfile ساده** + `docker-compose`

## اجرای لوکال

```bash
npm install
npm run dev
```

باز کردن: [http://localhost:3000](http://localhost:3000)

ورود ماک از `/login` با نقش‌های Organizer / Support Agent / Account Manager.

## اجرای با Docker

```bash
docker compose up -d --build
```

سرویس روی پورت `3000` در دسترس است. راهنمای Hetzner: [docs/06-deploy-hetzner.md](docs/06-deploy-hetzner.md)

## ساختار مهم

| مسیر | نقش |
|------|-----|
| `app/` | صفحات App Router (لندینگ، داشبورد، پشتیبانی) |
| `lib/types/` | مدل دامنه هم‌تراز سند CX/Support |
| `lib/mock/` | سناریوی دمو و fixtures |
| `lib/api/` | قرارداد کلاینت (mock امروز / REST فردا) |
| `docs/` | مستندات فارسی برای تیم |

## اتصال به بک‌اند

وقتی API آماده شد، `NEXT_PUBLIC_API_URL` را تنظیم کنید. جزئیات endpointها در [docs/03-api-contract.md](docs/03-api-contract.md).

## مستندات

1. [مروری بر محصول](docs/01-overview.md)
2. [محصول Event Care](docs/02-product-event-care.md)
3. [قرارداد API](docs/03-api-contract.md)
4. [مدل داده](docs/04-data-model.md)
5. [نقش‌ها و دسترسی‌ها](docs/05-roles.md)
6. [استقرار روی Hetzner](docs/06-deploy-hetzner.md)

## خارج از اسکوپ این نسخه

- بک‌اند واقعی / دیتابیس / ایمیل
- Zendesk یا CRM کامل
- Sponsor / Fan Club
- Nginx و SSL داخل همین ریپو
