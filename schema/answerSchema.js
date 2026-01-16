import mongoose from "mongoose";

const answerSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  question: {
    type: String,
    required: true
  },
  answer: {
    type: String,
    required: true,
    trim: true,
  },
  approved: {
    type: Boolean,
    required:false,
  },
}, {
  timestamps: true,
  versionKey: false,
  toJSON: {
    transform(doc, ret) {
      delete ret.__v;
      return ret;
    }
  }
});

const Answer = mongoose.model("Answer", answerSchema, "answers");

export default Answer;