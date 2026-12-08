
<script setup lang="ts">
// Types
import type { BookingFormPayload } from "@/types/booking";

const services = [
  { id: '1', name: 'Стрижка' },
  { id: '2', name: 'Фарбування волосся' },
  { id: '3', name: 'Манікюр' },
  { id: '4', name: 'Макіяж' },
]

const specialists = [
  { id: '1', name: 'Анна' },
  { id: '2', name: 'Марія' },
  { id: '3', name: 'Олена' },
]

const handleBooking = (payload: BookingFormPayload) => {
  console.log('Booking data:', payload)

  // Пізніше тут буде API-запит:
  // await $fetch('/bookings', {
  //   method: 'POST',
  //   body: payload,
  // })
}
</script>

<template>
  <section class="mx-auto max-w-2xl px-5 py-16">
    <div class="mb-10 text-center">
      <p class="mb-3 text-sm uppercase tracking-[0.3em] text-primary">
        Beauty Studio
      </p>

      <h1 class="font-display text-4xl">
        Онлайн-запис
      </h1>

      <p class="mt-4 text-muted">
        Оберіть послугу та зручний час для візиту
      </p>
    </div>

    <BookingForm
      :services="services"
      :specialists="specialists"
      @submit="handleBooking"
    />
  </section>
</template>
