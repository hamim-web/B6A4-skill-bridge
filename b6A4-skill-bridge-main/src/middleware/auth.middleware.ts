import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
import prisma from '../lib/prisma';
import ApiError from '../errors/ApiError';
import { Role } from '@prisma/client';

export const auth = (...requiredRoles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        throw new ApiError(401, 'You are not authorized');
      }

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;

      // Check if user exists
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
      });

      if (!user) {
        throw new ApiError(404, 'User not found');
      }

      // Check if user is banned
      if (user.isBanned) {
        throw new ApiError(403, 'This user is banned');
      }
      
      // Attach user to the request object
      req.user = user;

      // Check if user has the required role
      if (requiredRoles.length && !requiredRoles.includes(user.role)) {
        throw new ApiError(403, 'Forbidden: You do not have permission to perform this action');
      }
      
      next();
    } catch (error) {
      // Pass errors to the global error handler
      next(error);
    }
  };
};
