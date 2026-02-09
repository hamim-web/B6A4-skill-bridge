import { Request, Response, NextFunction } from 'express';
import prisma from '../../lib/prisma';
import ApiError from '../../errors/ApiError';

const createBooking = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const studentId = req.user!.id;
        const { tutorId, date, timeSlot } = req.body;

        // Prevent a user from booking a session with themselves
        if (studentId === tutorId) {
            throw new ApiError(400, 'You cannot book a session with yourself.');
        }

        const newBooking = await prisma.booking.create({
            data: {
                studentId,
                tutorId,
                date: new Date(date),
                timeSlot,
                // The status will default to PENDING as per the schema
            },
            include: {
                student: { select: { name: true, email: true }},
                tutor: { select: { name: true, email: true }},
            }
        });

        res.status(201).json({
            success: true,
            message: 'Booking created successfully and is pending confirmation.',
            data: newBooking,
        });

    } catch (error) {
        next(error);
    }
};

const updateBookingStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const loggedInUserId = req.user!.id;
        const userRole = req.user!.role;
        const { bookingId } = req.params;
        const { status } = req.body;

        const booking = await prisma.booking.findUnique({
            where: { id: bookingId },
        });

        if (!booking) {
            throw new ApiError(404, 'Booking not found');
        }

        // Only the tutor of the booking or a student cancelling can update it.
        if (userRole === 'TUTOR' && booking.tutorId !== loggedInUserId) {
            throw new ApiError(403, 'Forbidden: You are not the tutor for this booking.');
        } else if (userRole === 'STUDENT' && booking.studentId !== loggedInUserId) {
            throw new ApiError(403, 'Forbidden: You are not the student for this booking.');
        } else if (userRole === 'STUDENT' && status !== 'CANCELLED') {
             throw new ApiError(403, 'Forbidden: Students can only cancel their bookings.');
        }

        const updatedBooking = await prisma.booking.update({
            where: { id: bookingId },
            data: { status },
            include: {
                student: { select: { name: true, email: true }},
                tutor: { select: { name: true, email: true }},
            }
        });

        res.status(200).json({
            success: true,
            message: 'Booking status updated successfully',
            data: updatedBooking,
        });

    } catch (error) {
        next(error);
    }
};


export const BookingControllers = {
  createBooking,
  updateBookingStatus
};
