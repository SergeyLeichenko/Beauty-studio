
<script setup lang="ts">
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { createBookingSchema } from "../schemas/booking.schema";

// Types
import type {
  BookingOption,
  BookingFormPayload,
} from "@/types/booking";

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

  return new Date(date.getTime() - offset * 60_000)
    .toISOString()
    .slice(0, 10);
};

const today = getLocalDate();

// Select options
const serviceOptions = computed(() =>
  props.services.map((service) => ({
    label: service.name,
    value: service.id,
    translate: false,
  })),
);

const specialistOptions = computed(() => [
  {
    label: "booking.anySpecialist",
    value: "",
  },
  ...props.specialists.map((specialist) => ({
    label: specialist.name,
    value: specialist.id,
    translate: false,
  })),
]);

const timeOptions = computed(() =>
  props.availableTimes.map((time) => ({
    label: time,
    value: time,
    translate: false,
  })),
);

// Validation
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

const {
  defineField,
  errors,
  handleSubmit,
  resetForm,
  isSubmitting,
} = useForm<BookingFormPayload>({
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

// Submit
const onSubmit = handleSubmit((values) => {
  emit("submit", { ...values });
});

// Expose reset method to parent
defineExpose({
  resetForm,
});
</script>

<template>
  <form class="space-y-6" novalidate @submit.prevent="onSubmit">
    <!-- Service -->
    <LayoutFormAppSelect
      id="booking-service"
      v-model="serviceId"
      v-bind="serviceAttrs"
      label="booking.service"
      placeholder="booking.selectService"
      :options="serviceOptions"
      :required="true"
      :error="errors.serviceId"
      :custom-class="''"
    />

    <!-- Specialist -->
    <LayoutFormAppSelect
      id="booking-specialist"
      v-model="specialistId"
      v-bind="specialistAttrs"
      label="booking.specialist"
      :options="specialistOptions"
    />

    <!-- Date and time -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <LayoutFormAppInput
        id="booking-date"
        v-model="date"
        v-bind="dateAttrs"
        type="date"
        label="booking.date"
        :min="today"
        :error="errors.date"
        required
      />

      <LayoutFormAppSelect
        id="booking-time"
        v-model="time"
        v-bind="timeAttrs"
        label="booking.time"
        placeholder="booking.selectTime"
        :options="timeOptions"
        :error="errors.time"
      />
    </div>

    <!-- Customer name -->
    <LayoutFormAppInput
      id="booking-name"
      v-model="name"
      v-bind="nameAttrs"
      label="booking.name"
      placeholder="booking.namePlaceholder"
      autocomplete="name"
      :error="errors.name"
      required
    />

    <!-- Phone and email -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <LayoutFormAppInput
        id="booking-phone"
        v-model="phone"
        v-bind="phoneAttrs"
        type="tel"
        label="booking.phone"
        placeholder="+380..."
        autocomplete="tel"
        :error="errors.phone"
        required
      />

      <LayoutFormAppInput
        id="booking-email"
        v-model="email"
        v-bind="emailAttrs"
        type="email"
        label="booking.email"
        placeholder="email@example.com"
        autocomplete="email"
        :error="errors.email"
      />
    </div>

    <!-- Comment -->
    <LayoutFormAppTextarea
      id="booking-comment"
      v-model="comment"
      v-bind="commentAttrs"
      label="booking.comment"
      placeholder="booking.commentPlaceholder"
      :rows="4"
      :maxlength="500"
      :error="errors.comment"
    />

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
