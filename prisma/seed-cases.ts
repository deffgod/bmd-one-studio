import 'dotenv/config'
import { prisma } from '../src/lib/prisma'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { readFileSync } from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const require = createRequire(import.meta.url)

// Load cases database from guidelines
function loadCasesData() {
  const casesPath = join(__dirname, '../guidelines/cases-database.js')
  const code = readFileSync(casesPath, 'utf-8')
  const vm = require('vm')
  const context = { module: { exports: {} }, exports: {}, require: () => ({}) }
  vm.createContext(context)
  
  const modifiedCode = code.replace(/const casesDatabase/g, 'var casesDatabase')
  vm.runInContext(modifiedCode, context)
  
  return context.casesDatabase || context.module.exports.casesDatabase || []
}

// Parse date string to DateTime
function parseDate(dateStr: string | undefined): Date {
  if (!dateStr) return new Date()
  
  try {
    // Try parsing various date formats
    const date = new Date(dateStr)
    if (!isNaN(date.getTime())) {
      return date
    }
  } catch (e) {
    // Fallback to current date
  }
  
  return new Date()
}

async function seedCases() {
  console.log('🌱 Seeding portfolio cases...')

  try {
    const casesData = loadCasesData()
    
    if (!Array.isArray(casesData) || casesData.length === 0) {
      console.log('⚠️  No cases data found')
      return
    }

    // Don't clear existing portfolios - merge instead
    console.log('📝 Merging cases into existing portfolios...')

    let created = 0
    let updated = 0
    let skipped = 0

    for (const item of casesData) {
      try {
        // Skip items without required fields
        if (!item.name) {
          skipped++
          continue
        }

        // Generate slug from name
        const slug = item.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')

        // Check if portfolio exists
        const existing = await prisma.portfolio.findUnique({
          where: { slug },
        })

        const portfolioData = {
          title: item.name,
          slug,
          image: item.image || '',
          description: item.description || '',
          fullDescription: item.bio ? item.bio.replace(/<[^>]*>/g, '') : item.description || '',
          category: item.categories?.[0] || 'Other',
          tags: item.categories || [],
          date: parseDate(item.year),
          client: item.company || null,
          services: item.services || [],
          gallery: [],
          link: item.link || null,
          // Enhanced fields
          rating: item.rating ? parseFloat(item.rating.toString()) : null,
          bio: item.bio || null,
          pdfShowcases: item.pdfShowcases || null,
          overlayText: item.overlayText || null,
          itemBadge: item.itemBadge || null,
          countViews: item.countViews || 0,
          company: item.company || null,
        }

        if (existing) {
          // Update existing portfolio
          await prisma.portfolio.update({
            where: { id: existing.id },
            data: portfolioData,
          })
          updated++
        } else {
          // Create new portfolio
          await prisma.portfolio.create({
            data: portfolioData,
          })
          created++
        }
      } catch (error) {
        console.error(`❌ Error processing case "${item.name}":`, error)
        skipped++
      }
    }

    console.log(`✅ Created ${created} new portfolios`)
    console.log(`🔄 Updated ${updated} existing portfolios`)
    if (skipped > 0) {
      console.log(`⚠️  Skipped ${skipped} items`)
    }
  } catch (error) {
    console.error('❌ Error seeding cases:', error)
    throw error
  }
}

async function main() {
  await seedCases()
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
