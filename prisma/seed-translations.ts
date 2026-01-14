import 'dotenv/config'
import { prisma } from '../src/lib/prisma'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { readFileSync } from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const require = createRequire(import.meta.url)

// Load translations from services-database.js
function loadTranslations() {
  const servicesPath = join(__dirname, '../guidelines/services-database.js')
  const code = readFileSync(servicesPath, 'utf-8')
  const vm = require('vm')
  const context = { module: { exports: {} }, exports: {}, require: () => ({}) }
  vm.createContext(context)
  
  const modifiedCode = code.replace(/const translations/g, 'var translations')
  vm.runInContext(modifiedCode, context)
  
  return context.translations || context.module.exports.translations || {}
}

async function seedTranslations() {
  console.log('🌱 Seeding service translations...')

  try {
    const translations = loadTranslations()
    
    if (!translations || Object.keys(translations).length === 0) {
      console.log('⚠️  No translations found')
      return
    }

    // Clear existing translations
    await prisma.serviceTranslation.deleteMany()
    console.log('🗑️  Cleared existing translations')

    let created = 0
    let skipped = 0

    for (const [key, valueRu] of Object.entries(translations)) {
      try {
        // Skip if value is not a string
        if (typeof valueRu !== 'string') {
          skipped++
          continue
        }

        // Try to find matching category or item
        const category = await prisma.serviceCategory.findFirst({
          where: {
            OR: [
              { name: key },
              { nameRu: valueRu },
              { slug: key.toLowerCase().replace(/[^a-z0-9]+/g, '-') },
            ],
          },
        })

        await prisma.serviceTranslation.create({
          data: {
            key,
            valueEn: key, // English is typically the key
            valueRu: valueRu,
            categoryId: category?.id || null,
            itemId: null, // Could be enhanced to match service items
          },
        })
        created++
      } catch (error) {
        console.error(`❌ Error creating translation for "${key}":`, error)
        skipped++
      }
    }

    console.log(`✅ Created ${created} translations`)
    if (skipped > 0) {
      console.log(`⚠️  Skipped ${skipped} translations`)
    }
  } catch (error) {
    console.error('❌ Error seeding translations:', error)
    throw error
  }
}

async function main() {
  await seedTranslations()
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
