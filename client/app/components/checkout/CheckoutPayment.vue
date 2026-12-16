
<script setup lang="ts">
import { CreditCard, Banknote } from "lucide-vue-next";
import type { PaymentMethod } from "@/types/checkout";

const { t } = useI18n();

const props = defineProps<{
  modelValue: PaymentMethod;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: PaymentMethod];
}>();

const paymentMethods = [
  {
    value: "card" as const,
    label: "checkout.payment.card",
    description: "checkout.payment.cardDescription",
    icon: CreditCard,
  },
  {
    value: "cash" as const,
    label: "checkout.payment.cash",
    description: "checkout.payment.cashDescription",
    icon: Banknote,
  },
];
</script>

<template>
  <section class="rounded-2xl border border-border bg-surface p-5 sm:p-6">
    <h2 class="font-display text-xl font-semibold text-text">
      {{ t("checkout.payment.title") }}
    </h2>

    <div class="mt-5 space-y-3">
      <label
        v-for="method in paymentMethods"
        :key="method.value"
        class="flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors"
        :class="
          modelValue === method.value
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/50'
        "
      >
        <input
          type="radio"
          name="paymentMethod"
          :value="method.value"
          :checked="modelValue === method.value"
          class="accent-primary"
          @change="emit('update:modelValue', method.value)"
        />

        <component
          :is="method.icon"
          :size="22"
          class="shrink-0 text-primary"
        />

        <div class="flex-1">
          <p class="font-medium text-text">
            {{ t(method.label) }}
          </p>
          <p class="mt-1 text-sm text-text-secondary">
            {{ t(method.description) }}
          </p>
        </div>
      </label>
    </div>
  </section>
</template>
