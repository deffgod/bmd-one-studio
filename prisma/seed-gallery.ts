import 'dotenv/config'
import { prisma } from '../src/lib/prisma'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { readFileSync } from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const require = createRequire(import.meta.url)

// Load gallery database from guidelines
function loadGalleryData() {
  const galleryPath = join(__dirname, '../guidelines/gallery-database.js')
  const code = readFileSync(galleryPath, 'utf-8')
  const vm = require('vm')
  const context = { module: { exports: {} }, exports: {}, require: () => ({}) }
  vm.createContext(context)
  
  const modifiedCode = code.replace(/const galleryDatabase/g, 'var galleryDatabase')
  vm.runInContext(modifiedCode, context)
  
  return context.galleryDatabase || context.module.exports.galleryDatabase || []
}

async function seedGallery() {
  console.log('🌱 Seeding gallery items...')

  try {
    const galleryData = loadGalleryData()
    
    if (!Array.isArray(galleryData) || galleryData.length === 0) {
      console.log('⚠️  No gallery data found')
      return
    }

    // Clear existing gallery items
    await prisma.galleryItem.deleteMany()
    console.log('🗑️  Cleared existing gallery items')

    let created = 0
    let skipped = 0

    for (const item of galleryData) {
      try {
        // Skip items without required fields
        if (!item.name || !item.category || !item.itemType) {
          skipped++
          continue
        }

        await prisma.galleryItem.create({
          data: {
            name: item.name || 'Untitled',
            rating: item.rating ?? 0.0,
            category: item.category || 'Other',
            itemType: item.itemType || 'Other',
            company: item.company || null,
            videoUrl: item.videoUrl || null,
            overlay: item.overlay || null,
            filesLink: item.filesLink || null,
            pdfEmbed: item.pdfEmbed || null,
            itemPic: item.itemPic || null,
            youtubePic: item.youtubePic || null,
            mainImg: item.mainImg || null,
            pills: item.pills || null,
            image: item.image || null,
            joinedGallery: item.joinedGallery || null,
            joinedFiles: item.joinedFiles || null,
          },
        })
        created++
      } catch (error) {
        console.error(`❌ Error creating gallery item "${item.name}":`, error)
        skipped++
      }
    }

    console.log(`✅ Created ${created} gallery items`)
    if (skipped > 0) {
      console.log(`⚠️  Skipped ${skipped} items`)
    }
  } catch (error) {
    console.error('❌ Error seeding gallery:', error)
    throw error
  }
}

async function main() {
  await seedGallery()
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
