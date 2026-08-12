# ۰۳ — قرارداد API (برای تیم بک‌اند)

این فرانت‌اند امروز از `lib/mock` می‌خواند. با تنظیم `NEXT_PUBLIC_API_URL`، لایه `lib/api/*` به REST واقعی سوئیچ می‌کند.

Base URL نمونه: `https://api.prowem.example`

همه پاسخ‌ها JSON. احراز هویت در نسخه بعدی (Bearer / Session).

## Events

### `GET /events`
لیست رویدادها. Query اختیاری: `customerId`

### `GET /events/:id`
جزئیات یک رویداد

### `GET /events/:id/readiness`
آرایه `ReadinessCheck[]`

### `GET /events/:id/live`
آرایه `LiveMatchState[]`

### `GET /events/:id/issues`
آرایه `OperationalIssue[]`

### `GET /events/:id/report`
یک `PostEventReport` یا `404`

## Tickets

### `GET /tickets`
Query: `eventId`, `customerId`, `status`, `priority`

### `GET /tickets/:id`

### `POST /tickets`
بدنه حداقل:

```json
{
  "customerId": "cust_vienna_fc",
  "userId": "user_organizer",
  "eventId": "evt_vienna_youth_2026",
  "category": "STREAMING",
  "priority": "P1",
  "subject": "...",
  "description": "..."
}
```

### `PATCH /tickets/:id`
فیلدهای قابل تغییر: `status`, `priority`, `assigneeId`, `internalNote`, `customerNote`, `resolution`, `resolutionCode`

چرخه وضعیت:

`OPEN → IN_PROGRESS → WAITING → RESOLVED` (+ `REOPENED`)

## Services & Incidents

### `GET /services`
وضعیت سلامت سرویس‌ها

### `GET /incidents`
Query: `eventId`, `status`

### `GET /incidents/:id`

## Feedback

### `GET /feedback?eventId=`
### `POST /feedback`

```json
{
  "customerId": "cust_vienna_fc",
  "eventId": "evt_vienna_spring",
  "ticketId": "tkt_resolved_spring",
  "csat": 5,
  "nps": 9,
  "comment": "..."
}
```

## قوانین کسب‌وکار مهم برای بک‌اند

1. **Match-day escalation:** اگر رویداد `LIVE` باشد یا incident بحرانی تشخیص داده شود → اولویت حداقل `P1`، attach event context، شروع SLA، audit.
2. **SLA due_at** بر اساس priority + plan مشتری + timing رویداد محاسبه و ذخیره شود.
3. برای هر transition تیکت، timestamp ذخیره شود.
4. Incident پلتفرم از Ticket مشتری جداست ولی قابل لینک است (`ticket.incidentId`).

## وضعیت فعلی فرانت

Routeهای موقت Next برای دمو mutation:

- `GET|POST /api/tickets`
- `GET|PATCH /api/tickets/:id`

این routeها فقط mock داخل همین اپ هستند و پس از آماده‌شدن بک‌اند حذف یا پروکسی می‌شوند.
