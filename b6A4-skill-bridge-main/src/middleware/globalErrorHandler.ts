import { ErrorRequestHandler, Response } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';
import ApiError from '../errors/ApiError';

const handleZodError = (res: Response, err: ZodError) => {
  const errorSources = err.issues.map(issue => ({
    path: issue.path.join('.'),
    message: issue.message,
  }));
  return res.status(400).json({
    success: false,
    message: 'Validation Error',
    errorSources,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

const handlePrismaError = (res: Response, err: Prisma.PrismaClientKnownRequestError) => {
    let statusCode = 400;
    let message = 'An error occurred';
    let errorSources: { path: string | (string | number)[], message: string }[] = [];

    // Unique constraint violation
    if (err.code === 'P2002') {
        statusCode = 409; // Conflict
        const target = (err.meta?.target as string[])?.join(', ');
        message = `A record with this ${target} already exists.`;
        errorSources = [{ path: '', message }];
    } else {
        message = err.message;
        errorSources = [{ path: '', message: 'A database error occurred.' }];
    }

    return res.status(statusCode).json({
        success: false,
        message,
        errorSources,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    });
};

const globalErrorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (err instanceof ZodError) {
    return handleZodError(res, err);
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    return handlePrismaError(res, err);
  }

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errorSources: [{ path: '', message: err.message }],
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    });
  }

  // Fallback for generic errors
  return res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    errorSources: [{ path: '', message: err.message || 'An unknown error occurred' }],
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

export default globalErrorHandler;
