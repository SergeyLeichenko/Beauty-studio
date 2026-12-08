<script setup lang="ts">
import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-vue-next";

// Types
import type { BreadcrumbItem } from "@/types/app";

const { t } = useI18n();

const heroSection = {
  upTitle: "contacts.eyebrow",
  title: "contacts.title",
  description: "contacts.description",
};

const values = [
  {
    icon: MapPin,
    title: "contacts.addressTitle",
    description: "contacts.addressValue",
  },
  {
    icon: Phone,
    title: "contacts.phoneTitle",
    description: "contacts.phoneValue",
  },
  {
    icon: Mail,
    title: "contacts.emailTitle",
    description: "contacts.emailValue",
  },
  {
    icon: Clock,
    title: "contacts.hoursTitle",
    description: "contacts.hoursValue",
  },
];

const breadcrumbs: BreadcrumbItem[] = [
  {
    label: "common.home",
    link: "/",
  },
  {
    label: "common.contacts",
    link: "/services",
  },
];

useSeoMeta({
  title: () => t("contacts.metaTitle"),
  description: () => t("contacts.metaDescription"),
});
</script>

<template>
  <main class="bg-background text-text">
    <!-- Breadcrumbs -->
    <div class="mx-auto max-w-7xl lg:px-8">
      <LayoutAppBreadcrumbs :items="breadcrumbs" />
    </div>

    <!-- Intro -->
    <section class="px-5 pb-14 pt-16 sm:px-8 lg:px-16 lg:pb-20 lg:pt-24">
      <div class="mx-auto max-w-7xl">
        <LayoutAppTitle :item="heroSection" />
      </div>
    </section>

    <!-- Contact information -->
    <section class="px-5 pb-20 sm:px-8 lg:px-16 lg:pb-28">
      <div class="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
        <div class="space-y-5">
          <div
            v-for="(value, index) in values"
            :key="index"
            class="rounded-2xl border border-border bg-surface p-6"
          >
            <LayoutAppCard :item="value" />
          </div>
        </div>

        <!-- Contact CTA -->
        <div
          class="flex flex-col justify-between rounded-3xl bg-surface-alt p-8 sm:p-12"
        >
          <div>
            <span
              class="text-xs font-semibold uppercase tracking-[0.3em] text-primary"
            >
              Beauty Studio
            </span>

            <h2 class="mt-5 font-display text-3xl sm:text-4xl">
              {{ t("contacts.ctaTitle") }}
            </h2>

            <p class="mt-5 leading-8 text-text-secondary">
              {{ t("contacts.ctaDescription") }}
            </p>
          </div>

          <div class="mt-12 space-y-4">
            <LayoutAppButton
              :name="'common.booking'"
              :link="'/booking'"
              :rounded="'rounded-full'"
              :custom-class="'flex w-full justify-center'"
            />

            <LayoutAppButton
              :name="'contacts.servicesButton'"
              :link="'/services'"
              :rounded="'rounded-full'"
              :text-color="'text-text'"
              :custom-class="'flex w-full justify-center border border-border bg-transparent  hover:border-primary hover:text-white'"
            />
          </div>

          <div class="mt-12 border-t border-border pt-7">
            <div class="flex items-center gap-2 text-sm text-text-secondary">
              <Instagram :size="19" class="text-primary" />
              {{ t("contacts.socialLabel") }}
            </div>

            <p class="mt-3 text-sm text-muted">
              {{ t("contacts.socialValue") }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Map placeholder -->
    <section class="bg-surface-alt px-5 py-16 sm:px-8 lg:px-16">
      <div class="mx-auto max-w-7xl text-center">
        <MapPin class="mx-auto text-primary" :size="30" />

        <h2 class="mt-5 font-display text-3xl">
          {{ t("contacts.mapTitle") }}
        </h2>

        <p class="mx-auto mt-4 max-w-xl leading-7 text-text-secondary">
          {{ t("contacts.mapDescription") }}
        </p>
      </div>
    </section>
  </main>
</template>
