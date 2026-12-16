
<script setup lang="ts">
import { MapPin } from "lucide-vue-next";

// Types
import type { CheckoutForm } from "@/types/checkout";

const { t } = useI18n();

const props = defineProps<{
  modelValue: CheckoutForm;
  errors?: Partial<Record<keyof CheckoutForm, string>>;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: CheckoutForm];
}>();

const updateField = <K extends keyof CheckoutForm>(
  field: K,
  value: CheckoutForm[K],
) => {
  emit("update:modelValue", {
    ...props.modelValue,
    [field]: value,
  });
};
</script>

<template>
  <div class="space-y-6">
    <!-- Contact information -->
    <section class="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <h2 class="font-display text-xl font-semibold text-text">
        {{ t("checkout.contact.title") }}
      </h2>

      <p class="mt-1 text-sm text-text-secondary">
        {{ t("checkout.contact.description") }}
      </p>

      <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <LayoutAppInput
          id="checkout-name"
          :label="t('checkout.contact.name')"
          :model-value="modelValue.name"
          :error="errors?.name"
          :placeholder="t('checkout.contact.namePlaceholder')"
          autocomplete="name"
          required
          @update:model-value="updateField('name', String($event))"
        />

        <LayoutAppInput
          id="checkout-phone"
          type="tel"
          :label="t('checkout.contact.phone')"
          :model-value="modelValue.phone"
          :error="errors?.phone"
          :placeholder="t('checkout.contact.phonePlaceholder')"
          autocomplete="tel"
          required
          @update:model-value="updateField('phone', String($event))"
        />

        <div class="sm:col-span-2">
          <LayoutAppInput
            id="checkout-email"
            type="email"
            :label="t('checkout.contact.email')"
            :model-value="modelValue.email"
            :error="errors?.email"
            :placeholder="t('checkout.contact.emailPlaceholder')"
            autocomplete="email"
            required
            @update:model-value="updateField('email', String($event))"
          />
        </div>
      </div>
    </section>

    <!-- Delivery address -->
    <section class="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div class="flex items-center gap-3">
        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <MapPin :size="20" />
        </div>

        <div>
          <h2 class="font-display text-xl font-semibold text-text">
            {{ t("checkout.delivery.title") }}
          </h2>

          <p class="mt-1 text-sm text-text-secondary">
            {{ t("checkout.delivery.description") }}
          </p>
        </div>
      </div>

      <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div class="sm:col-span-2">
          <LayoutAppInput
            id="checkout-city"
            :label="t('checkout.delivery.city')"
            :model-value="modelValue.city"
            :error="errors?.city"
            :placeholder="t('checkout.delivery.cityPlaceholder')"
            autocomplete="address-level2"
            required
            @update:model-value="updateField('city', String($event))"
          />
        </div>

        <div class="sm:col-span-2">
          <LayoutAppInput
            id="checkout-street"
            :label="t('checkout.delivery.street')"
            :model-value="modelValue.street"
            :error="errors?.street"
            :placeholder="t('checkout.delivery.streetPlaceholder')"
            autocomplete="street-address"
            required
            @update:model-value="updateField('street', String($event))"
          />
        </div>

        <LayoutAppInput
          id="checkout-building"
          :label="t('checkout.delivery.building')"
          :model-value="modelValue.building"
          :error="errors?.building"
          :placeholder="t('checkout.delivery.buildingPlaceholder')"
          required
          @update:model-value="updateField('building', String($event))"
        />

        <LayoutAppInput
          id="checkout-apartment"
          :label="t('checkout.delivery.apartment')"
          :model-value="modelValue.apartment"
          :error="errors?.apartment"
          :placeholder="t('checkout.delivery.apartmentPlaceholder')"
          @update:model-value="updateField('apartment', String($event))"
        />
      </div>
    </section>

    <!-- Comment -->
    <section class="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <h2 class="font-display text-xl font-semibold text-text">
        {{ t("checkout.comment.title") }}
      </h2>

      <div class="mt-4">
        <LayoutAppTextarea
          id="checkout-comment"
          :model-value="modelValue.comment"
          :placeholder="t('checkout.comment.placeholder')"
          :rows="3"
          @update:model-value="updateField('comment', $event)"
        />
      </div>
    </section>
  </div>
</template>
