
<script setup lang="ts">
import { ArrowLeft, ShoppingBag } from "lucide-vue-next";

import type { CheckoutForm } from "@/types/checkout";

const { t } = useI18n();
const localePath = useLocalePath();

const cartStore = useCartStore();

// Form state
const form = reactive<CheckoutForm>({
  name: "",
  phone: "",
  email: "",
  city: "",
  street: "",
  building: "",
  apartment: "",
  comment: "",
  paymentMethod: "card",
});

// Validation
const errors = ref<Partial<Record<keyof CheckoutForm, string>>>({});

const isSubmitting = ref(false);
const orderCompleted = ref(false);

const validateForm = () => {
  const newErrors: Partial<Record<keyof CheckoutForm, string>> = {};

  if (!form.name.trim()) {
    newErrors.name = t("checkout.validation.name");
  }

  if (!form.phone.trim()) {
    newErrors.phone = t("checkout.validation.phone");
  } else if (!/^\+?[0-9\s()-]{10,20}$/.test(form.phone)) {
    newErrors.phone = t("checkout.validation.phoneInvalid");
  }

  if (!form.email.trim()) {
    newErrors.email = t("checkout.validation.email");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = t("checkout.validation.emailInvalid");
  }

  if (!form.city.trim()) {
    newErrors.city = t("checkout.validation.city");
  }

  if (!form.street.trim()) {
    newErrors.street = t("checkout.validation.street");
  }

  if (!form.building.trim()) {
    newErrors.building = t("checkout.validation.building");
  }

  errors.value = newErrors;

  return Object.keys(newErrors).length === 0;
};

// Submit order
const submitOrder = async () => {
  if (isSubmitting.value || cartStore.isEmpty) return;

  if (!validateForm()) {
    return;
  }

  isSubmitting.value = true;

  try {
    const order = {
      id: `BS-${Date.now()}`,
      ...form,
      items: cartStore.items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      })),
      totalPrice: cartStore.totalPrice,
      createdAt: new Date().toISOString(),
    };

    // Тимчасово зберігаємо замовлення в консолі.
    // Пізніше тут буде запит до API.
    console.log("New order:", order);

    orderCompleted.value = true;
    cartStore.clearCart();
  } finally {
    isSubmitting.value = false;
  }
};

// SEO
useSeoMeta({
  title: () => `${t("checkout.title")} | Beauty Studio`,
  description: () => t("checkout.description"),
});
</script>

<template>
  <main class="min-h-screen bg-background">
    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <!-- Breadcrumbs / Back -->
      <NuxtLink
        :to="localePath('/shop')"
        class="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-primary"
      >
        <ArrowLeft :size="17" />
        {{ t("checkout.backToShop") }}
      </NuxtLink>

      <!-- Page heading -->
      <div class="mt-8">
        <h1 class="font-display text-3xl font-semibold text-text sm:text-4xl">
          {{ t("checkout.title") }}
        </h1>

        <p class="mt-3 text-text-secondary">
          {{ t("checkout.description") }}
        </p>
      </div>

      <!-- Success -->
      <div
        v-if="orderCompleted"
        class="mx-auto mt-12 max-w-xl rounded-3xl border border-border bg-surface p-8 text-center sm:p-12"
      >
        <div
          class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary"
        >
          <ShoppingBag :size="30" />
        </div>

        <h2 class="mt-6 font-display text-2xl font-semibold text-text">
          {{ t("checkout.success.title") }}
        </h2>

        <p class="mt-3 leading-relaxed text-text-secondary">
          {{ t("checkout.success.description") }}
        </p>

        <NuxtLink
          :to="localePath('/shop')"
          class="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-8 py-3 font-medium text-white transition-colors hover:bg-primary-dark"
        >
          {{ t("checkout.success.backToShop") }}
        </NuxtLink>
      </div>

      <!-- Empty cart -->
      <div
        v-else-if="cartStore.isEmpty"
        class="mx-auto mt-12 max-w-xl rounded-3xl border border-border bg-surface p-8 text-center sm:p-12"
      >
        <ShoppingBag :size="42" class="mx-auto text-muted" />

        <h2 class="mt-5 font-display text-2xl font-semibold text-text">
          {{ t("shop.cart.empty.title") }}
        </h2>

        <p class="mt-3 text-text-secondary">
          {{ t("shop.cart.empty.description") }}
        </p>

        <NuxtLink
          :to="localePath('/shop')"
          class="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-8 py-3 font-medium text-white transition-colors hover:bg-primary-dark"
        >
          {{ t("shop.backToShop") }}
        </NuxtLink>
      </div>

      <!-- Checkout form -->
      <div v-else class="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <!-- Left column -->
        <div class="space-y-6 lg:col-span-2">
          <CheckoutContact
            v-model="form"
            :errors="errors"
          />

          <CheckoutPayment
            v-model="form.paymentMethod"
          />
        </div>

        <!-- Right column -->
        <div class="lg:col-span-1">
          <div class="lg:sticky lg:top-8">
            <CheckoutSummary
              :loading="isSubmitting"
              @submit="submitOrder"
            />
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
