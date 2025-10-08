import express from "express";
import cookieParser from "cookie-parser";
import { PORT } from "./config/env.js";

//import for the routes
import authRouter from "./routes/authRoute.js";
import userRoute from "./routes/userRoute.js";
import subscriptionRouter from "./routes/subscriptionRoute.js";
import connectDB from "./Database/mongodb.js";
import errorHandler from "./middleware/errorMiddleware.js";
import arcjetMiddleware from "./middleware/arcjetMiddleware.js";
import workflowRoute from "./routes/workflowRoute.js";

const app = express();

//middleware to handlle different part of json data and cookie
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(arcjetMiddleware);

//middleware for API Routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/user", userRoute);
app.use("/api/v1/subscription", subscriptionRouter);
app.use("/api/v1/workflow", workflowRoute);

app.use(errorHandler);

app.listen(PORT, async () => {
  console.log(`Server is running in http://localhost:${PORT}`);
  await connectDB();
});

export default app;
