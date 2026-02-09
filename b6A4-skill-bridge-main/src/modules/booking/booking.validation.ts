import { z } from 'zod';
import { BookingStatus } from '@prisma/client';

const createBookingValidationSchema = z.object({
  body: z.object({
    tutorId: z.string().cuid('Invalid Tutor ID'),
    date: z.string().refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid date format. Expected ISO-8601 format.',
    }),
    timeSlot: z.string().min(1, 'Time slot is required'),
  }),
});

const updateBookingStatusValidationSchema = z.object({
  body: z.object({
    status: z.nativeEnum(BookingStatus, {
        errorMap: () => ({ message: `Status must be one of: ${Object.values(BookingStatus).join(', ')}` })
    }),
  }),
  params: z.object({
    bookingId: z.string().cuid('Invalid Booking ID in URL parameter'),
  })
});

export const BookingValidations = {
  createBookingValidationSchema,
  updateBookingStatusValidationSchema,
};
