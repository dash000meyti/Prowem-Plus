# ۰۴ — مدل داده

هم‌تراز بخش Backend Requirements سند CX/Support.

## موجودیت‌ها

### Customer
`id`, `company`, `club?`, `contacts[]`, `plan`, `status`

### User
`id`, `customerId?`, `name`, `email`, `role`, `permissions[]`, `lastLogin?`

### Event
`id`, `customerId`, `name`, `venue`, `startAt`, `endAt`, `status`

وضعیت رویداد: `DRAFT | SETUP | READY | LIVE | COMPLETED | CANCELLED`

### ReadinessCheck
`id`, `eventId`, `checkType`, `status`, `lastCheckedAt`, `errorCode?`, `message?`, `metadata?`

پیشنهاد جدول: `readiness_check`

### Ticket
هویت: `customerId`, `userId`, `eventId?`  
طبقه‌بندی: `category`, `subcategory?`, `priority`  
عملیات: `assigneeId?`, `team?`, `slaDueAt?`  
ارتباطات: `subject`, `description`, `attachments?`  
ممیزی: `createdAt`, `updatedAt`, `resolvedAt?`, `resolution?`, `resolutionCode?`, `internalNote?`, `customerNote?`  
لینک: `incidentId?`, `affectedService?`

Priority: `P1 | P2 | P3 | P4`

### ServiceStatus
`serviceId`, `name`, `currentStatus`, `lastCheckedAt`, `uptime`

### Incident
`id`, `serviceId`, `eventId?`, `severity`, `startedAt`, `resolvedAt?`, `publicMessage`, `status`

### Feedback
`id`, `customerId`, `eventId?`, `ticketId?`, `csat?`, `nps?`, `comment?`, `createdAt`

## موجودیت‌های کمکی Event Care (فرانت/عملیات)

### OperationalIssue
مسائل عملیاتی داخل رویداد که ممکن است به تیکت لینک شوند یا نشوند.

### LiveMatchState
وضعیت زنده هر بازی برای Live Event Control.

### PostEventReport
خلاصه بعد از رویداد برای retention و بهبود.

## روابط کلیدی

```
Customer → Event → Ticket → Incident → Resolution → Feedback
Customer → User
Event → ReadinessCheck
Event → OperationalIssue → Ticket?
```

طراحی سیستم پشتیبانی باید حول **چرخه عمر رویداد** باشد، نه فقط فرم تیکت.
