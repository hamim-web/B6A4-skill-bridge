import { Router } from 'express';
import { BookingControllers } from './booking.controller';
import validateRequest from '../../middleware/validateRequest';
import { BookingValidations } from './booking.validation';
import { auth } from '../../middleware/auth.middleware';
import { Role } from '@prisma/client';

const router = Router();

// Only authenticated students can create a booking request.
router.post(
  '/',
  auth(Role.STUDENT),
  validateRequest(BookingValidations.createBookingValidationSchema),
  BookingControllers.createBooking,
);

// The tutor of the booking can update its status.
// A student can also use this route, but only to cancel the booking.
router.patch(
    '/:bookingId/status',
    auth(Role.TUTOR, Role.STUDENT),
    validateRequest(BookingValidations.updateBookingStatusValidationSchema),
    BookingControllers.updateBookingStatus,
);

export const BookingRoutes = router;
