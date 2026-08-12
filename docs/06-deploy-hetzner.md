# ۰۶ — استقرار روی Hetzner

این راهنما برای یک VPS ساده Hetzner با Docker است. SSL و Nginx خارج از اسکوپ این ریپو هستند؛ در صورت نیاز می‌توانید جلوی پورت ۳۰۰۰ یک reverse proxy جدا بگذارید.

## پیش‌نیاز روی سرور

- Docker Engine
- Docker Compose plugin
- دسترسی SSH
- پورت `3000` باز در فایروال (یا فقط روی localhost اگر proxy دارید)

## استقرار

```bash
git clone <REPO_URL> prowem-event-care
cd prowem-event-care
docker compose up -d --build
```

بررسی:

```bash
docker compose ps
curl http://localhost:3000
```

آدرس عمومی (مثال): `http://YOUR_SERVER_IP:3000`

## به‌روزرسانی

```bash
git pull
docker compose up -d --build
```

## متغیر محیطی

در صورت آماده‌بودن API بک‌اند، در `docker-compose.yml`:

```yaml
environment:
  - NEXT_PUBLIC_API_URL=https://api.your-domain.com
```

توجه: چون `NEXT_PUBLIC_*` در build time تزریق می‌شود، بعد از تغییر باید image را دوباره build کنید.

## لاگ‌ها

```bash
docker compose logs -f web
```

## توقف

```bash
docker compose down
```
