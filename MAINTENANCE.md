# Panduan Maintenance ai-landing-page

## Update Dependencies

```bash
# Cek outdated packages
npm outdated

# Update patch/minor (aman)
npm update

# Update major (perlu testing)
npx npm-check-updates -u
npm install
npm test
```

## Database Migration (Prisma)

```bash
# Buat migration baru
npx prisma migrate dev --name nama_migration

# Apply ke production
npx prisma migrate deploy

# Reset database (hati-hati!)
npx prisma migrate reset
```

## Deploy Update

```bash
# Via GitHub Actions (otomatis saat push ke main)
git push origin main

# Manual via VPS
./deployment/deploy.sh VPS_IP ubuntu app

# Via Docker
docker compose pull
docker compose up -d --build
```

## Environment Variables

Semua env vars ada di `.env.example`.
Jangan pernah commit `.env.local` atau `.env.production`.

## Monitoring

- Logs: `pm2 logs ai-landing-page`
- Status: `pm2 status`
- Restart: `pm2 restart ai-landing-page`
- Health check: `curl https://yourdomain.com/api/health`
