import { Request, Response, NextFunction } from "express";
import { HttpException } from "../utils/http.exception";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.headers["x-api-key"];
  const expected = process.env.API_KEY;
  if (!expected?.trim() || apiKey !== expected) {
    next(new HttpException(401, "Unauthorized: Invalid API Key"));
  } else {
    next();
  }
};
