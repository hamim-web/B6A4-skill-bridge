import express, { Application, Request, Response } from 'express';
import cors from 'cors';

const app: Application = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// A simple test route
app.get('/api/v1', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the SkillBridge API!',
  });
});

// In the next phases, we will add application routes, a global error handler,
// and a middleware for handling 404 Not Found errors.

export default app;
