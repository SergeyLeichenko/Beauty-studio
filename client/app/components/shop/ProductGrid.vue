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
    <div
      v-if="loading"
      class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <div
        v-for="item in 8"
        :key="item"
        class="overflow-hidden rounded-2xl border border-border bg-surface"
      >
        <div class="aspect-[4/5] animate-pulse bg-surface-alt" />

        <div class="space-y-3 p-5">
          <div class="h-5 w-3/4 animate-pulse rounded bg-surface-alt" />
          <div class="h-4 w-full animate-pulse rounded bg-surface-alt" />
          <div class="h-4 w-1/2 animate-pulse rounded bg-surface-alt" />
          <div
            class="mt-5 h-10 w-full animate-pulse rounded-full bg-surface-alt"
          />
        </div>
      </div>
    </div>

    <!-- Products -->
    <div
      v-else-if="products.length"
      class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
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