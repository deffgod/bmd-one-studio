import 'dotenv/config'
import { prisma } from '../src/lib/prisma'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const require = createRequire(import.meta.url)

// Загружаем данные через require (работает с CommonJS)
const servicesPath = join(__dirname, '../guidelines/services-database.js')
const briefPath = join(__dirname, '../guidelines/brief-questions.js')

// Создаем временный модуль для загрузки данных
const vm = require('vm')
const fs = require('fs')

function loadServicesData() {
  const code = fs.readFileSync(servicesPath, 'utf-8')
  const context = { module: { exports: {} }, exports: {}, require: () => ({}) }
  vm.createContext(context)
  
  // Заменяем const на var для возможности переопределения
  const modifiedCode = code.replace(/const servicesDatabase/g, 'var servicesDatabase')
  vm.runInContext(modifiedCode, context)
  
  return context.servicesDatabase || context.module.exports.servicesDatabase
}

function loadBriefQuestions() {
  const code = fs.readFileSync(briefPath, 'utf-8')
  const context = { module: { exports: {} }, exports: {}, require: () => ({}) }
  vm.createContext(context)
  
  const modifiedCode = code.replace(/const briefQuestions/g, 'var briefQuestions')
  vm.runInContext(modifiedCode, context)
  
  return context.briefQuestions || context.module.exports.briefQuestions
}

function loadTranslations() {
  const code = fs.readFileSync(servicesPath, 'utf-8')
  const context = { module: { exports: {} }, exports: {}, require: () => ({}) }
  vm.createContext(context)
  
  const modifiedCode = code.replace(/const translations/g, 'var translations')
  vm.runInContext(modifiedCode, context)
  
  return context.translations || {}
}

async function main() {
  console.log('🌱 Starting services and briefs seed...')

  // Загружаем данные
  const servicesDatabase = loadServicesData()
  const briefQuestions = loadBriefQuestions()
  const translations = loadTranslations()

  if (!servicesDatabase || !briefQuestions) {
    throw new Error('Failed to load services or brief questions data')
  }

  // Clear existing data
  console.log('🗑️  Clearing existing data...')
  await prisma.briefQuestionOption.deleteMany()
  await prisma.briefQuestion.deleteMany()
  await prisma.briefType.deleteMany()
  await prisma.serviceItem.deleteMany()
  await prisma.serviceSubcategory.deleteMany()
  await prisma.pricing.deleteMany()
  await prisma.serviceCategory.deleteMany()
  await prisma.clientType.deleteMany()

  // Seed Client Types
  console.log('👤 Seeding client types...')
  const clientTypes = servicesDatabase.clientTypes || []
  for (const clientType of clientTypes) {
    await prisma.clientType.create({
      data: {
        slug: clientType.id,
        name: clientType.name,
        nameRu: clientType.nameRu,
        icon: clientType.icon,
        multiplier: servicesDatabase.pricing?.multiplier?.[clientType.id] || 1.0,
      },
    })
  }
  console.log(`✅ Created ${clientTypes.length} client types`)

  // Seed Service Categories
  console.log('📁 Seeding service categories...')
  const categories = servicesDatabase.categories || []
  const pricingBase = servicesDatabase.pricing?.base || {}

  for (const category of categories) {
    const basePrice = pricingBase[category.id] || 0

    await prisma.serviceCategory.create({
      data: {
        slug: category.id,
        name: category.name,
        nameRu: category.nameRu,
        icon: category.icon,
        pricing: {
          create: {
            basePrice,
            itemMultiplier: servicesDatabase.pricing?.itemMultiplier || 0.3,
          },
        },
      },
    })
  }
  console.log(`✅ Created ${categories.length} service categories`)

  // Seed Service Subcategories and Items
  console.log('📂 Seeding service subcategories and items...')
  const subcategories = servicesDatabase.subcategories || {}
  let totalSubcategories = 0
  let totalItems = 0

  for (const [categoryId, subcats] of Object.entries(subcategories)) {
    if (!Array.isArray(subcats)) continue

    for (const subcat of subcats as any[]) {
      const category = await prisma.serviceCategory.findUnique({
        where: { slug: categoryId },
      })

      if (!category) {
        console.warn(`⚠️  Category ${categoryId} not found, skipping subcategory ${subcat.id}`)
        continue
      }

      // Создаем уникальный slug с префиксом категории
      const uniqueSlug = `${categoryId}-${subcat.id}`
      
      // Проверяем, не существует ли уже такая подкатегория
      const existing = await prisma.serviceSubcategory.findUnique({
        where: { slug: uniqueSlug },
      })
      
      if (existing) {
        console.warn(`⚠️  Subcategory ${uniqueSlug} already exists, skipping`)
        continue
      }

      const createdSubcat = await prisma.serviceSubcategory.create({
        data: {
          slug: uniqueSlug,
          name: subcat.name,
          categoryId: category.id,
          items: {
            create: (subcat.items || []).map((itemName: string) => {
              const translation = translations[itemName] || itemName
              return {
                name: itemName,
                nameRu: translation,
              }
            }),
          },
        },
      })

      totalSubcategories++
      totalItems += subcat.items?.length || 0
    }
  }
  console.log(`✅ Created ${totalSubcategories} subcategories and ${totalItems} service items`)

  // Seed Brief Types and Questions
  console.log('📋 Seeding brief types and questions...')
  let totalBriefTypes = 0
  let totalQuestions = 0
  let totalOptions = 0

  for (const [briefSlug, questions] of Object.entries(briefQuestions)) {
    if (!Array.isArray(questions)) continue

    const briefName = briefSlug
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')

    const createdBrief = await prisma.briefType.create({
      data: {
        slug: briefSlug,
        name: briefName,
        nameRu: briefName,
        questions: {
          create: (questions as any[]).map((question: any, index: number) => {
            const questionData: any = {
              key: question.key,
              message: question.message,
              type: question.type,
              placeholder: question.placeholder || null,
              order: index,
            }

            // Enhanced: Handle conditional logic
            if (question.condition) {
              questionData.condition = question.condition
            }

            if (question.options && Array.isArray(question.options)) {
              questionData.options = {
                create: question.options.map((opt: any) => ({
                  value: opt.value,
                  text: opt.text,
                })),
              }
            }

            return questionData
          }),
        },
      },
    })

    totalBriefTypes++
    totalQuestions += questions.length
    totalOptions += (questions as any[]).reduce(
      (sum: number, q: any) => sum + (q.options?.length || 0),
      0
    )
  }
  console.log(
    `✅ Created ${totalBriefTypes} brief types, ${totalQuestions} questions, and ${totalOptions} options`
  )

  console.log('✨ Services and briefs seed completed successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Seed failed:', e)
    await prisma.$disconnect()
    process.exit(1)
  })
