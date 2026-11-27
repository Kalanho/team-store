export interface Product {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  oldPrice: number | null;
  currency: string;
  description: string;
  material: string;
  color: string;
  dimensions: string;
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewsCount: number;
  image: string;
  isNew: boolean;
  isHit: boolean;
}
