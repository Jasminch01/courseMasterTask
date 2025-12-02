import jwt, { JwtPayload } from "jsonwebtoken";
import { error } from "console";
import { NextFunction, Request, Response } from "express";
import config from "../config";
import user from "../models/user.model";

export const auth = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      res.status(403).json({
        message: error instanceof Error ? error.message : "unauthorize access",
      });
    }
    const decoded = jwt.verify(
      token,
      config.jwt_access_secret as string
    ) as JwtPayload;

    const { userEmail, role } = decoded;
    console.log(role, userEmail);
    const isUserExist = user.findOne({ email: userEmail });

    if (!isUserExist) {
      res.status(404).json({
        message: error instanceof Error ? error.message : "user not found",
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message:
        error instanceof Error ? error.message : "user authorization failed",
    });
  }
};
