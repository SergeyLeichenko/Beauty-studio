
<script setup lang="ts">
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

// Data
const languages = [
  { code: 'uk', label: 'UA' },
  { code: 'en', label: 'EN' },
] as const
</script>

<template>
  <div
    class="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1"
    aria-label="Language switcher"
  >
    <NuxtLink
      v-for="language in languages"
      :key="language.code"
      :to="switchLocalePath(language.code)"
      :aria-label="language.code === 'uk' ? 'Українська' : 'English'"
      :aria-current="locale === language.code ? 'page' : undefined"
      class="min-w-10 rounded-full px-3 py-2 text-xs font-semibold transition-all duration-200"
      :class="locale === language.code
        ? 'bg-primary text-white shadow-sm'
        : 'text-muted hover:bg-surface-alt hover:text-text'"
    >
      {{ language.label }}
    </NuxtLink>
  </div>
</template>
