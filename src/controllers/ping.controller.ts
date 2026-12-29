import type { Request, Response, NextFunction } from "express";
import logger from "../config/logger.config.ts";

export const pingHandler = (req: Request, res: Response) => {
    logger.info("Ping request received");
    res.status(200).json({ message: "pong" });
}

