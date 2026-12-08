<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";

const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <section class="relative overflow-hidden bg-surface-alt">
    <div
      class="mx-auto grid min-h-[600px] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-20"
    >
      <!-- Content -->
      <div class="relative z-10 max-w-xl">
        <span
          class="text-xs font-semibold uppercase tracking-[0.3em] text-primary"
        >
          {{ t("home.label") }}
        </span>

        <h1
          class="mt-6 font-display text-5xl leading-[1.15] text-text sm:text-6xl lg:text-7xl"
        >
          {{ t("home.title") }}
        </h1>

        <p class="mt-7 max-w-md text-base leading-8 text-text-secondary">
          {{ t("home.subtitle") }}
        </p>

        <div class="mt-10 flex flex-wrap items-center gap-5">
          <LayoutAppButton
            :name="'home.button'"
            :link="'/booking'"
            :rounded="'rounded-full'"
            :customClass="'inline-flex px-8 py-4'"
          />

          <NuxtLink
            :to="localePath('/services')"
            class="text-sm font-medium text-text underline decoration-primary underline-offset-8 hover:text-primary"
          >
            {{ t("services.all") }}
          </NuxtLink>
        </div>
      </div>

      <!-- Image -->
      <div class="relative min-h-[350px] lg:min-h-[520px]">
        <div
          class="absolute inset-0 rounded-[48%_48%_12px_12px] bg-gradient-to-br from-secondary via-primary-light to-primary opacity-60"
        />
        <div
          class="absolute inset-0 rounded-[48%_48%_12px_12px] bg-cover bg-center"
          style="background-image: url(&quot;/images/hero_1.jpg&quot;)"
        />
      </div>
    </div>
  </section>
</template>
