# WindOps SCADA Architecture

## High Level Architecture

RTU / Embedded Device

↓

MQTT over TLS

↓

EMQX Broker

↓

MQTT Consumer Service

↓

Backend API

↓

TimescaleDB / MySQL

↓

WebSocket

↓

React Dashboard

---

## Backend Modules

- Authentication
- User Management
- Customer Management
- Device Management
- MQTT Service
- Dashboard Service
- Alarm Service
- Report Service
- Notification Service

---

## Frontend Modules

- Login
- Dashboard
- Device Management
- Customer Management
- Alarm Center
- Reports
- Analytics
- Settings