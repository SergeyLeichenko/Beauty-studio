<script setup lang="ts">
import { Moon, Sun } from "lucide-vue-next";

const { isDark, toggleTheme } = useTheme();
</script>

<template>
  <button
    type="button"
    class="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-all duration-200 hover:border-primary hover:text-primary cursor-pointer"
    :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
    :title="isDark ? 'Light theme' : 'Dark theme'"
    @click="toggleTheme"
  >
    <Sun v-if="isDark" :size="19" class="transition-transform duration-300" />

    <Moon v-else :size="19" class="transition-transform duration-300" />
  </button>
</template>
