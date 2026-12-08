<script setup lang="ts">
import { Sparkles } from "lucide-vue-next";
// Types
import type { Title } from "@/types/app";
const { t } = useI18n();

// Props
const props = defineProps<{
  item: Title;
}>();
</script>

<template>
  <div
    class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary"
  >
    <Sparkles v-if="item.icon" :size="15" />
    {{ t(item.upTitle) }}
  </div>

  <h1 class="mt-5 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
    {{ t(item.title) }}
  </h1>

  <p v-if="item.subtitle" class="mt-6 text-lg leading-8 text-text-secondary">
    {{ t(item.subtitle) }}
  </p>

  <p class="mt-7 max-w-2xl leading-8 text-text-secondary">
    {{ t(item.description) }}
  </p>
</template>
