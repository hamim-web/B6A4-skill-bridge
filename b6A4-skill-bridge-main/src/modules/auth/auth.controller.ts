import { Request, Response, NextFunction } from 'express';
import prisma from '../../lib/prisma';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import ApiError from '../../errors/ApiError';

const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 12);

    const result = await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role,
            },
        });

        if (role === 'TUTOR') {
            await tx.tutorProfile.create({
                data: {
                    userId: user.id,
                    // Tutors can populate their profile details later
                }
            });
        }
        
        // Exclude password from the returned user object
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const loginUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            throw new ApiError(401, 'Invalid email or password');
        }

        if (user.isBanned) {
            throw new ApiError(403, 'Your account is banned and cannot be accessed.');
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            throw new ApiError(401, 'Invalid email or password');
        }
        
        const jwtPayload = {
            userId: user.id,
            role: user.role,
            email: user.email,
        };

        const token = jwt.sign(
            jwtPayload,
            process.env.JWT_SECRET as string,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        const { password: _, ...userWithoutPassword } = user;

        res.status(200).json({
            success: true,
            message: 'User logged in successfully',
            data: {
                user: userWithoutPassword,
                token,
            },
        });

    } catch (error) {
        next(error);
    }
};


export const AuthControllers = {
  registerUser,
  loginUser
};
