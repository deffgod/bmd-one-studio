// Unified Shop Types - Merged Calculator Services and Shop Products

export type Currency = 'EUR' | 'USD' | 'RUB';

export interface UnifiedProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: Currency;
  category: string; // 'core', 'identity', 'additional', 'digital', 'casino', 'examples', 'Templates', etc.
  type: 'product' | 'service';
  
  // Service-specific (optional)
  includes?: string[];
  icon?: string;
  example?: boolean;
  
  // Product-specific (optional)
  image?: string;
  features?: string[];
  inStock?: boolean;
  
  // Common
  link?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  basePrice: number;
  currency: Currency;
  quantity: number;
  category: string;
  type: 'product' | 'service';
}

export interface ProductCategory {
  id: string;
  name: string;
  nameRu?: string;
  icon?: string;
}
