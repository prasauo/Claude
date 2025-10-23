import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { createError } from './errorHandler';

export interface AuthRequest extends Request {
  userId?: number;
  userEmail?: string;
}

export const authenticateToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      throw createError('Brak tokenu autoryzacji', 401);
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw createError('JWT secret is not configured', 500);
    }

    jwt.verify(token, secret, (err, decoded: any) => {
      if (err) {
        throw createError('Nieprawidłowy lub wygasły token', 403);
      }

      req.userId = decoded.userId;
      req.userEmail = decoded.email;
      next();
    });
  } catch (error) {
    next(error);
  }
};
