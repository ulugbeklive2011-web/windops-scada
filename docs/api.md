# Backend REST API

Authentication

POST /api/auth/login

POST /api/auth/logout

POST /api/auth/refresh

---

Customers

GET /api/customers

POST /api/customers

PUT /api/customers/{id}

DELETE /api/customers/{id}

---

Devices

GET /api/devices

POST /api/devices

PUT /api/devices/{id}

DELETE /api/devices/{id}

POST /api/devices/replace

---

Dashboard

GET /api/dashboard

GET /api/dashboard/live

---

Telemetry

GET /api/telemetry

GET /api/device/{id}/history

---

Alarms

GET /api/alarms

POST /api/alarm/ack

---

Reports

GET /api/report/daily

GET /api/report/monthly