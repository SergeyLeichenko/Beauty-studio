<script setup lang="ts">
import { ref } from "vue";
import { Sparkles } from "lucide-vue-next";

// Types
import type { ServiceCard } from "@/types/services";
import type { BreadcrumbItem } from "@/types/app";

const { t } = useI18n();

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

const heroSection = {
  icon: true,
  upTitle: "servicesPage.eyebrow",
  title: "servicesPage.title",
  description: "servicesPage.description",
};

const breadcrumbs: BreadcrumbItem[] = [
  {
    label: "common.home",
    link: "/",
  },
  {
    label: "common.services",
    link: "/services",
  },
];

useSeoMeta({
  title: () => t("servicesPage.metaTitle"),
  description: () => t("servicesPage.metaDescription"),
});
</script>

<template>
  <div class="bg-background text-text">
    <!-- Breadcrumbs -->
    <div class="mx-auto max-w-7xl lg:px-8">
      <LayoutAppBreadcrumbs :items="breadcrumbs" />
    </div>

    <!-- Page intro -->
    <section
      class="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols lg:items-center lg:gap-16 lg:px-8 lg:py-20"
    >
      <div class="mx-auto max-w-7xl">
        <LayoutAppTitle :item="heroSection" />

        <div class="mt-10 h-px bg-border" />
      </div>
    </section>

    <!-- Services list -->
    <section class="px-5 pb-20 sm:px-8 lg:px-16 lg:pb-28">
      <div class="mx-auto max-w-7xl">
        <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <ServicesServiceCard
            v-for="service in services"
            :key="service.slug"
            :item="service"
          />
        </div>
      </div>
    </section>

    <!-- Booking CTA -->
    <section class="bg-surface-alt px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
      <div class="mx-auto max-w-4xl text-center">
        <Sparkles class="mx-auto mb-5 text-primary" :size="28" />

        <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl">
          {{ t("servicesPage.ctaTitle") }}
        </h2>

        <p class="mx-auto mt-5 mb-4 max-w-2xl leading-8 text-text-secondary">
          {{ t("servicesPage.ctaDescription") }}
        </p>

        <LayoutAppButton
          :name="'servicesPage.ctaButton'"
          :link="'/booking'"
          :custom-class="'inline-flex'"
        />
      </div>
    </section>
  </div>
</template>
