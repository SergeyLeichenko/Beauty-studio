<script setup lang="ts">
import { ArrowUpRight, ShoppingBag, Star } from "lucide-vue-next";
import type { Product, BadgeLabels } from "@/types/product";

const props = defineProps<{
  product: Product;
}>();

const emit = defineEmits<{
  addToCart: [product: Product];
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

const badgeLabels: Record<BadgeLabels, string> = {
  new: "shop.badges.new",
  bestseller: "shop.badges.bestseller",
  sale: "shop.badges.sale",
};

const discount = computed(() => {
  if (
    !props.product.oldPrice ||
    props.product.oldPrice <= props.product.price
  ) {
    return 0;
  }

  return Math.round(
    ((props.product.oldPrice - props.product.price) / props.product.oldPrice) *
      100,
  );
});
</script>

<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
  >
    <!-- Product image -->
    <div class="relative aspect-square overflow-hidden bg-surface-alt">
      <NuxtLink
        :to="localePath(`/shop/${product.slug}`)"
        class="block h-full w-full"
      >
        <NuxtImg
          :src="product.image"
          :alt="product.name"
          class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </NuxtLink>

      <!-- Product badge -->
      <span
        v-if="product.badge"
        class="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-medium text-white"
      >
        {{ t(badgeLabels[product.badge]) }}
      </span>

      <!-- Discount -->
      <span
        v-if="discount > 0"
        class="absolute right-3 top-3 rounded-full bg-text px-3 py-1 text-xs font-semibold text-white"
      >
        -{{ discount }}%
      </span>

      <!-- Out of stock -->
      <div
        v-if="!product.inStock"
        class="absolute inset-0 flex items-center justify-center bg-black/40"
      >
        <span
          class="rounded-full bg-surface px-4 py-2 text-sm font-medium text-text"
        >
          {{ t("shop.outOfStock") }}
        </span>
      </div>
    </div>

    <!-- Product information -->
    <div class="flex flex-1 flex-col p-3 sm:p-4">
      <NuxtLink :to="localePath(`/shop/${product.slug}`)" class="group/title">
        <h3
          class="font-display text-base font-semibold text-text transition-colors group-hover/title:text-primary"
        >
          {{ product.name }}
        </h3>
      </NuxtLink>

      <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-text-secondary">
        {{ product.description }}
      </p>

      <!-- Rating -->
      <div v-if="product.rating" class="mt-3 flex items-center gap-1.5">
        <Star :size="15" class="fill-primary text-primary" />
        <span class="text-sm font-medium text-text">
          {{ product.rating.toFixed(1) }}
        </span>
        <span v-if="product.reviewsCount" class="text-xs text-muted">
          ({{ product.reviewsCount }})
        </span>
      </div>

      <!-- Price and action -->
      <div class="mt-auto flex items-end justify-between gap-3 pt-5">
        <div class="flex flex-col">
          <span v-if="product.oldPrice" class="text-sm text-muted line-through">
            {{ formatPrice(product.oldPrice) }}
          </span>

          <span class="text-lg font-semibold text-text">
            {{ formatPrice(product.price) }}
          </span>
        </div>

        <button
          type="button"
          :disabled="!product.inStock"
          :aria-label="`${t('shop.addToCart')}: ${product.name}`"
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="emit('addToCart', product)"
        >
          <ShoppingBag :size="19" />
        </button>
      </div>

      <!-- Details link -->
      <LayoutAppButton
        :name="'shop.viewDetails'"
        :link="`/shop/${product.slug}`"
        :text-color="'text-text'"
        :custom-class="'mt-4 flex items-center justify-between border-t border-border pt-3 text-sm font-medium text-text-secondary transition-colors bg-transparent hover:text-primary hover:bg-transparent'"
      />
    </div>
  </article>
</template>
