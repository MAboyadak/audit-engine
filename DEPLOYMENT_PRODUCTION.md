### Audit Engine — Production Deployment Guide (PM2 + Nginx)

This document standardizes how we deploy the NestJS audit engine to production with zero downtime using PM2 behind Nginx. Follow it exactly to avoid environment drift and port conflicts.

---

### Overview
- **Runtime**: Node.js (via nvm), pinned to a specific version (match staging/local)
- **Process manager**: PM2 (cluster reloads = zero downtime)
- **Web entry**: Nginx reverse proxy → `127.0.0.1:3000`
- **Config**: `.env` file (do not commit)
- **Datastores**: Postgres (remote), Redis (local or remote)

---

### Prerequisites (one-time per server)
1) Install and load nvm
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"
```
2) Install the Node version we use (match staging/local)
```bash
nvm install 20.14.0
nvm alias default 20.14.0
nvm use 20.14.0
node -v   # expect v20.14.0
```
3) Install PM2 under this Node
```bash
npm i -g pm2
```
4) Nginx site config
- Keep a single upstream to the app on `127.0.0.1:3000`.
- Edit the site configuration and point to the app. Example HTTP-only:
```nginx
upstream audit_engine { server 127.0.0.1:3000; keepalive 32; }
server {
    listen 80;
    server_name your-domain.com;
    server_tokens off;
    location / {
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_read_timeout 60s;
        proxy_send_timeout 60s;
        proxy_pass http://audit_engine;
    }
    location = /health { proxy_pass http://audit_engine; }
}
```
Test & reload:
```bash
sudo nginx -t && sudo nginx -s reload
```

---

### First-time app setup (production)
1) Clone/sync repo and create `.env` from `env.example`
```bash
cd /path/to/your/project
cp env.example .env
# Edit .env with production DB/Redis and secrets (DO NOT COMMIT)
```
2) Ensure `package-lock.json` is committed from main branch to lock deps
3) Install and build with the pinned Node
```bash
export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"; nvm use 20.14.0
npm ci
npm run build
```
4) PM2 process definition
- We use `ecosystem.config.js` in the project root. Set `interpreter` to the nvm Node path (get with `nvm which 20.14.0`). Example:
```javascript
module.exports = {
  apps: [
    {
      name: 'audit-engine',
      script: 'dist/main.js',
      instances: 2,
      exec_mode: 'cluster',
      env: { NODE_ENV: 'production' },
      interpreter: '/path/to/.nvm/versions/node/v20.14.0/bin/node'
    },
    {
      name: 'audit-worker',
      script: 'dist/worker.js',
      instances: 2,
      exec_mode: 'fork',
      env: { NODE_ENV: 'production' },
      interpreter: '/path/to/.nvm/versions/node/v20.14.0/bin/node'
    }
  ]
};
```
5) Start and persist
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup    # run the printed systemd command once
```
6) Health check
```bash
curl -fsS http://127.0.0.1:3000/health
```

---

### Zero-downtime deploy (each release)
Use your deployment script or run manually over SSH:
```bash
export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"; nvm use 20.14.0
cd /path/to/your/project
git fetch --all --prune
git checkout main
git pull --ff-only

npm ci
npm run build

# Optional: run DB migrations if you use them
# npm run typeorm migration:run

pm2 reload audit-engine
pm2 reload audit-worker
curl -fsS http://127.0.0.1:3000/health
```

Why zero-downtime: PM2 replaces cluster workers one-by-one on the same port; Nginx continues routing to healthy workers.

---

### Rollback
```bash
export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"; nvm use 20.14.0
cd /path/to/your/project
git checkout <previous-tag-or-commit>
npm ci
npm run build
pm2 reload audit-engine
pm2 reload audit-worker
```

---

### Health & graceful shutdown (already in code)
- `/health` endpoint is available for monitoring.
- The HTTP app handles `SIGINT`/`SIGTERM` to drain connections during PM2 reloads.
- The worker runs 2 instances to minimize pauses in job processing.

---

### Troubleshooting
- Nginx errors
  - Duplicate `location /`: ensure you are not including a configuration that also defines `location /`.
  - Empty SSL directives: either remove them or use proper SSL includes (or real cert paths).
- Build-time type errors (server vs local)
  - Ensure Node matches (`nvm use 20.14.0`).
  - Ensure `package-lock.json` is committed; use `npm ci` instead of `npm install`.
  - If BullMQ complains about `RegisterQueueOptions`, use `registerQueueAsync` with an explicit `connection`.
  - Keep `emitDecoratorMetadata` and `experimentalDecorators` enabled (already set in `tsconfig.json`).
- PM2 not starting on reboot
  - Run `pm2 save` then `pm2 startup` and execute the printed command once.
- Logs & monitoring
  - `pm2 ls`, `pm2 logs audit-engine`, `pm2 logs audit-worker`, `pm2 monit`
  - Install rotation: `pm2 install pm2-logrotate`

---

### Security
- Never commit `.env`; manage secrets via environment or server-only files.
- Restrict Postgres to server IP; enable TLS to DB if required.
- Keep Node/PM2 up to date (within the pinned major/minor used by the app).


