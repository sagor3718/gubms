import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import customError from "./app/error/customError";
import globalErrorHandler from "./app/middleware/globalErrorHandler";
import { appRouter } from "./app/routes";

const app = express();
app.use(
  cors({
    origin: "*",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    exposedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 200,
  }),
);
app.use(express.json());

app.use(appRouter);
app.get("/", (req: Request, res: Response) => {
  res.send("Hello there");
});
app.all(/(.*)/, (req: Request, res: Response, next: NextFunction) => {
  const msg = `Can't find this route: ${req.originalUrl}`;
  const error = new customError(msg, 404);

  next(error);
});
app.use(globalErrorHandler);
export default app;
