# Kontribusi ke ai-landing-page

## Development Setup

```bash
# Clone repo
git clone https://github.com/username/ai-landing-page
cd ai-landing-page

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local
# Edit .env.local dengan nilai yang sesuai



# Jalankan development server
npm run dev
```

## Standar Kode

- TypeScript strict mode
- ESLint + Prettier
- Conventional commits: feat:, fix:, docs:, chore:
- Unit test untuk logic penting
- Tidak boleh commit langsung ke main

## Pull Request Process

1. Fork repository
2. Buat branch: `git checkout -b feat/fitur-baru`
3. Commit dengan conventional commits
4. Push dan buat PR ke `main`
5. PR harus lulus CI sebelum di-merge
