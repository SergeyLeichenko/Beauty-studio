<script setup lang="ts">
import { Heart, Sparkles, Leaf, Award } from "lucide-vue-next";

// Types
import type { BreadcrumbItem } from "@/types/app";

const { t } = useI18n();

const heroSection = {
  upTitle: "about.eyebrow",
  title: "about.title",
  description: "about.description",
};

const values = [
  {
    icon: Heart,
    title: "about.values.individual.title",
    description: "about.values.individual.description",
  },
  {
    icon: Sparkles,
    title: "about.values.quality.title",
    description: "about.values.quality.description",
  },
  {
    icon: Leaf,
    title: "about.values.care.title",
    description: "about.values.care.description",
  },
  {
    icon: Award,
    title: "about.values.professionalism.title",
    description: "about.values.professionalism.description",
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  {
    label: "common.home",
    link: "/",
  },
  {
    label: "common.about",
    link: "/services",
  }
];

useSeoMeta({
  title: () => t("about.metaTitle"),
  description: () => t("about.metaDescription"),
});
</script>

<template>
  <main class="bg-background text-text">
    <!-- Breadcrumbs -->
    <div class="mx-auto max-w-7xl lg:px-8">
      <LayoutAppBreadcrumbs :items="breadcrumbs" />
    </div>
    
    <!-- Hero -->
    <section
      class="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24"
    >
      <div>
        <LayoutAppTitle :item="heroSection" />

        <LayoutAppButton
          :name="'about.servicesButton'"
          :link="'/services'"
          :rounded="'rounded-full'"
          :custom-class="'mt-8 inline-flex px-7 py-4'"
        />
      </div>

      <div
        class="aspect-[4/5] overflow-hidden rounded-[48%_48%_16px_16px] bg-surface-alt"
      >
        <NuxtImg
          src="/images/hero_1.jpg"
          :alt="t('about.imageAlt')"
          class="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    </section>

    <!-- Philosophy -->
    <section class="bg-surface-alt px-5 py-20 sm:px-8 lg:py-28">
      <div class="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <span
            class="text-xs font-semibold uppercase tracking-[0.3em] text-primary"
          >
            {{ t("about.philosophyLabel") }}
          </span>

          <h2 class="mt-5 font-display text-3xl leading-tight sm:text-4xl">
            {{ t("about.philosophyTitle") }}
          </h2>
        </div>

        <div class="space-y-5 leading-8 text-text-secondary">
          <p>{{ t("about.philosophyText1") }}</p>
          <p>{{ t("about.philosophyText2") }}</p>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="px-5 py-20 sm:px-8 lg:py-28">
      <div class="mx-auto max-w-7xl">
        <div class="mx-auto max-w-2xl text-center">
          <span
            class="text-xs font-semibold uppercase tracking-[0.3em] text-primary"
          >
            {{ t("about.valuesLabel") }}
          </span>

          <h2 class="mt-4 font-display text-3xl sm:text-4xl">
            {{ t("about.valuesTitle") }}
          </h2>
        </div>

        <div class="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="value in values"
            :key="value.title"
            class="rounded-2xl border border-border bg-surface p-7"
          >
            <LayoutAppCard :item="value" />
          </article>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="px-5 pb-20 sm:px-8 lg:pb-28">
      <div
        class="mx-auto max-w-7xl rounded-3xl bg-surface-alt px-6 py-14 text-center sm:px-12 sm:py-20"
      >
        <h2 class="font-display text-3xl sm:text-5xl">
          {{ t("about.ctaTitle") }}
        </h2>

        <p class="mx-auto mt-5 mb-3 max-w-xl leading-7 text-text-secondary">
          {{ t("about.ctaDescription") }}
        </p>

        <LayoutAppButton
          :name="'common.booking'"
          :link="'/booking'"
          :custom-class="'inline-flex'"
        />
      </div>
    </section>
  </main>
</template>
