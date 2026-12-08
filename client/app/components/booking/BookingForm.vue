<script setup lang="ts">
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { createBookingSchema } from "../schemas/booking.schema";
import { Asterisk } from "lucide-vue-next";

// Types
import type { BookingOption, BookingFormPayload } from "@/types/booking";

const props = withDefaults(
  defineProps<{
    services: BookingOption[];
    specialists?: BookingOption[];
    availableTimes?: string[];
  }>(),
  {
    specialists: () => [],
    availableTimes: () => [
      "09:00",
      "10:00",
      "11:00",
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
    ],
  },
);

const emit = defineEmits<{
  submit: [payload: BookingFormPayload];
}>();

const { t } = useI18n();

// Local date in YYYY-MM-DD format
const getLocalDate = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
};

const today = getLocalDate();

const validationSchema = computed(() =>
  toTypedSchema(createBookingSchema(t, today)),
);

const initialValues: BookingFormPayload = {
  serviceId: "",
  specialistId: "",
  date: "",
  time: "",
  name: "",
  phone: "",
  email: "",
  comment: "",
};

const { defineField, errors, handleSubmit, resetForm, isSubmitting } =
  useForm<BookingFormPayload>({
    validationSchema,
    initialValues,
  });

// Form fields
const [serviceId, serviceAttrs] = defineField("serviceId");
const [specialistId, specialistAttrs] = defineField("specialistId");
const [date, dateAttrs] = defineField("date");
const [time, timeAttrs] = defineField("time");
const [name, nameAttrs] = defineField("name");
const [phone, phoneAttrs] = defineField("phone");
const [email, emailAttrs] = defineField("email");
const [comment, commentAttrs] = defineField("comment");

const onSubmit = handleSubmit((values) => {
  emit("submit", { ...values });
});

// Expose reset method to parent if needed
defineExpose({
  resetForm,
});
</script>

