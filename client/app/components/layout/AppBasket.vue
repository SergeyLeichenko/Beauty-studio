<script setup lang="ts">
import { ShoppingBasket } from "lucide-vue-next";
</script>

<template>
  <div class="relative">
    <button
      type="button"
      class="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-all duration-200 hover:border-primary hover:text-primary cursor-pointer"
      aria-label="Shopping basket"
      title="Shopping basket"
    >
      <ShoppingBasket :size="19" class="transition-transform duration-300" />
    </button>

    <span
      class="absolute right-[-3px] top-[-6px] flex size-5 items-center justify-center rounded-full border border-border text-white bg-primary text-[10px]"
      >2</span
    >
  </div>
</template>
