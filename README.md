# Knowledge Representation Platform

An AI-powered lakehouse data platform that enables users to ingest, transform, query, and model data at scale — without managing infrastructure or risking data integrity.

> Detailed documentation: [Backend](./backend/README.md) | [Frontend](./frontend/README.md) | [Knowledge Base / Wiki](./docs/wiki/00-INDEX.md)

---

## Table of Contents

1. [Core Philosophy](#core-philosophy)
2. [System Architecture](#system-architecture)
3. [Tech Stack](#tech-stack)
4. [Infrastructure Services](#infrastructure-services)
5. [Getting Started](#getting-started)
6. [Design Rules](#design-rules)
7. [Changelog](#changelog)

---

## Core Philosophy

> **Separate Storage, Compute, and Control Planes**

1. **Object Storage is the source of truth** — all datasets stored as Parquet in MinIO
2. **Compute is stateless** — DuckDB / Spark / Pandas with no side effects
3. **PostgreSQL stores only metadata** — never actual dataset rows

---

## System Architecture

```
                    ┌────────────────────┐
                    │     Frontend       │
                    │  React + Vite      │
                    └─────────┬──────────┘
                              │ HTTP / REST
                    ┌─────────▼──────────┐
                    │      FastAPI       │
                    │   Control Plane    │
                    │   /api/v1/*        │
                    └──────┬──────┬──────┘
                           │      │
              ┌────────────▼─┐  ┌─▼────────────┐
              │  PostgreSQL  │  │   RabbitMQ   │
              │  (Metadata)  │  │  (Job Queue) │
              └──────────────┘  └──────┬───────┘
                                       │
                              ┌────────▼────────┐
                              │  Celery Workers │
                              │ (Async Pipeline)│
                              └────────┬────────┘
                                       │
                              ┌────────▼────────┐
                              │     MinIO       │
                              │ (Parquet Store) │
                              └─────────────────┘
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 8, TypeScript 7, TailwindCSS 4, react-router-dom 7 |
| Backend API | FastAPI (Python 3.14), Uvicorn |
| Task Queue | Celery 5 + RabbitMQ |
| Metadata DB | PostgreSQL 16 (SQLAlchemy 2.1, psycopg 3, Alembic) |
| Object Storage | MinIO (S3-compatible) |
| Columnar Compute | DuckDB, PyArrow, Pandas — DuckDB powers both live AI Query reads and, above a configurable size threshold, large-scale (10-100GB) ingestion transform execution directly against MinIO |
| ML | scikit-learn, XGBoost |
| Auth | JWT (python-jose + bcrypt) |
| Package Managers | uv (backend), npm (frontend) |

---

## Infrastructure Services

All services run via Docker Compose (`backend/docker-compose.yml`).

| Service | Port(s) | Purpose |
|---|---|---|
| PostgreSQL 16 | 5434 (host) → 5432 (container) | Metadata storage |
| MinIO (AIStor Free) | 9000 (API), 9001 (Console) | Parquet file storage |
| RabbitMQ 3.13 | 5672 (AMQP), 15672 (Management) | Celery task broker |

---

## Getting Started

### Prerequisites

- Python 3.14+, Node.js 18+, Docker + Docker Compose, `uv`
- AIStor Free license: get a key from https://min.io/download and add `MINIO_LICENSE=<key>` to a
  `.env` file in the repo root (gitignored; Docker Compose reads it automatically). Upstream
  `minio/minio` images are no longer published.

### Run everything

```bash
make run
```

Starts Docker services, applies pending database migrations (`alembic upgrade head`)
then FastAPI backend and React frontend. Ctrl+C stops all.

### Individual commands

```bash
make docker-up      # Start Docker services only
make backend        # Start backend (also starts Docker)
make frontend       # Start frontend dev server
make docker-down    # Stop Docker services
```

### Celery worker (separate terminal)

```bash
cd backend
celery -A celery_app worker --loglevel=info
```

For full setup details see [backend/README.md](./backend/README.md) and [frontend/README.md](./frontend/README.md).

---

## Design Rules

Product users, desktop workflows, and redesign constraints are recorded in
[PRODUCT.md](./PRODUCT.md). Proposed visual changes are reviewed as mockups before
implementation; the current revision is linked from the frontend design-system section.
The approved desktop system is documented in [DESIGN.md](./DESIGN.md): compact
workbench chrome, slate navigation with the existing lifecycle groups, and wide data
surfaces with browsing and metadata available on demand.

### Must follow

- Raw data is **never stored in a database**
- All datasets stored as **Parquet in MinIO**
- DB connections are **read-only**
- Transformations are **immutable + versioned**
- PostgreSQL holds **metadata only**

### Never do

- Load large datasets into PostgreSQL
- Query user production DB directly
- Overwrite raw Parquet files
- Use Pandas for datasets > 1 GB

---

## Changelog

### 2026-10-18 — MinIO image switched to AIStor Free

- `minio/minio` is unmaintained and no longer pullable from Docker Hub or Quay; `docker-compose.yml`
  now uses `quay.io/minio/aistor/minio`
- The license key is passed as `MINIO_LICENSE` from the repo-root `.env` (AIStor reads the key
  content from this undocumented variable). If it is unset, `make docker-up` stops with
  `required variable MINIO_LICENSE is missing a value` instead of starting a MinIO that denies
  every S3 call with `No license is installed`

### 2026-10-18 — Frontend and backend dependency upgrade

- Frontend: React 19, Vite 8, TypeScript 7, Tailwind 4, react-router-dom 7 (see `frontend/README.md`)
- Backend: all packages refreshed in `uv.lock`; SQLAlchemy 2.1 defaults to psycopg 3, so
  `psycopg2-binary` was replaced by `psycopg[binary]` (see `backend/README.md`)

### 2026-08-06 — PostgreSQL host port changed

- Mapped the development PostgreSQL service to host port `5434` to avoid conflicts with other local PostgreSQL containers; it continues to use port `5432` within Docker.

### 2026-07-16 — Pipeline Studio: DuckDB scale engine + cross-dataset joins

- Ingestion transform runs above a configurable size threshold now execute on a streaming DuckDB
  engine (reading/writing Parquet directly against MinIO) instead of pandas, so imports scale
  from MB up to 10-100GB without buffering the dataset in memory; file uploads also now stream to
  storage instead of buffering in RAM. The transform builder ("Pipeline Studio", née Data
  Transform) gained a cross-dataset `join` step. Platform-wide change — see `backend/README.md`
  and `frontend/README.md` for full detail.

### 2026-07-16 — Makefile applies Alembic migrations on startup

- `make run` and `make backend` now run `alembic upgrade head` in `backend/` right after Docker
  services are up, before starting the API server. Required now that `backend/main.py` no longer
  calls `Base.metadata.create_all()` — a fresh database has no tables until migrations run. See
  `backend/README.md` § Database Migrations.

### 2026-07-10 — Backend knowledge base wiki added

- Added `docs/wiki/` — a plain-language, code-free knowledge base explaining backend architecture,
  concepts, modules, data model, API surface, developer patterns, the ingestion journey, and how the
  system is designed to grow. Complements `backend/README.md` (setup/quick-reference) rather than
  replacing it.

### 2026-06-17 — Live query/compute layer over latest version

- DuckDB query layer (`/api/v1/query`) now reads dataset Parquet directly from MinIO via `httpfs`,
  always resolving the **latest version** — realising the stateless-compute principle for EDA
  Dashboards, Query Studio, and Data Transform preview.
- Ingestion can now version a changed schema as-is ("accept new schema"), and all downstream
  features read the latest version, so a new schema propagates everywhere automatically.

### 2026-06-06 — Three-file README split

- Root README reduced to platform overview and getting started
- `backend/README.md` created with full backend module, API, and pipeline detail
- `frontend/README.md` created with full frontend structure, routing, and state management detail

### 2026-06-06 — Data Ingestion Pipeline Architecture

- Defined full 11-step ingestion pipeline with Celery async execution
- Schema inference, diff detection, mapping rule persistence, and versioned MinIO storage

### 2026-06-06 — Backend Bootstrap

- FastAPI + JWT auth, PostgreSQL via SQLAlchemy 2.0, MinIO + RabbitMQ services
- Switched to `uv` + `pyproject.toml`, Makefile for unified dev workflow

### 2026-10-18 — Desktop product brief and visual review

- Added `PRODUCT.md` to record the combined analyst and pipeline-engineer audience,
  desktop scope, and mockup approval workflow for the visual redesign.

### 2026-10-18 — Approved desktop visual system

- Implemented the approved compact workspace with existing sidebar groups, wider data
  previews and on-demand dataset browsing. Added `DESIGN.md` as the reusable visual
  reference; frontend behavior and validation are detailed in `frontend/README.md`.

---

Developed by **Bit Bandits**.
