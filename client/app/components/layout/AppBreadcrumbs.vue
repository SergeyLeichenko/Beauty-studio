<script setup lang="ts">
import { ChevronRight } from "lucide-vue-next";
import type { BreadcrumbItem } from "@/types/app";

defineProps<{
  items: BreadcrumbItem[];
}>();

const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <nav aria-label="Breadcrumb" class="mx-auto max-w-7xl px-5 pt-5 lg:px-8">
    <ol class="flex flex-wrap items-center gap-2 text-sm">
      <li
        v-for="(item, index) in items"
        :key="`${item.label}-${index}`"
        class="flex items-center gap-2"
      >
        <NuxtLink
          v-if="item.link && index !== items.length - 1"
          :to="localePath(item.link)"
          class="text-muted transition-colors hover:text-primary"
        >
          {{ t(item.label) }}
        </NuxtLink>

        <span v-else class="font-medium text-text" aria-current="page">
          {{ t(item.label) }}
        </span>

        <ChevronRight
          v-if="index !== items.length - 1"
          :size="14"
          class="text-muted"
        />
      </li>
    </ol>
  </nav>
</template>
