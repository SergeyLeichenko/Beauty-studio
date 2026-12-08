<script setup lang="ts">
// Types
import type { CardItem } from "@/types/app";

const { t } = useI18n();

// Props
const props = defineProps<{
  item: CardItem;
}>();
</script>

<template>
  <component
    v-if="typeof item.icon !== 'string'"
    :is="item.icon"
    :size="27"
    class="text-primary"
  />
  <span v-else class="font-display text-4xl text-primary/70">
    {{ item.icon }}
  </span>

  <h3 class="mt-6 font-display text-xl">
    {{ t(item.title) }}
  </h3>

  <p v-if="item.description" class="mt-3 text-sm leading-7 text-text-secondary">
    {{ t(item.description) }}
  </p>
</template>