<template>
  <form class="space-y-6" novalidate @submit.prevent="onSubmit">
    <!-- Service selection -->
    <div>
      <label
        for="booking-service"
        class="mb-2 flex text-sm font-medium text-text"
      >
        {{ t("booking.service") }}
        <Asterisk class="text-error" :size="14" />
      </label>

      <select
        id="booking-service"
        v-model="serviceId"
        v-bind="serviceAttrs"
        class="booking-input"
        :class="{ 'booking-input--error': errors.serviceId }"
      >
        <option value="" disabled>
          {{ t("booking.selectService") }}
        </option>

        <option
          v-for="service in props.services"
          :key="service.id"
          :value="service.id"
        >
          {{ service.name }}
        </option>
      </select>

      <p v-if="errors.serviceId" class="booking-error">
        {{ errors.serviceId }}
      </p>
    </div>

    <!-- Specialist selection -->
    <div>
      <label
        for="booking-specialist"
        class="mb-2 block text-sm font-medium text-text"
      >
        {{ t("booking.specialist") }}
      </label>

      <select
        id="booking-specialist"
        v-model="specialistId"
        v-bind="specialistAttrs"
        class="booking-input"
      >
        <option value="">
          {{ t("booking.anySpecialist") }}
        </option>

        <option
          v-for="specialist in props.specialists"
          :key="specialist.id"
          :value="specialist.id"
        >
          {{ specialist.name }}
        </option>
      </select>
    </div>

    <!-- Date and time -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div>
        <label
          for="booking-date"
          class="mb-2 flex text-sm font-medium text-text"
        >
          {{ t("booking.date") }}<Asterisk class="text-error" :size="14" />
        </label>

        <input
          id="booking-date"
          v-model="date"
          v-bind="dateAttrs"
          type="date"
          :min="today"
          class="booking-input"
          :class="{ 'booking-input--error': errors.date }"
        />

        <p v-if="errors.date" class="booking-error">
          {{ errors.date }}
        </p>
      </div>

      <div>
        <label
          for="booking-time"
          class="mb-2 flex text-sm font-medium text-text"
        >
          {{ t("booking.time") }}<Asterisk class="text-error" :size="14" />
        </label>

        <select
          id="booking-time"
          v-model="time"
          v-bind="timeAttrs"
          class="booking-input"
          :class="{ 'booking-input--error': errors.time }"
        >
          <option value="" disabled>
            {{ t("booking.selectTime") }}
          </option>

          <option
            v-for="availableTime in props.availableTimes"
            :key="availableTime"
            :value="availableTime"
          >
            {{ availableTime }}
          </option>
        </select>

        <p v-if="errors.time" class="booking-error">
          {{ errors.time }}
        </p>
      </div>
    </div>

    <!-- Customer name -->
    <div>
      <label
        for="booking-name"
        class="mb-2 flex text-sm font-medium text-text"
      >
        {{ t("booking.name") }} <Asterisk class="text-error" :size="14" />
      </label>

      <input
        id="booking-name"
        v-model="name"
        v-bind="nameAttrs"
        type="text"
        autocomplete="name"
        :placeholder="t('booking.namePlaceholder')"
        class="booking-input"
        :class="{ 'booking-input--error': errors.name }"
      />

      <p v-if="errors.name" class="booking-error">
        {{ errors.name }}
      </p>
    </div>

    <!-- Phone and email -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div>
        <label
          for="booking-phone"
          class="mb-2 flex text-sm font-medium text-text"
        >
          {{ t("booking.phone") }}<Asterisk class="text-error" :size="14" />
        </label>

        <input
          id="booking-phone"
          v-model="phone"
          v-bind="phoneAttrs"
          type="tel"
          autocomplete="tel"
          placeholder="+380..."
          class="booking-input"
          :class="{ 'booking-input--error': errors.phone }"
        />

        <p v-if="errors.phone" class="booking-error">
          {{ errors.phone }}
        </p>
      </div>

      <div>
        <label
          for="booking-email"
          class="mb-2 block text-sm font-medium text-text"
        >
          {{ t("booking.email") }}
        </label>

        <input
          id="booking-email"
          v-model="email"
          v-bind="emailAttrs"
          type="email"
          autocomplete="email"
          placeholder="email@example.com"
          class="booking-input"
          :class="{ 'booking-input--error': errors.email }"
        />

        <p v-if="errors.email" class="booking-error">
          {{ errors.email }}
        </p>
      </div>
    </div>

    <!-- Comment -->
    <div>
      <label
        for="booking-comment"
        class="mb-2 block text-sm font-medium text-text"
      >
        {{ t("booking.comment") }}
      </label>

      <textarea
        id="booking-comment"
        v-model="comment"
        v-bind="commentAttrs"
        rows="4"
        maxlength="500"
        :placeholder="t('booking.commentPlaceholder')"
        class="booking-input resize-none"
        :class="{ 'booking-input--error': errors.comment }"
      />

      <p v-if="errors.comment" class="booking-error">
        {{ errors.comment }}
      </p>
    </div>

    <!-- Submit -->
    <button
      type="submit"
      :disabled="isSubmitting"
      class="w-full bg-primary px-6 py-4 text-sm font-medium uppercase tracking-widest text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
    >
      {{ isSubmitting ? t("booking.submitting") : t("booking.submit") }}
    </button>

    <p class="text-center text-xs text-muted">
      {{ t("booking.requiredFields") }}
    </p>
  </form>
</template>

<style scoped>
.booking-input {
  width: 100%;
  border: 1px solid var(--theme-border);
  border-radius: 4px;
  background: var(--theme-surface);
  color: var(--theme-text);
  padding: 13px 15px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.booking-input:focus {
  border-color: var(--theme-primary);
}

.booking-input::placeholder {
  color: var(--theme-muted);
}

.booking-input--error {
  border-color: var(--theme-error);
}

.booking-error {
  margin-top: 6px;
  font-size: 12px;
  color: var(--theme-error);
}
</style>
