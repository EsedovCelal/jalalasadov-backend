import mongoose from "mongoose";

export type ProjectType = {
  _id: string;
  name: string;
  date: string;
  description: string;
  image: string;
  link: string;
};

const projectSchema = new mongoose.Schema<ProjectType>({
  name: { type: String, required: true },
  date: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  link: { type: String, required: true },
});

const Project = mongoose.model<ProjectType>("Project", projectSchema);

export default Project;
