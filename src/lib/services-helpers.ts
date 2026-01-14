import { prisma } from './prisma'
import type {
  ServiceCategory,
  ServiceSubcategory,
  ServiceItem,
  ClientType,
  BriefType,
  BriefQuestion,
  Pricing,
} from '../generated/prisma/client'

// Service Category helpers
export async function getAllServiceCategories(): Promise<ServiceCategory[]> {
  return await prisma.serviceCategory.findMany({
    include: {
      pricing: true,
      subcategories: {
        include: {
          items: true,
        },
      },
    },
    orderBy: { name: 'asc' },
  })
}

export async function getServiceCategoryBySlug(slug: string): Promise<ServiceCategory | null> {
  return await prisma.serviceCategory.findUnique({
    where: { slug },
    include: {
      pricing: true,
      subcategories: {
        include: {
          items: true,
        },
      },
    },
  })
}

// Service Subcategory helpers
export async function getSubcategoriesByCategory(
  categorySlug: string
): Promise<ServiceSubcategory[]> {
  const category = await prisma.serviceCategory.findUnique({
    where: { slug: categorySlug },
  })

  if (!category) return []

  return await prisma.serviceSubcategory.findMany({
    where: { categoryId: category.id },
    include: {
      items: true,
    },
    orderBy: { name: 'asc' },
  })
}

export async function getSubcategoryBySlug(slug: string): Promise<ServiceSubcategory | null> {
  return await prisma.serviceSubcategory.findUnique({
    where: { slug },
    include: {
      category: true,
      items: true,
    },
  })
}

// Service Item helpers
export async function getServiceItemsBySubcategory(
  subcategorySlug: string
): Promise<ServiceItem[]> {
  const subcategory = await prisma.serviceSubcategory.findUnique({
    where: { slug: subcategorySlug },
  })

  if (!subcategory) return []

  return await prisma.serviceItem.findMany({
    where: { subcategoryId: subcategory.id },
    orderBy: { name: 'asc' },
  })
}

// Client Type helpers
export async function getAllClientTypes(): Promise<ClientType[]> {
  return await prisma.clientType.findMany({
    orderBy: { name: 'asc' },
  })
}

export async function getClientTypeBySlug(slug: string): Promise<ClientType | null> {
  return await prisma.clientType.findUnique({
    where: { slug },
  })
}

// Pricing helpers
export async function calculatePrice(
  categorySlugs: string[],
  itemCount: number,
  clientTypeSlug: string
): Promise<number> {
  const categories = await prisma.serviceCategory.findMany({
    where: { slug: { in: categorySlugs } },
    include: { pricing: true },
  })

  const clientType = await prisma.clientType.findUnique({
    where: { slug: clientTypeSlug },
  })

  if (!clientType) {
    throw new Error(`Client type ${clientTypeSlug} not found`)
  }

  let totalPrice = 0

  for (const category of categories) {
    if (category.pricing) {
      totalPrice += category.pricing.basePrice * clientType.multiplier
    }
  }

  // Добавляем стоимость за каждый элемент
  if (categories.length > 0 && categories[0].pricing) {
    const itemPrice =
      categories[0].pricing.basePrice * categories[0].pricing.itemMultiplier * clientType.multiplier
    totalPrice += itemCount * itemPrice
  }

  return Math.round(totalPrice)
}

// Brief Type helpers
export async function getAllBriefTypes(): Promise<BriefType[]> {
  return await prisma.briefType.findMany({
    include: {
      questions: {
        include: {
          options: true,
        },
        orderBy: { order: 'asc' },
      },
    },
    orderBy: { name: 'asc' },
  })
}

export async function getBriefTypeBySlug(slug: string): Promise<BriefType | null> {
  return await prisma.briefType.findUnique({
    where: { slug },
    include: {
      questions: {
        include: {
          options: true,
        },
        orderBy: { order: 'asc' },
      },
    },
  })
}

export async function getBriefQuestionsByType(briefTypeSlug: string): Promise<BriefQuestion[]> {
  const briefType = await prisma.briefType.findUnique({
    where: { slug: briefTypeSlug },
  })

  if (!briefType) return []

  return await prisma.briefQuestion.findMany({
    where: { briefTypeId: briefType.id },
    include: {
      options: true,
    },
    orderBy: { order: 'asc' },
  })
}
