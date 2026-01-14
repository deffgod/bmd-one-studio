// Portfolio helper functions for fetching from API (client-side)

import type { Portfolio } from '../generated/prisma/client';
import type { PortfolioItem } from '../data/database.js';

const API_BASE = '/api';

export async function getAllPortfolioItems(): Promise<PortfolioItem[]> {
  try {
    const response = await fetch(`${API_BASE}/portfolio`);
    if (!response.ok) {
      throw new Error(`Failed to fetch portfolios: ${response.statusText}`);
    }
    const result = await response.json() as {
      success?: boolean;
      data?: {
        items?: Array<{
          id: string;
          title: string;
          slug: string;
          image: string;
          description: string;
          fullDescription?: string;
          category: string;
          tags: string[];
          date: string;
          client?: string;
          services: string[];
          gallery: string[];
          link?: string;
          [key: string]: unknown;
        }>;
      };
    };
    // Transform API response to PortfolioItem format
    if (result.success && result.data && result.data.items && Array.isArray(result.data.items)) {
      return result.data.items.map((item) => ({
        id: item.id,
        title: item.title,
        slug: item.slug,
        image: item.image,
        description: item.description,
        fullDescription: item.fullDescription || item.description,
        category: item.category,
        tags: item.tags || [],
        date: item.date ? new Date(item.date).toISOString() : new Date().toISOString(),
        client: item.client || '',
        services: item.services || [],
        gallery: item.gallery || [],
        link: item.link || '',
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching portfolio items:', error);
    return [];
  }
}

export async function getPortfolioBySlug(slug: string): Promise<Portfolio | null> {
  try {
    const response = await fetch(`${API_BASE}/portfolio?slug=${encodeURIComponent(slug)}`);
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch portfolio: ${response.statusText}`);
    }
    const result = await response.json() as {
      success?: boolean;
      data?: {
        portfolio?: Portfolio;
      };
    };
    if (result.success && result.data && result.data.portfolio) {
      return result.data.portfolio;
    }
    return null;
  } catch (error) {
    console.error('Error fetching portfolio by slug:', error);
    return null;
  }
}

export async function getPortfolioCategories(): Promise<string[]> {
  try {
    const response = await fetch(`${API_BASE}/portfolio/categories`);
    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.statusText}`);
    }
    const result = await response.json() as {
      success?: boolean;
      data?: string[];
    };
    if (result.success && result.data && Array.isArray(result.data)) {
      return result.data;
    }
    // Fallback: fetch all items and extract categories
    const items = await getAllPortfolioItems();
    const categories = Array.from(new Set(items.map((item) => item.category).filter(Boolean)));
    return categories;
  } catch (error) {
    console.error('Error fetching portfolio categories:', error);
    // Fallback: fetch all items and extract categories
    try {
      const items = await getAllPortfolioItems();
      const categories = Array.from(new Set(items.map((item) => item.category).filter(Boolean)));
      return categories;
    } catch {
      return [];
    }
  }
}
