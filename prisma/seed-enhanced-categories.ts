import 'dotenv/config'
import { prisma } from '../src/lib/prisma'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { readFileSync } from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const require = createRequire(import.meta.url)

// Load enhanced categories from guidelines
function loadEnhancedCategories() {
  const categoriesPath = join(__dirname, '../guidelines/categories-enhanced.js')
  const code = readFileSync(categoriesPath, 'utf-8')
  const vm = require('vm')
  const context = { module: { exports: {} }, exports: {}, require: () => ({}) }
  vm.createContext(context)
  
  const modifiedCode = code.replace(/const categoriesEnhanced/g, 'var categoriesEnhanced')
  vm.runInContext(modifiedCode, context)
  
  return context.categoriesEnhanced || context.module.exports.categoriesEnhanced || []
}

async function seedEnhancedCategories() {
  console.log('🌱 Seeding enhanced category metadata...')

  try {
    const categoriesData = loadEnhancedCategories()
    
    if (!Array.isArray(categoriesData) || categoriesData.length === 0) {
      console.log('⚠️  No enhanced categories data found')
      return
    }

    let updated = 0
    let skipped = 0

    for (const categoryData of categoriesData) {
      try {
        if (!categoryData.name) {
          skipped++
          continue
        }

        // Find matching category by name or slug
        const slug = categoryData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        
        const category = await prisma.serviceCategory.findFirst({
          where: {
            OR: [
              { name: categoryData.name },
              { nameRu: categoryData.name },
              { slug },
            ],
          },
        })

        if (!category) {
          console.log(`⚠️  Category not found: ${categoryData.name}`)
          skipped++
          continue
        }

        // Update with enhanced metadata
        await prisma.serviceCategory.update({
          where: { id: category.id },
          data: {
            description: categoryData.description || null,
            coverImg: categoryData.coverImg ? extractUrlFromHtml(categoryData.coverImg) : null,
            randomImages: categoryData.randomImages || null,
            image: categoryData.image || null,
          },
        })
        updated++
      } catch (error) {
        console.error(`❌ Error updating category "${categoryData.name}":`, error)
        skipped++
      }
    }

    console.log(`✅ Updated ${updated} categories with enhanced metadata`)
    if (skipped > 0) {
      console.log(`⚠️  Skipped ${skipped} categories`)
    }
  } catch (error) {
    console.error('❌ Error seeding enhanced categories:', error)
    throw error
  }
}

// Helper to extract URL from HTML img tag
function extractUrlFromHtml(html: string): string | null {
  if (!html) return null
  
  const match = html.match(/src=["']([^"']+)["']/)
  return match ? match[1] : null
}

async function main() {
  await seedEnhancedCategories()
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
