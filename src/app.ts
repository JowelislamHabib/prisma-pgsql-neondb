import express, { type Request, type Response } from "express";

export const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});
