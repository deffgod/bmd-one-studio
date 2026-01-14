# BMD ONE STUDIO

This is a code bundle for BMD ONE STUDIO. The original project is available at https://www.figma.com/design/Qv811e42wZDtFoWTt1rBPY/BMD-ONE-STUDIO.

## Setup

### Installation

Run `npm i` to install the dependencies.

### Database Setup (Prisma)

1. **Configure Database URL**: Update the `DATABASE_URL` in `.env` file:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/bmd_one_studio?schema=public"
   ```

2. **Generate Prisma Client**:
   ```bash
   npm run prisma:generate
   ```

3. **Run Migrations** (for new database):
   ```bash
   npm run prisma:migrate
   ```

4. **Push Schema** (alternative to migrations):
   ```bash
   npm run prisma:push
   ```

5. **Open Prisma Studio** (database GUI):
   ```bash
   npm run prisma:studio
   ```

### Development

Run `npm run dev` to start the development server.

### Build

Run `npm run build` to build for production.

## Prisma Models

The project includes the following models:

### Content Models
- **Portfolio**: Portfolio items with images, descriptions, tags, and categories
- **Blog**: Blog posts with content, author, tags, and read time
- **Shop**: Shop items (products/services) with pricing, features, and stock status

### Services & Briefs Models
- **ServiceCategory**: Service categories (Graphic Design, UI/UX, Web Development, etc.)
- **ServiceSubcategory**: Subcategories within each service category
- **ServiceItem**: Individual service items within subcategories
- **ClientType**: Client types (Individual, Company) with pricing multipliers
- **Pricing**: Pricing configuration for each service category
- **BriefType**: Types of briefs (brandbook, logobook, corporate-site, etc.)
- **BriefQuestion**: Questions for each brief type
- **BriefQuestionOption**: Options for brief questions (for single/multi choice questions)

## Deployment (Vercel)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Set Environment Variables** in Vercel dashboard:
   - `DATABASE_URL`: Your PostgreSQL connection string

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:push` - Push schema to database
- `npm run prisma:studio` - Open Prisma Studio
- `npm run prisma:seed` - Seed database with initial data (Portfolio, Blog, Shop)
- `npm run prisma:seed-services` - Seed services and briefs database

## Project Structure

```
├── prisma/
│   ├── schema.prisma      # Prisma schema definitions
│   └── migrations/        # Database migrations
├── src/
│   ├── lib/
│   │   └── prisma.ts     # Prisma Client instance
│   ├── generated/
│   │   └── prisma/       # Generated Prisma Client
│   └── ...
├── .env                   # Environment variables (not in git)
├── prisma.config.ts       # Prisma configuration
└── vercel.json           # Vercel deployment configuration
```
