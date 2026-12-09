<script setup lang="ts">
// Types
import type { NavigationItem } from "@/types/app"
const localePath = useLocalePath();

defineProps<{
  mobile?: boolean;
}>();

defineEmits<{
  navigate: [];
}>();

const { t } = useI18n();

const navigation: NavigationItem[] = [
  { label: "common.home", path: "/" },
  { label: "common.services", path: "/services" },
  { label: "common.products", path: "/shop" },
  { label: "common.about", path: "/about" },
  { label: "common.contacts", path: "/contacts" },
];
</script>

<template>
  <nav
    :class="
      mobile ? 'flex flex-col gap-5' : 'hidden lg:flex items-center gap-8'
    "
    aria-label="Main navigation"
  >
    <NuxtLink
      v-for="item in navigation"
      :key="item.path"
      :to="localePath(item.path)"
      class="text-sm font-medium text-text-secondary transition-colors hover:text-primary"
      active-class="!text-primary"
      @click="$emit('navigate')"
    >
      {{ t(item.label) }}
    </NuxtLink>
  </nav>
</template>
