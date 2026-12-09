<script setup lang="ts">
import { ShoppingBag } from "lucide-vue-next";

const { t } = useI18n();
const localePath = useLocalePath();

const emit = defineEmits<{
  (e: "close"): void
}>()

// Methods
function closeDrawer() {
  emit("close");
}
</script>

<template>
  <div
    class="flex flex-1 flex-col items-center justify-center px-6 text-center"
  >
    <div
      class="flex h-20 w-20 items-center justify-center rounded-full bg-surface-alt"
    >
      <ShoppingBag :size="32" class="text-primary" />
    </div>

    <h3 class="mt-6 font-display text-xl font-semibold text-text">
      {{ t("shop.cart.empty.title") }}
    </h3>

    <p class="mt-3 text-sm text-text-secondary">
      {{ t("shop.cart.empty.description") }}
    </p>

    <NuxtLink
      :to="localePath('/shop')"
      class="mt-7 rounded-full bg-primary px-7 py-3 font-medium text-white transition-colors hover:bg-primary-dark"
      @click="closeDrawer"
    >
      {{ t("shop.backToShop") }}
    </NuxtLink>
  </div>
</template>
