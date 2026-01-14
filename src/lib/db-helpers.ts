import { prisma } from './prisma'
import type { Portfolio, Blog, Shop } from '../generated/prisma/client'

// Portfolio helpers
export async function getPortfolioBySlug(slug: string): Promise<Portfolio | null> {
  return await prisma.portfolio.findUnique({
    where: { slug },
  })
}

export async function getAllPortfolios(): Promise<Portfolio[]> {
  return await prisma.portfolio.findMany({
    orderBy: { date: 'desc' },
  })
}

export async function getPortfoliosByCategory(category: string): Promise<Portfolio[]> {
  return await prisma.portfolio.findMany({
    where: { category },
    orderBy: { date: 'desc' },
  })
}

export async function searchPortfolios(query: string): Promise<Portfolio[]> {
  return await prisma.portfolio.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { fullDescription: { contains: query, mode: 'insensitive' } },
        { tags: { has: query } },
      ],
    },
    orderBy: { date: 'desc' },
  })
}

// Blog helpers
export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  return await prisma.blog.findUnique({
    where: { slug },
  })
}

export async function getAllBlogs(): Promise<Blog[]> {
  return await prisma.blog.findMany({
    orderBy: { date: 'desc' },
  })
}

export async function getBlogsByTag(tag: string): Promise<Blog[]> {
  return await prisma.blog.findMany({
    where: { tags: { has: tag } },
    orderBy: { date: 'desc' },
  })
}

export async function searchBlogs(query: string): Promise<Blog[]> {
  return await prisma.blog.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { excerpt: { contains: query, mode: 'insensitive' } },
        { content: { contains: query, mode: 'insensitive' } },
        { tags: { has: query } },
      ],
    },
    orderBy: { date: 'desc' },
  })
}

// Shop helpers
export async function getShopItemBySlug(slug: string): Promise<Shop | null> {
  return await prisma.shop.findUnique({
    where: { slug },
  })
}

export async function getAllShopItems(): Promise<Shop[]> {
  return await prisma.shop.findMany({
    orderBy: { createdAt: 'desc' },
  })
}

export async function getShopItemsByCategory(category: string): Promise<Shop[]> {
  return await prisma.shop.findMany({
    where: { category },
    orderBy: { createdAt: 'desc' },
  })
}

export async function getShopItemsByType(type: 'product' | 'service'): Promise<Shop[]> {
  return await prisma.shop.findMany({
    where: { type },
    orderBy: { createdAt: 'desc' },
  })
}

export async function searchShopItems(query: string): Promise<Shop[]> {
  return await prisma.shop.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { features: { has: query } },
      ],
    },
    orderBy: { createdAt: 'desc' },
  })
}
