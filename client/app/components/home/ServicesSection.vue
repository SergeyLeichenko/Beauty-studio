<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";

// Types
import type { ServiceCard } from "@/types/services";

const { t } = useI18n();
const localePath = useLocalePath();

const services = ref<ServiceCard[]>([
  {
    title: "services.coloring",
    description: "services.coloringDescription",
    image: "/images/service-coloring.jpg",
    slug: "coloring",
  },
  {
    title: "services.haircut",
    description: "services.haircutDescription",
    image: "/images/service-haircut.jpg",
    slug: "haircut",
  },
  {
    title: "services.restoration",
    description: "services.restorationDescription",
    image: "/images/service-restoration.jpg",
    slug: "restoration",
  },
]);
</script>

<template>
  <section class="bg-background px-5 py-20 lg:px-8 lg:py-28">
    <div class="mx-auto max-w-7xl">
      <!-- Section heading -->
      <div
        class="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <div>
          <span
            class="text-xs font-semibold uppercase tracking-[0.3em] text-primary"
          >
            {{ t("services.label") }}
          </span>

          <h2 class="mt-4 font-display text-4xl text-text sm:text-5xl">
            {{ t("services.title") }}
          </h2>
        </div>

        <NuxtLink
          :to="localePath('/services')"
          class="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
        >
          {{ t("services.all") }}
          <ArrowUpRight :size="18" />
        </NuxtLink>
      </div>

      <!-- Service cards -->
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <ServicesServiceCard
          v-for="service in services"
          :key="service.slug"
          :item="service"
        />
      </div>
    </div>
  </section>
</template>
