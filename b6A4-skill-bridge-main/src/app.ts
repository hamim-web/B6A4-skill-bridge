import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { AuthRoutes } from './modules/auth/auth.router';
import globalErrorHandler from './middleware/globalErrorHandler';
import notFound from './middleware/notFound';
import { BookingRoutes } from './modules/booking/booking.router';

const app: Application = express();

// Global Middlewares
app.use(express.json());
app.use(cors()); // In a real app, you should configure origins
app.use(express.urlencoded({ extended: true }));

// Test Route to ensure the server is running
app.get('/api/v1', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the SkillBridge API!',
  });
});

// Application Routes
app.use('/api/v1/auth', AuthRoutes);
app.use('/api/v1/bookings', BookingRoutes);


// Global Error Handler and Not Found Middleware
// These must be the last to be registered
app.use(globalErrorHandler);
app.use(notFound);

export default app;