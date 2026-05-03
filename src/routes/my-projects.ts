import express, { Request, Response } from "express";
import mongoose from "mongoose";
import Project, { ProjectType } from "../models/project";

const router = express.Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const newProject = new Project(req.body);
    await newProject.save();

    res.status(201).json({ message: "Project received", project: newProject });
  } catch (e) {
    (console.log("Error creating project", e),
      res.status(500).json({ message: "Something went wrong" }));
  }
});

export default router;
