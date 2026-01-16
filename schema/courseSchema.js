import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { type: String, enum: ["IT", "Design", "Marketing", "Business"] },
  //image: String, 
  level: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
  lessons: [
    {
      title: String,
      content: String,
    },
  ],
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
  teacher: {type: mongoose.Schema.Types.ObjectId, ref: "Student"},
},
  {
    versionKey: false,
    toJSON: {
      transform(doc, ret) {
        delete ret.__v;
        return ret;
      }
    }
  }
);
const Course = mongoose.model("Course", courseSchema, "course")
export default Course
