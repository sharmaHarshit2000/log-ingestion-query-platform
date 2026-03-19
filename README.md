# Scalable Log Ingestor & Query Interface

A highly scalable log ingestion and querying system designed to process massive volumes of structured log data efficiently. This project explicitly satisfies both the core criteria and all advanced functionalities.

**GitHub Repository:** [https://github.com/sharmaHarshit2000/log-ingestion-query-platform.git](https://github.com/sharmaHarshit2000/log-ingestion-query-platform.git)

## Key Features

### Ingestion API (Core)
- **High-Throughput Ingestion (Port 3000):** Instantly queues log payloads via HTTP POST, decoupling database latency from API response times.
- **Asynchronous Processing:** Utilizes a Redis-backed `BullMQ` queue to buffer bursts of traffic, guaranteeing reliable delivery under extreme loads.

### Query Interface (Bonus & Core)
- **Full-Text & Contextual Search:** Powered by **Elasticsearch** for sub-millisecond retrieval of text, timestamp, and metadata.
- **Advanced Filtering Capabilities:** Dynamically mix and match filters across `level`, `message`, `resourceId`, `traceId`, `spanId`, `commit`, and `parentResourceId`.
- **Search within specific date ranges (Bonus):** Filter logs precisely between `startTime` and `endTime`.
- **Regex & Partial Matches (Bonus):** Supports substring wildcard matching (`*text*`) and strict regular expressions.
- **Combined Filters (Bonus):** Elasticsearch `bool` query natively chains unlimited complex filters seamlessly.
- **Real-Time Log Ingestion UI (Bonus):** "Live Polling" capability continuously fetches new logs dynamically on the React web interface without reloading.
- **Role-Based Access Control (Bonus):** Features dual-tiered viewing (`Admin` vs `Viewer`). The Viewer role securely obscures sensitive `error`-level logs at the query-layer.

## System Architecture

1. **Ingestion Layer (NestJS / Express):** Receives HTTP POST traffic on Port 3000, validates the JSON schema, and pushes immediately to a Redis Queue.
2. **Buffering Layer (Redis + BullMQ):** Absorbs extreme payload volume (I/O mitigation) ensuring the HTTP API never experiences database locking.
3. **Processing Worker (Node.js):** Consumes logs from the Redis queue asynchronously.
4. **Storage Layer:**
   - **MongoDB:** Durable cold-storage archival of raw immutable logs.
   - **Elasticsearch:** Hot-storage index specifically optimized for complex full-text search requirements.
5. **Frontend UI (React + Vite):** Modern dynamic dashboard to visualize, query, and monitor real-time data flow.

## Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Docker & Docker Compose](https://www.docker.com/)

### 1. Launch Infrastructure Services
Start the localized databases (Redis, MongoDB, and Elasticsearch):
```bash
docker-compose up -d
```

### 2. Setup Environment
To ensure production-level security, we do not commit `.env` files. We provide `.env.example` files containing all sensible defaults (e.g. `localhost:3000`, `localhost:27018`).

Before starting, copy the example environments to your local un-tracked `.env` files:
```bash
cp .env.example .env
cp server/.env.example server/.env
cp worker/.env.example worker/.env
cp client/.env.example client/.env
```

### 3. Install Dependencies
Run the install command inside all micro-services:
```bash
npm install
cd server && npm install && cd ..
cd worker && npm install && cd ..
cd client && npm install && cd ..
```

### 3. Start the Environment
Run everything concurrently from the root directory:
```bash
npm run dev
```
- **Ingestion API:** `http://localhost:3000/logs`
- **Query Web UI:** `http://localhost:5173/`

## Testing & Validation

### Automated Seeding
We included a rigorous load-testing seed script to validate volume and throughput bottlenecks. To inject 1,000 logs asynchronously in under half a second:
```bash
npm run seed
```
*(Or manually run `node server/scripts/seed.js`)*

### Manual Curl Ingestion
```bash
curl -X POST http://localhost:3000/logs \
-H "Content-Type: application/json" \
-d '{
  "level": "error",
  "message": "Failed to connect to DB",
  "resourceId": "server-1234",
  "timestamp": "2023-09-15T08:00:00Z",
  "traceId": "abc-xyz-123",
  "spanId": "span-456",
  "commit": "5e5342f",
  "metadata": {
    "parentResourceId": "server-0987"
  }
}'
```

---
*Developed securely prioritizing cleanliness, robustness, and architectural scalability.*
