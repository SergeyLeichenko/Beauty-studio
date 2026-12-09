<script setup lang="ts">
import { Menu, X } from "lucide-vue-next";

const localePath = useLocalePath();

const isMenuOpen = ref<boolean>(false);
const isCartOpen = ref(false);
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur"
  >
    <div
      class="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8"
    >
      <!-- Logo -->
      <NuxtLink
        :to="localePath('/')"
        class="flex flex-col"
        @click="isMenuOpen = false"
      >
        <span
          class="font-display text-2xl font-semibold tracking-wide text-text"
        >
          Beauty Studio
        </span>
        <span class="text-[10px] uppercase tracking-[0.3em] text-muted">
          Beauty & Care
        </span>
      </NuxtLink>

      <!-- Desktop navigation -->
      <LayoutAppNav />

      <!-- Actions -->
      <div class="flex items-center gap-4">
        <!-- Theme switch -->
        <LayoutThemeSwitch />

        <!-- Language switch -->
        <LayoutLanguageSwitch />

        <!-- Cart -->
        <LayoutAppCart @open-cart="isCartOpen = true" />

        <CartDrawer :open="isCartOpen" @close="isCartOpen = false" />

        <!-- User -->
        <LayoutAppUser />

        <!-- Booking button -->
        <LayoutAppButton
          :name="'common.booking'"
          :link="'/booking'"
          :rounded="'rounded-full'"
          :hidden="'hidden md:inline-flex'"
        />

        <!-- Mobile menu button -->
        <button
          type="button"
          class="flex items-center justify-center text-text lg:hidden cursor-pointer"
          :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="isMenuOpen"
          @click="isMenuOpen = !isMenuOpen"
        >
          <X v-if="isMenuOpen" :size="25" />
          <Menu v-else :size="25" />
        </button>
      </div>
    </div>

    <!-- Mobile navigation -->
    <div
      v-if="isMenuOpen"
      class="border-t border-border bg-surface px-5 py-7 lg:hidden"
    >
      <LayoutAppNav mobile @navigate="isMenuOpen = false" />

      <LayoutAppButton
        :name="'common.booking'"
        :link="'/booking'"
        :rounded="'rounded-full'"
        :custom-class="'mt-7 flex w-full justify-center'"
        :hidden="'inline-flex md:hidden'"
        @click="isMenuOpen = false"
      />
    </div>
  </header>
</template>
