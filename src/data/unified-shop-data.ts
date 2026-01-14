// Unified Shop Data - Merged Calculator Services and Shop Products

import { services, categories as serviceCategories, type Service, type Currency, exchangeRates } from './brandbook-calculator-data';
import { shopDatabase, type ShopItem } from './database';
import type { UnifiedProduct, ProductCategory } from '@/types/shop';

// Convert services to UnifiedProduct format
function serviceToUnifiedProduct(service: Service, currency: Currency = 'EUR'): UnifiedProduct {
  return {
    id: service.id,
    name: service.name,
    description: service.description,
    price: service.price,
    currency: currency,
    category: service.category,
    type: 'service',
    includes: service.includes,
    icon: service.icon,
    example: service.example,
    link: service.link,
    image: service.image,
  };
}

// Convert shop items to UnifiedProduct format
function shopItemToUnifiedProduct(item: ShopItem): UnifiedProduct {
  return {
    id: item.id,
    name: item.title,
    description: item.description,
    price: item.price,
    currency: item.currency as Currency,
    category: item.category,
    type: item.type,
    image: item.image,
    features: item.features,
    inStock: item.inStock,
  };
}

// Merge all products and services into unified array
export function getUnifiedProducts(currency: Currency = 'EUR'): UnifiedProduct[] {
  const serviceProducts = services.map(service => serviceToUnifiedProduct(service, currency));
  const shopProducts = shopDatabase.map(item => shopItemToUnifiedProduct(item));
  
  return [...serviceProducts, ...shopProducts];
}

// Get all unique categories
export function getAllCategories(): ProductCategory[] {
  const categoryMap = new Map<string, ProductCategory>();
  
  // Add service categories
  serviceCategories.forEach(cat => {
    categoryMap.set(cat.id, {
      id: cat.id,
      name: cat.name,
      nameRu: cat.name,
    });
  });
  
  // Add shop categories
  shopDatabase.forEach(item => {
    if (!categoryMap.has(item.category)) {
      categoryMap.set(item.category, {
        id: item.category.toLowerCase().replace(/\s+/g, '-'),
        name: item.category,
      });
    }
  });
  
  return Array.from(categoryMap.values());
}

// Get products by category
export function getProductsByCategory(category: string, currency: Currency = 'EUR'): UnifiedProduct[] {
  const allProducts = getUnifiedProducts(currency);
  if (category === 'all') {
    return allProducts;
  }
  return allProducts.filter(product => product.category === category);
}

// Convert price to different currency
export function convertPrice(price: number, fromCurrency: Currency, toCurrency: Currency): number {
  if (fromCurrency === toCurrency) {
    return price;
  }
  
  const rate = exchangeRates[fromCurrency][toCurrency];
  return Math.round(price * rate * 100) / 100;
}

// Re-export types and utilities
export { type Currency, exchangeRates };
