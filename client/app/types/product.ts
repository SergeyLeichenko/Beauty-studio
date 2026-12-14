export type ProductCategory =
  | "shampoo"
  | "conditioner"
  | "mask"
  | "styling"
  | "care";

export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  category: ProductCategory;
  image: string;
  badge?: "new" | "bestseller" | "sale";
  rating?: number;
  reviewsCount?: number;
  isFeatured?: boolean;
  inStock: boolean;
}

export type ProductSortOption =
  | "popular"
  | "price-asc"
  | "price-desc"
  | "newest";

export interface ProductFilters {
  category: ProductCategory | "all";
  minPrice: number;
  maxPrice: number;
  sort: ProductSortOption;
}

export type BadgeLabels = 
  | "new"
  | "bestseller"
  | "sale"
