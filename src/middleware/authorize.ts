import { Request, Response, NextFunction } from "express";
import { Role } from "@prisma/client";

export const authorize = (...roles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // Simulate getting role from request header (replace with JWT later)
    const userRole = req.headers["x-user-role"] as Role;

    if (!userRole || !roles.includes(userRole)) {
      res.status(403).json({
        success: false,
        message: "Forbidden: you do not have permission to access this resource",
      });
      return;
    }

    next();
  };
};