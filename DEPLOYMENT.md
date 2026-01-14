# Deployment Guide

## GitHub Setup

### 1. Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it (e.g., `bmd-one-studio`)
3. **Do NOT** initialize with README, .gitignore, or license (we already have these)

### 2. Connect Local Repository to GitHub

After creating the repository on GitHub, run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/bmd-one-studio.git
git push -u origin main
```

Or if using SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/bmd-one-studio.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Vercel Deployment

### 1. Connect to GitHub

1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Vercel will automatically detect it's a Vite project

### 2. Environment Variables

In Vercel dashboard, add these environment variables:

- `DATABASE_URL` - Your PostgreSQL connection string

### 3. Build Settings

Vercel will automatically use these settings from `vercel.json`:
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### 4. Post-install Script

The `postinstall` script in `package.json` will automatically generate Prisma Client on each deployment.

## Database Setup on Vercel

After deployment, you'll need to run migrations:

1. **Option 1: Via Vercel CLI**
   ```bash
   vercel env pull .env.local
   npx prisma migrate deploy
   ```

2. **Option 2: Via Prisma Studio (local)**
   ```bash
   vercel env pull .env.local
   npm run prisma:studio
   ```

3. **Option 3: Direct database connection**
   Use your database provider's interface to run migrations.

## Seed Database

After setting up the database, seed it with initial data:

```bash
# Seed content (Portfolio, Blog, Shop)
npm run prisma:seed

# Seed services and briefs
npm run prisma:seed-services
```

## Current Git Status

✅ Repository initialized
✅ All files committed
✅ Ready for push to GitHub

## Next Steps

1. Create GitHub repository
2. Add remote: `git remote add origin <your-repo-url>`
3. Push: `git push -u origin main`
4. Connect to Vercel
5. Add environment variables
6. Deploy!
