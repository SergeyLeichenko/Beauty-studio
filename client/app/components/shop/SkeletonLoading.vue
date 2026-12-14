<script setup lang="ts">
const props = defineProps<{
  productLength: string | number
}>()
</script>

<template>
  <div
    class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
  >
    <div
      v-for="item in props.productLength"
      :key="item"
      class="overflow-hidden rounded-2xl border border-border bg-surface"
    >
      <div class="aspect-square animate-pulse bg-surface-alt" />

      <div class="space-y-2 p-3 sm:p-4">
        <div class="h-4 w-3/4 animate-pulse rounded bg-surface-alt" />
        <div class="h-3 w-full animate-pulse rounded bg-surface-alt" />
        <div class="h-3 w-1/2 animate-pulse rounded bg-surface-alt" />
        <div
          class="mt-3 h-8 w-full animate-pulse rounded-full bg-surface-alt"
        />
      </div>
    </div>
  </div>
</template>
