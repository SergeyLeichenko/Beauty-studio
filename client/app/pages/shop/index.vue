<script setup lang="ts">
import type { Product } from "@/types/product";

const { t } = useI18n();
const localePath = useLocalePath();

const productsStore = useProductsStore();
const cartStore = useCartStore();

const breadcrumbs = computed(() => [
  {
    label: t("common.home"),
    to: "/",
  },
  {
    label: t("common.shop"),
    to: "/shop",
  },
]);

const heroSection = computed(() => ({
  title: t("shop.hero.title"),
  subtitle: t("shop.hero.subtitle"),
}));

// Temporary demo products
const demoProducts: Product[] = [
  {
    id: 1,
    slug: "professional-shampoo",
    name: "Professional Shampoo",
    description: "Gentle shampoo for daily hair care and hydration.",
    price: 450,
    oldPrice: 520,
    category: "shampoo",
    image: "/images/products/shampoo.jpg",
    badge: "bestseller",
    rating: 4.9,
    reviewsCount: 24,
    isFeatured: true,
    inStock: true,
  },
  {
    id: 2,
    slug: "repair-conditioner",
    name: "Repair Conditioner",
    description: "Nourishing conditioner for damaged and dry hair.",
    price: 390,
    category: "conditioner",
    image: "/images/products/conditioner.jpg",
    badge: "new",
    rating: 4.8,
    reviewsCount: 16,
    inStock: true,
  },
  {
    id: 3,
    slug: "deep-care-mask",
    name: "Deep Care Hair Mask",
    description: "Intensive hair mask for softness and restoration.",
    price: 620,
    oldPrice: 700,
    category: "mask",
    image: "/images/products/mask.jpg",
    badge: "sale",
    rating: 5,
    reviewsCount: 32,
    inStock: true,
  },
  {
    id: 4,
    slug: "styling-hair-spray",
    name: "Styling Hair Spray",
    description: "Professional styling spray with flexible hold.",
    price: 350,
    category: "styling",
    image: "/images/products/spray.jpg",
    rating: 4.7,
    reviewsCount: 12,
    inStock: true,
  },
  {
    id: 5,
    slug: "hair-care-oil",
    name: "Hair Care Oil",
    description: "Lightweight oil for shine and smoothness.",
    price: 490,
    category: "care",
    image: "/images/products/oil.jpg",
    rating: 4.9,
    reviewsCount: 19,
    inStock: true,
  },
  {
    id: 6,
    slug: "volume-shampoo",
    name: "Volume Shampoo",
    description: "Adds volume and freshness to fine hair.",
    price: 420,
    category: "shampoo",
    image: "/images/products/volume-shampoo.jpg",
    rating: 4.6,
    reviewsCount: 8,
    inStock: false,
  },
  {
    id: 7,
    slug: "smooth-conditioner",
    name: "Smooth Conditioner",
    description: "Helps make hair smooth and easy to comb.",
    price: 410,
    category: "conditioner",
    image: "/images/products/smooth-conditioner.jpg",
    rating: 4.8,
    reviewsCount: 14,
    inStock: true,
  },
  {
    id: 8,
    slug: "nourishing-hair-mask",
    name: "Nourishing Hair Mask",
    description: "Deep nourishment for healthy-looking hair.",
    price: 680,
    category: "mask",
    image: "/images/products/nourishing-mask.jpg",
    rating: 4.9,
    reviewsCount: 21,
    inStock: true,
  },
];

const searchQuery = computed({
  get: () => productsStore.searchQuery,
  set: (value: string) => productsStore.setSearchQuery(value),
});

const filters = computed({
  get: () => productsStore.filters,
  set: (value) => productsStore.setFilters(value),
});

const products = computed(() => productsStore.filteredProducts);

const handleAddToCart = (product: Product) => {
  cartStore.addToCart(product);
};

const resetCatalog = () => {
  productsStore.resetCatalog();
};

onMounted(() => {
  if (!productsStore.products.length) {
    productsStore.setProducts(demoProducts);
  }
});

useSeoMeta({
  title: () => `${t("common.shop")} | Beauty Studio`,
  description: () => t("shop.seo.description"),
});
</script>

<template>
  <main class="min-h-screen bg-background">
    <!-- Hero -->
    <section class="relative overflow-hidden bg-surface-alt">
      <div
        class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <LayoutAppBreadcrumbs :items="breadcrumbs" />

        <div class="mt-10 max-w-2xl">
          <span
            class="text-sm font-medium uppercase tracking-[0.2em] text-primary"
          >
            Beauty Studio
          </span>

          <h1
            class="mt-4 font-display text-4xl font-semibold leading-tight text-text sm:text-5xl lg:text-6xl"
          >
            {{ heroSection.title }}
          </h1>

          <p
            class="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            {{ heroSection.subtitle }}
          </p>
        </div>
      </div>
    </section>

    <!-- Shop content -->
    <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <!-- Search -->
      <div class="mx-auto max-w-2xl">
        <ShopProductSearch v-model="searchQuery" />
      </div>

      <!-- Filters -->
      <div class="mt-8">
        <ShopProductFilters v-model="filters" />
      </div>

      <!-- Products heading -->
      <div
        class="mb-6 mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 class="font-display text-2xl font-semibold text-text">
            {{ t("shop.products.title") }}
          </h2>

          <p class="mt-1 text-sm text-text-secondary">
            {{ t("shop.products.count", { count: products.length }) }}
          </p>
        </div>

        <button
          v-if="
            searchQuery ||
            filters.category !== 'all' ||
            filters.minPrice > 0 ||
            filters.maxPrice !== 10000 ||
            filters.sort !== 'popular'
          "
          type="button"
          class="self-start text-sm font-medium text-primary transition-colors hover:text-primary-dark sm:self-auto"
          @click="resetCatalog"
        >
          {{ t("shop.filters.reset") }}
        </button>
      </div>

      <!-- Product grid -->
      <ShopProductGrid
        :products="products"
        :loading="productsStore.isLoading"
        @add-to-cart="handleAddToCart"
      />
    </section>
  </main>
</template>
