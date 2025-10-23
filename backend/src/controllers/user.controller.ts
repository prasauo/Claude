import { Request, Response, NextFunction } from 'express';
import { query } from '../config/database';
import { createError } from '../middleware/errorHandler';

/**
 * Update user profile
 */
export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;
    const { firstName, lastName, phone, company } = req.body;

    const result = await query(
      `UPDATE users
       SET first_name = COALESCE($1, first_name),
           last_name = COALESCE($2, last_name),
           phone = COALESCE($3, phone),
           company = COALESCE($4, company),
           updated_at = NOW()
       WHERE id = $5
       RETURNING id, email, first_name, last_name, phone, company`,
      [firstName, lastName, phone, company, userId]
    );

    if (result.rows.length === 0) {
      throw createError('Użytkownik nie znaleziony', 404);
    }

    const user = result.rows[0];

    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        phone: user.phone,
        company: user.company
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get user statistics
 */
export const getUserStats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;

    const result = await query(
      `SELECT
        COUNT(*) as total_shipments,
        SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) as delivered_shipments,
        SUM(final_price) as total_spent
       FROM shipments
       WHERE user_id = $1`,
      [userId]
    );

    const stats = result.rows[0];

    res.json({
      success: true,
      data: {
        totalShipments: parseInt(stats.total_shipments || 0),
        deliveredShipments: parseInt(stats.delivered_shipments || 0),
        totalSpent: parseFloat(stats.total_spent || 0)
      }
    });
  } catch (error) {
    next(error);
  }
};
