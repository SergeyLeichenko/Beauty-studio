import { defineStore } from "pinia";
import type {
  Product,
  ProductFilters,
  ProductSortOption,
} from "@/types/product";

export const useProductsStore = defineStore("products", {
  state: () => ({
    products: [] as Product[],

    searchQuery: "",

    filters: {
      category: "all",
      minPrice: 0,
      maxPrice: 10000,
      sort: "popular",
    } as ProductFilters,

    isLoading: false,
  }),

  getters: {
    // Products filtered by category, price and search query
    filteredProducts(): Product[] {
      const query = this.searchQuery.toLowerCase().trim();

      const filtered = this.products.filter((product) => {
        const matchesCategory =
          this.filters.category === "all" ||
          product.category === this.filters.category;

        const matchesPrice =
          product.price >= this.filters.minPrice &&
          product.price <= this.filters.maxPrice;

        const matchesSearch =
          !query ||
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query);

        return matchesCategory && matchesPrice && matchesSearch;
      });

      return this.sortProducts(filtered);
    },

    // Total number of products
    productsCount(): number {
      return this.filteredProducts.length;
    },
  },

  actions: {
    // Set products received from API
    setProducts(products: Product[]) {
      this.products = products;
    },

    // Update search query
    setSearchQuery(query: string) {
      this.searchQuery = query;
    },

    // Update filters
    setFilters(filters: ProductFilters) {
      this.filters = { ...filters };
    },

    // Update one filter without replacing the others
    updateFilter<K extends keyof ProductFilters>(
      key: K,
      value: ProductFilters[K],
    ) {
      this.filters[key] = value;
    },

    // Reset all filters
    resetFilters() {
      this.filters = {
        category: "all",
        minPrice: 0,
        maxPrice: 10000,
        sort: "popular",
      };
    },

    // Reset search and filters
    resetCatalog() {
      this.searchQuery = "";
      this.resetFilters();
    },

    // Sort products
    sortProducts(products: Product[]): Product[] {
      const result = [...products];

      switch (this.filters.sort as ProductSortOption) {
        case "price-asc":
          return result.sort((a, b) => a.price - b.price);

        case "price-desc":
          return result.sort((a, b) => b.price - a.price);

        case "newest":
          return result.sort((a, b) => b.id - a.id);

        case "popular":
        default:
          return result.sort((a, b) => {
            const ratingDifference = (b.rating ?? 0) - (a.rating ?? 0);

            if (ratingDifference !== 0) {
              return ratingDifference;
            }

            return (b.reviewsCount ?? 0) - (a.reviewsCount ?? 0);
          });
      }
    },
  },
});
