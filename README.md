# FinBoma Smart Account Management System

This repository contains the backend for FinBoma — a production-ready fintech web application.

Overview:
- Django + Django REST Framework backend
- PostgreSQL, Redis, Celery
- JWT-based auth, email verification, role-based access

See `./.env.example` for required environment variables and `docker-compose.yml` for a quick local setup.

To run locally (requires Docker):

```bash
cp .env.example .env
docker-compose up --build
```

Frontend (dev):

```bash
cd frontend
npm install
npm run dev
```

Generate demo data:

```bash
docker-compose run backend python scripts/seed_demo.py
```
"# finboma" 
