# MQTT Design

Broker

EMQX 5.x

Protocol

MQTT over TLS

---

Example Topics

windops/device/{imei}/telemetry

windops/device/{imei}/status

windops/device/{imei}/alarm

windops/device/{imei}/event

windops/device/{imei}/command

---

Payload

JSON

Example

{
    "imei":"123456789",
    "temperature":35.5,
    "voltage":230,
    "current":4.5,
    "power":1.25,
    "status":"online",
    "timestamp":"2026-07-20T10:00:00Z"
}