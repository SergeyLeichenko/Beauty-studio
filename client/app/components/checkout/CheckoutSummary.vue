
<script setup lang="ts">
import { ShoppingBag, Trash2 } from "lucide-vue-next";

const { t, locale } = useI18n();

const cartStore = useCartStore();

const props = withDefaults(
  defineProps<{
    loading?: boolean;
  }>(),
  {
    loading: false,
  },
);

const emit = defineEmits<{
  submit: [];
}>();

const formatPrice = (price: number) => {
  return new Intl.NumberFormat(locale.value === "uk" ? "uk-UA" : "en-US", {
    style: "currency",
    currency: "UAH",
    maximumFractionDigits: 0,
  }).format(price);
};

// Delivery cost
const deliveryPrice = 0;

const totalPrice = computed(() => {
  return cartStore.totalPrice + deliveryPrice;
});
</script>

<template>
  <section class="rounded-2xl border border-border bg-surface p-5 sm:p-6">
    <div class="flex items-center gap-3">
      <ShoppingBag :size="22" class="text-primary" />

      <h2 class="font-display text-xl font-semibold text-text">
        {{ t("checkout.summary.title") }}
      </h2>

      <span class="ml-auto text-sm text-muted">
        {{ cartStore.totalItems }}
        {{ t("shop.items") }}
      </span>
    </div>

    <!-- Cart items -->
    <div class="mt-6 space-y-5">
      <div
        v-for="item in cartStore.items"
        :key="item.product.id"
        class="flex gap-4"
      >
        <div class="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-alt">
          <NuxtImg
            :src="item.product.image"
            :alt="item.product.name"
            class="h-full w-full object-cover"
            sizes="80px"
          />
        </div>

        <div class="min-w-0 flex-1">
          <h3 class="line-clamp-2 text-sm font-medium text-text">
            {{ item.product.name }}
          </h3>

          <p class="mt-1 text-sm text-text-secondary">
            {{ formatPrice(item.product.price) }} × {{ item.quantity }}
          </p>

          <button
            type="button"
            class="mt-2 inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-red-500"
            :aria-label="t('shop.cart.removeItem')"
            @click="cartStore.removeFromCart(item.product.id)"
          >
            <Trash2 :size="13" />
            {{ t("shop.cart.removeItem") }}
          </button>
        </div>

        <span class="shrink-0 text-sm font-semibold text-text">
          {{ formatPrice(item.product.price * item.quantity) }}
        </span>
      </div>
    </div>

    <div class="my-6 border-t border-border" />

    <!-- Price details -->
    <div class="space-y-3">
      <div class="flex justify-between text-sm">
        <span class="text-text-secondary">
          {{ t("checkout.summary.subtotal") }}
        </span>

        <span class="font-medium text-text">
          {{ formatPrice(cartStore.totalPrice) }}
        </span>
      </div>

      <div class="flex justify-between text-sm">
        <span class="text-text-secondary">
          {{ t("checkout.summary.delivery") }}
        </span>

        <span class="font-medium text-text">
          {{ deliveryPrice === 0 ? t("checkout.summary.free") : formatPrice(deliveryPrice) }}
        </span>
      </div>
    </div>

    <div class="my-5 border-t border-border" />

    <!-- Total -->
    <div class="flex items-center justify-between">
      <span class="font-semibold text-text">
        {{ t("checkout.summary.total") }}
      </span>

      <span class="text-2xl font-semibold text-primary">
        {{ formatPrice(totalPrice) }}
      </span>
    </div>

    <!-- Submit -->
    <button
      type="button"
      :disabled="cartStore.isEmpty || loading"
      class="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-medium text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
      @click="emit('submit')"
    >
      {{ loading ? t("checkout.summary.processing") : t("checkout.summary.submit") }}
    </button>

    <p class="mt-4 text-center text-xs leading-relaxed text-muted">
      {{ t("checkout.summary.terms") }}
    </p>
  </section>
</template>