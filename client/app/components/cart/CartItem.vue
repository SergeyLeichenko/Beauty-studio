<script setup lang="ts">
import { Minus, Plus, Trash2 } from "lucide-vue-next";

import type { CartItem } from "@/types/cart";

const props = defineProps<{
  item: CartItem;
}>();

const emit = defineEmits<{
  increase: [productId: number];
  decrease: [productId: number];
  remove: [productId: number];
}>();

const { t, locale } = useI18n();
const localePath = useLocalePath();

const formatPrice = (price: number) => {
  return new Intl.NumberFormat(locale.value === "uk" ? "uk-UA" : "en-US", {
    style: "currency",
    currency: "UAH",
    maximumFractionDigits: 0,
  }).format(price);
};

const itemTotal = computed(
  () => props.item.product.price * props.item.quantity,
);
</script>

<template>
  <article
    class="flex flex-col gap-4 border-b border-border py-5 sm:flex-row sm:items-center"
  >
    <!-- Product image -->
    <NuxtLink
      :to="localePath(`/shop/${item.product.slug}`)"
      class="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-alt"
    >
      <NuxtImg
        :src="item.product.image"
        :alt="item.product.name"
        class="h-full w-full object-cover"
        loading="lazy"
      />
    </NuxtLink>

    <!-- Product information -->
    <div class="min-w-0 flex-1">
      <NuxtLink
        :to="localePath(`/shop/${item.product.slug}`)"
        class="font-display text-lg font-semibold text-text transition-colors hover:text-primary"
      >
        {{ item.product.name }}
      </NuxtLink>

      <p class="mt-1 text-sm text-text-secondary">
        {{ formatPrice(item.product.price) }}
      </p>

      <!-- Quantity controls -->
      <div class="mt-3 flex items-center gap-3">
        <div
          class="flex items-center overflow-hidden rounded-full border border-border"
        >
          <button
            type="button"
            :aria-label="t('shop.cart.decreaseQuantity')"
            class="flex h-9 w-9 items-center justify-center text-text transition-colors hover:bg-surface-alt"
            @click="emit('decrease', item.product.id)"
          >
            <Minus :size="15" />
          </button>

          <span
            class="min-w-9 text-center text-sm font-medium text-text"
            aria-live="polite"
          >
            {{ item.quantity }}
          </span>

          <button
            type="button"
            :aria-label="t('shop.cart.increaseQuantity')"
            :disabled="!item.product.inStock"
            class="flex h-9 w-9 items-center justify-center text-text transition-colors hover:bg-surface-alt disabled:cursor-not-allowed disabled:opacity-40"
            @click="emit('increase', item.product.id)"
          >
            <Plus :size="15" />
          </button>
        </div>

        <button
          type="button"
          :aria-label="t('shop.cart.removeItem')"
          class="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-red-50 hover:text-red-500"
          @click="emit('remove', item.product.id)"
        >
          <Trash2 :size="17" />
        </button>
      </div>
    </div>

    <!-- Total price -->
    <div class="flex items-center justify-between sm:block sm:text-right">
      <span class="text-sm text-muted sm:hidden">
        {{ t("shop.cart.subtotal") }}
      </span>

      <span class="text-lg font-semibold text-text">
        {{ formatPrice(itemTotal) }}
      </span>
    </div>
  </article>
</template>
