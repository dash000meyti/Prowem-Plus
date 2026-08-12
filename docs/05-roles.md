# ۰۵ — نقش‌ها و دسترسی‌ها

بر اساس بخش Roles & Permissions سند.

## نقش‌ها در این دمو

| نقش UI | نقش دامنه | مسیر ورودی |
|--------|-----------|------------|
| Organizer | `ORGANIZER` | `/dashboard` |
| Support Agent | `SUPPORT_AGENT` | `/support` |
| Account Manager | `ACCOUNT_MANAGER` | `/dashboard` (+ صف پشتیبانی) |

## ماتریس قابلیت (هدف بک‌اند)

### CUSTOMER / ORGANIZER
- ایجاد تیکت
- مشاهده تیکت‌های خود
- مشاهده readiness رویداد
- مدیریت Live Control و Operational Issues رویداد خود

### SUPPORT AGENT
- مدیریت تیکت‌ها
- یادداشت داخلی
- تغییر status / priority
- مشاهده event context و incidents

### SUPPORT LEAD
- تخصیص agent
- مدیریت SLA
- مشاهده analytics

### ACCOUNT MANAGER
- مشاهده سلامت مشتری
- رویدادها، تیکت‌ها، feedback

### ADMIN
- مدیریت کاربران، نقش‌ها، تنظیمات سیستم

## احراز هویت فعلی

فقط cookie ماک `prowem_session` برای پروتوتایپ فرانت. بک‌اند باید auth واقعی (JWT/Session) و enforcement سمت سرور را پیاده کند.
