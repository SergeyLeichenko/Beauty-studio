
<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => `Beauty Studio | ${t('home.title')}`,
  description: () => t('home.subtitle'),
})
</script>

<template>
  <div>
    <HomeHeroSection />
    <HomeServicesSection />
  </div>
</template>
