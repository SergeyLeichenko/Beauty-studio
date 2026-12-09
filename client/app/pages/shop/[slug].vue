<script setup lang="ts">
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Check,
} from "lucide-vue-next";

const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();

const productsStore = useProductsStore();
const cartStore = useCartStore();

const quantity = ref(1);

const product = computed(() => {
  return productsStore.products.find((item) => item.slug === route.params.slug);
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat(locale.value === "uk" ? "uk-UA" : "en-US", {
    style: "currency",
    currency: "UAH",
    maximumFractionDigits: 0,
  }).format(price);
};

const totalPrice = computed(() => {
  if (!product.value) return 0;

  return product.value.price * quantity.value;
});

const increaseQuantity = () => {
  if (product.value?.inStock) {
    quantity.value += 1;
  }
};

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value -= 1;
  }
};

const addToCart = () => {
  if (!product.value || !product.value.inStock) return;

  for (let i = 0; i < quantity.value; i++) {
    cartStore.addToCart(product.value);
  }

  quantity.value = 1;
};

const breadcrumbs = computed(() => [
  {
    label: t("common.home"),
    to: "/",
  },
  {
    label: t("common.shop"),
    to: "/shop",
  },
  {
    label: product.value?.name ?? "",
    to: `/shop/${route.params.slug}`,
  },
]);

watch(
  () => route.params.slug,
  () => {
    quantity.value = 1;
  },
);

useSeoMeta({
  title: () =>
    product.value
      ? `${product.value.name} | Beauty Studio`
      : "Product | Beauty Studio",

  description: () => product.value?.description ?? "",
});
</script>

<template>
  <main class="min-h-screen bg-background">
    <div
      v-if="product"
      class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16"
    >
      <!-- Breadcrumbs -->
      <LayoutAppBreadcrumbs :items="breadcrumbs" />

      <!-- Back to shop -->
      <NuxtLink
        :to="localePath('/shop')"
        class="mt-8 inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-primary"
      >
        <ArrowLeft :size="17" />
        {{ t("shop.backToShop") }}
      </NuxtLink>

      <!-- Product details -->
      <div class="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <!-- Image -->
        <div class="overflow-hidden rounded-3xl bg-surface-alt">
          <div class="relative aspect-[4/5]">
            <NuxtImg
              :src="product.image"
              :alt="product.name"
              class="h-full w-full object-cover"
              sizes="100vw lg:50vw"
              preload
            />

            <span
              v-if="product.badge"
              class="absolute left-5 top-5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white"
            >
              {{ t(`shop.badges.${product.badge}`) }}
            </span>
          </div>
        </div>

        <!-- Information -->
        <div class="flex flex-col justify-center">
          <span
            class="text-sm font-medium uppercase tracking-[0.2em] text-primary"
          >
            Beauty Studio
          </span>

          <h1
            class="mt-4 font-display text-3xl font-semibold leading-tight text-text sm:text-4xl lg:text-5xl"
          >
            {{ product.name }}
          </h1>

          <!-- Rating -->
          <div v-if="product.rating" class="mt-5 flex items-center gap-2">
            <div class="flex items-center gap-1">
              <Star :size="17" class="fill-primary text-primary" />

              <span class="font-semibold text-text">
                {{ product.rating.toFixed(1) }}
              </span>
            </div>

            <span class="text-sm text-muted">
              ({{ product.reviewsCount ?? 0 }} {{ t("shop.reviews") }})
            </span>
          </div>

          <!-- Description -->
          <p class="mt-7 text-base leading-relaxed text-text-secondary">
            {{ product.description }}
          </p>

          <!-- Price -->
          <div class="mt-8 flex items-center gap-3">
            <span class="text-3xl font-semibold text-text">
              {{ formatPrice(product.price) }}
            </span>

            <span
              v-if="product.oldPrice"
              class="text-lg text-muted line-through"
            >
              {{ formatPrice(product.oldPrice) }}
            </span>
          </div>

          <!-- Stock status -->
          <div class="mt-5 flex items-center gap-2">
            <Check v-if="product.inStock" :size="18" class="text-primary" />

            <span
              class="text-sm"
              :class="product.inStock ? 'text-text-secondary' : 'text-red-500'"
            >
              {{ product.inStock ? t("shop.inStock") : t("shop.outOfStock") }}
            </span>
          </div>

          <!-- Quantity -->
          <div class="mt-8">
            <label class="mb-3 block text-sm font-medium text-text">
              {{ t("shop.quantity") }}
            </label>

            <div
              class="inline-flex items-center overflow-hidden rounded-full border border-border"
            >
              <button
                type="button"
                :disabled="quantity <= 1"
                :aria-label="t('shop.cart.decreaseQuantity')"
                class="flex h-12 w-12 items-center justify-center text-text transition-colors hover:bg-surface-alt disabled:opacity-40"
                @click="decreaseQuantity"
              >
                <Minus :size="17" />
              </button>

              <span class="min-w-12 text-center font-medium text-text">
                {{ quantity }}
              </span>

              <button
                type="button"
                :aria-label="t('shop.cart.increaseQuantity')"
                :disabled="!product.inStock"
                class="flex h-12 w-12 items-center justify-center text-text transition-colors hover:bg-surface-alt disabled:opacity-40"
                @click="increaseQuantity"
              >
                <Plus :size="17" />
              </button>
            </div>
          </div>

          <!-- Add to cart -->
          <button
            type="button"
            :disabled="!product.inStock"
            class="mt-8 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 font-medium text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
            @click="addToCart"
          >
            <ShoppingBag :size="20" />

            {{ product.inStock ? t("shop.addToCart") : t("shop.outOfStock") }}
          </button>

          <p class="mt-4 text-center text-sm text-text-secondary">
            {{ t("shop.productTotal") }}:
            <span class="font-semibold text-text">
              {{ formatPrice(totalPrice) }}
            </span>
          </p>
        </div>
      </div>
    </div>

    <!-- Product not found -->
    <div
      v-else
      class="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 text-center"
    >
      <h1 class="font-display text-3xl font-semibold text-text">
        {{ t("shop.notFound.title") }}
      </h1>

      <p class="mt-3 text-text-secondary">
        {{ t("shop.notFound.description") }}
      </p>

      <NuxtLink
        :to="localePath('/shop')"
        class="mt-6 rounded-full bg-primary px-7 py-3 font-medium text-white transition-colors hover:bg-primary-dark"
      >
        {{ t("shop.backToShop") }}
      </NuxtLink>
    </div>
  </main>
</template>
