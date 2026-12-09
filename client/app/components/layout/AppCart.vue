<script setup lang="ts">
import { ShoppingBag } from "lucide-vue-next";

const cartStore = useCartStore();

const emit = defineEmits<{
  (e: "openCart", value: boolean): void;
}>();

// Methods
function openCart() {
  emit("openCart", true);
}
</script>

<template>
  <div class="relative">
    <button
      type="button"
      class="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-all duration-200 hover:border-primary hover:text-primary cursor-pointer"
      aria-label="Shopping basket"
      title="Shopping basket"
      @click="openCart"
    >
      <ShoppingBag :size="19" class="transition-transform duration-300" />
    </button>

    <span
      v-if="cartStore.totalItems"
      class="absolute right-[-3px] top-[-6px] flex size-5 items-center justify-center rounded-full border border-border text-white bg-primary text-[10px]"
      >{{ cartStore.totalItems }}</span
    >
  </div>
</template>
