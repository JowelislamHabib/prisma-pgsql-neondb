import express, { type Request, type Response } from "express";
import { userRoute } from "./app/modules/users/user.route";
import { categoryRoute } from "./app/modules/categories/category.route";
import { productRoute } from "./app/modules/products/product.route";
import { orderRoute } from "./app/modules/orders/order.route";
import { reviewRoute } from "./app/modules/reviews/review.route";

export const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

const apiVersion = "/api/v1";

app.use(`${apiVersion}/users`, userRoute);
app.use(`${apiVersion}/categories`, categoryRoute);
app.use(`${apiVersion}/products`, productRoute);
app.use(`${apiVersion}/orders`, orderRoute);
app.use(`${apiVersion}/reviews`, reviewRoute);

export default app;
