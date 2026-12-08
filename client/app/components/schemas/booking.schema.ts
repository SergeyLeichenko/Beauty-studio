import { z } from 'zod'

export const createBookingSchema = (
  t: (key: string) => string,
  today: string,
) => {
  return z.object({
    // Service
    serviceId: z
      .string()
      .min(1, t('booking.validation.serviceRequired')),

    // Specialist
    specialistId: z.string(),

    // Date
    date: z
      .string()
      .min(1, t('booking.validation.dateRequired'))
      .refine((value) => value >= today, {
        message: t('booking.validation.datePast'),
      }),

    // Time
    time: z
      .string()
      .min(1, t('booking.validation.timeRequired')),

    // Name
    name: z
      .string()
      .trim()
      .min(2, t('booking.validation.nameMin'))
      .max(100, t('booking.validation.nameMax')),

    // Phone
    phone: z
      .string()
      .trim()
      .min(1, t('booking.validation.phoneRequired'))
      .regex(/^\+?[0-9\s()-]+$/, {
        message: t('booking.validation.phoneInvalid'),
      })
      .refine(
        (value) => {
          const digits = value.replace(/\D/g, '')
          return digits.length >= 10 && digits.length <= 15
        },
        {
          message: t('booking.validation.phoneInvalid'),
        },
      ),

    // Email
    email: z
      .string()
      .trim()
      .email(t('booking.validation.emailInvalid'))
      .or(z.literal('')),

    // Comment
    comment: z
      .string()
      .max(500, t('booking.validation.commentMax')),
  })
}