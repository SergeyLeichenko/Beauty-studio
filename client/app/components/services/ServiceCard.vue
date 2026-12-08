<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";

// Types
import type { ServiceCard } from "@/types/services";

const { t } = useI18n()
const localePath = useLocalePath()

// Props
const props = defineProps<{
  item: ServiceCard
}>()
</script>

<template>
  <article class="group">
    <NuxtLink :to="localePath(`/services/${item.slug}`)" class="block">
      <!-- Image -->
      <div
        class="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-alt"
      >
        <img
          :src="item.image"
          :alt="t(item.title)"
          class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        <div
          class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-70"
        />

        <div
          class="absolute bottom-5 right-5 flex size-11 items-center justify-center rounded-full bg-white text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white"
        >
          <ArrowUpRight :size="20" />
        </div>
      </div>

      <!-- Content -->
      <div class="pt-6">
        <h3
          class="font-display text-2xl text-text transition-colors group-hover:text-primary"
        >
          {{ t(item.title) }}
        </h3>

        <p class="mt-3 text-sm leading-7 text-muted">
          {{ t(item.description) }}
        </p>
      </div>
    </NuxtLink>
  </article>
</template>
