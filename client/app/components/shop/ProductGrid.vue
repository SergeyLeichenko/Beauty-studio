<script setup lang="ts">
import { ShoppingBag } from "lucide-vue-next";

import type { Product } from "@/types/product";

defineProps<{
  products: Product[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  addToCart: [product: Product];
}>();
</script>

<template>
  <div>
    <!-- Loading state -->
    <ShopSkeletonLoading v-if="loading" :productLength="products.length" />

    <!-- Products -->
    <div
      v-else-if="products.length"
      class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
    >
      <ShopProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @add-to-cart="emit('addToCart', $event)"
      />
    </div>

    <!-- Empty state -->
    <div
      v-else
      class="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface-alt px-6 py-12 text-center"
    >
      <div
        class="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface"
      >
        <ShoppingBag :size="25" class="text-muted" />
      </div>

      <h3 class="font-display text-xl font-semibold text-text">
        {{ $t("shop.empty.title") }}
      </h3>

      <p class="mt-2 max-w-sm text-sm text-text-secondary">
        {{ $t("shop.empty.description") }}
      </p>
    </div>
  </div>
</template>
