import express, { Response, Request } from "express";
import cors from "cors";
import mongoose from "mongoose";
import newProjectRoutes from "../src/routes/my-projects";
import "dotenv/config";

const app = express();
app.use(express.json());
mongoose.connect(process.env.MONGODB_CONNECTION_STRING as string);

app.use("/api/add-project", newProjectRoutes);

app.listen(7000, () => {
  console.log("server running on localhost: 7000");
});
