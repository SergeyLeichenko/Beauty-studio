<script setup lang="ts">
import { ArrowLeft, Check } from "lucide-vue-next";

// Types
import type { ServiceDetail } from "@/types/services";
import type { BreadcrumbItem } from "@/types/app";

const route = useRoute();
const { t } = useI18n();
const localePath = useLocalePath();

const breadcrumbs: BreadcrumbItem[] = [
  {
    label: "common.home",
    link: "/",
  },
  {
    label: "common.services",
    link: "/services",
  },
  {
    label: "serviceDetails.coloring.title",
  },
];

const services: ServiceDetail = {
  coloring: {
    title: "serviceDetails.coloring.title",
    subtitle: "serviceDetails.coloring.subtitle",
    description: "serviceDetails.coloring.description",
    image: "/images/service-coloring.jpg",
    features: [
      { icon: Check, title: "serviceDetails.coloring.features.0" },
      { icon: Check, title: "serviceDetails.coloring.features.1" },
      { icon: Check, title: "serviceDetails.coloring.features.2" },
      { icon: Check, title: "serviceDetails.coloring.features.3" },
    ],
    steps: [
      { icon: "01", title: "serviceDetails.coloring.steps.1" },
      { icon: "02", title: "serviceDetails.coloring.steps.2" },
      { icon: "03", title: "serviceDetails.coloring.steps.0" },
      { icon: "04", title: "serviceDetails.coloring.steps.3" },
    ],
  },

  haircut: {
    title: "serviceDetails.haircut.title",
    subtitle: "serviceDetails.haircut.subtitle",
    description: "serviceDetails.haircut.description",
    image: "/images/service-haircut.jpg",
    features: [
      { icon: Check, title: "serviceDetails.haircut.features.0" },
      { icon: Check, title: "serviceDetails.haircut.features.1" },
      { icon: Check, title: "serviceDetails.haircut.features.2" },
      { icon: Check, title: "serviceDetails.haircut.features.3" },
    ],
    steps: [
      { icon: "01", title: "serviceDetails.haircut.steps.0" },
      { icon: "02", title: "serviceDetails.haircut.steps.1" },
      { icon: "03", title: "serviceDetails.haircut.steps.2" },
      { icon: "04", title: "serviceDetails.haircut.steps.3" },
    ],
  },

  restoration: {
    title: "serviceDetails.restoration.title",
    subtitle: "serviceDetails.restoration.subtitle",
    description: "serviceDetails.restoration.description",
    image: "/images/service-restoration.jpg",
    features: [
      { icon: Check, title: "serviceDetails.restoration.features.0" },
      { icon: Check, title: "serviceDetails.restoration.features.1" },
      { icon: Check, title: "serviceDetails.restoration.features.2" },
      { icon: Check, title: "serviceDetails.restoration.features.3" },
    ],
    steps: [
      { icon: "01", title: "serviceDetails.restoration.steps.0" },
      { icon: "02", title: "serviceDetails.restoration.steps.1" },
      { icon: "03", title: "serviceDetails.restoration.steps.2" },
      { icon: "04", title: "serviceDetails.restoration.steps.3" },
    ],
  },
};

const heroSection = {
  icon: true,
  upTitle: "Beauty Studio",
  title: `serviceDetails.${route.params.slug}.title`,
  subtitle: `serviceDetails.${route.params.slug}.subtitle`,
  description: `serviceDetails.${route.params.slug}.description`,
};

const slug = computed(() => String(route.params.slug) as ServiceSlug);

const service = computed(() => services[slug.value]);

if (!service.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Service not found",
  });
}

useSeoMeta({
  title: () => `${t(service.value.title)} | Beauty Studio`,
  description: () => t(service.value.description),
});

const bookingLink = computed(() =>
  localePath({
    path: "/booking",
    query: { service: slug.value },
  }),
);
</script>

<template>
  <div v-if="service" class="bg-background">
    <!-- Breadcrumbs -->
    <div class="mx-auto max-w-7xl lg:px-8">
      <LayoutAppBreadcrumbs :items="breadcrumbs" />
    </div>

    <!-- Hero -->
    <section
      class="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-20"
    >
      <div>
        <LayoutAppTitle :item="heroSection" />

        <div class="mt-5">
          <LayoutAppButton
            :name="'serviceDetails.book'"
            :link="bookingLink"
            :rounded="'rounded-full'"
            :custom-class="'inline-flex px-8 py-4'"
          />
        </div>
      </div>

      <div class="relative">
        <div
          class="aspect-[4/5] overflow-hidden rounded-[48%_48%_16px_16px] bg-surface-alt"
        >
          <img
            :src="service.image"
            :alt="t(service.title)"
            class="h-full w-full object-cover"
          />
        </div>

        <div
          class="absolute -bottom-5 -left-3 rounded-2xl border border-border bg-surface px-5 py-4 shadow-lg sm:-left-6"
        >
          <p class="font-display text-xl text-text">Beauty Studio</p>
          <p class="mt-1 text-xs text-muted">
            {{ t("serviceDetails.careLabel") }}
          </p>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="bg-surface-alt px-5 py-20 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="max-w-2xl">
          <span
            class="text-xs font-semibold uppercase tracking-[0.3em] text-primary"
          >
            {{ t("serviceDetails.benefitsLabel") }}
          </span>

          <h2 class="mt-4 font-display text-3xl text-text sm:text-4xl">
            {{ t("serviceDetails.benefitsTitle") }}
          </h2>
        </div>

        <div class="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="(feature, index) in service.features"
            :key="index"
            class="rounded-2xl border border-border bg-surface p-3"
          >
            <LayoutAppCard :item="feature" />
          </div>
        </div>
      </div>
    </section>

    <!-- Process -->
    <section class="px-5 py-20 lg:px-8 lg:py-28">
      <div class="mx-auto max-w-7xl">
        <div class="max-w-2xl">
          <span
            class="text-xs font-semibold uppercase tracking-[0.3em] text-primary"
          >
            {{ t("serviceDetails.processLabel") }}
          </span>

          <h2 class="mt-4 font-display text-3xl text-text sm:text-4xl">
            {{ t("serviceDetails.processTitle") }}
          </h2>
        </div>

        <div class="mt-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="(step, index) in service.steps"
            :key="index"
            class="border-t border-border pt-5"
          >
            <LayoutAppCard :item="step" />
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="px-5 pb-20 lg:px-8 lg:pb-28">
      <div
        class="py-4 mx-auto max-w-7xl rounded-3xl bg-surface-alt px-6 py-14 text-center sm:px-12 sm:py-20"
      >
        <span
          class="text-xs font-semibold uppercase tracking-[0.3em] text-primary"
        >
          Beauty Studio
        </span>

        <h2
          class="mx-auto mt-5 max-w-2xl font-display text-3xl text-text sm:text-5xl"
        >
          {{ t("serviceDetails.ctaTitle") }}
        </h2>

        <p class="mx-auto mt-5 max-w-xl leading-7 text-muted">
          {{ t("serviceDetails.ctaDescription") }}
        </p>

        <LayoutAppButton
          :name="'serviceDetails.book'"
          :link="bookingLink"
          :rounded="'rounded-full'"
          :custom-class="'inline-flex px-8 py-4 mt-4'"
        />
      </div>
    </section>
  </div>
</template>
