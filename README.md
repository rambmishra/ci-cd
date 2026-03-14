# Full-Stack CI/CD Starter (Frontend + Backend)

This project contains:

- `frontend`: React + Vite application
- `backend`: Express API
- Separate deployment jobs for frontend and backend servers via GitHub Actions

## 1) Local Development

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:4000` by default.

## 2) Run with Docker

```bash
docker compose up --build
```

- Frontend: `http://localhost:8080`
- Backend: `http://localhost:4000`

## 3) CI/CD Workflow

The workflow file is:

- `.github/workflows/ci-cd.yml`

### CI jobs

- Build frontend
- Test backend

### CD jobs

- Deploy frontend to frontend server
- Deploy backend to backend server

Deploy runs only on pushes to `main`.

## 4) Required GitHub Secrets

### Frontend server secrets

- `FE_HOST`
- `FE_USER`
- `FE_SSH_KEY`
- `FE_PORT` (example: `22`)
- `FE_TARGET_DIR` (example: `/var/www/my-frontend`)

### Backend server secrets

- `BE_HOST`
- `BE_USER`
- `BE_SSH_KEY`
- `BE_PORT` (example: `22`)
- `BE_TARGET_DIR` (example: `/opt/my-backend`)
- `BE_ENV_FILE` (multi-line `.env` content, for example `PORT=4000`)

### Optional frontend build secret

- `BE_PUBLIC_API_URL` (example: `https://api.example.com`)

If set, frontend build uses this API URL.

## 5) Server Prerequisites

### Frontend server

- Nginx installed and serving `FE_TARGET_DIR`

### Backend server

- Node.js 20+
- PM2 installed globally

Install PM2:

```bash
npm install -g pm2
```
