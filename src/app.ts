import express, { type Request, type Response } from "express";
import { userRoute } from "./app/modules/users/user.route";

export const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

const apiVersion = "/api/v1";

app.use(`${apiVersion}/users`, userRoute);
