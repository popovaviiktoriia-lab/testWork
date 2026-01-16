import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    image: {
        type: String,
        required: false
    },
    name: {
        type: String,
        required: true,
    },
    surname: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["teacher", "student"],
        default: "student"
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
    },
    password: {
        type: String,
        required: true,
    },
    courseCategory: {
        type: String,
        required: false
    }
}, {
    versionKey: false,
    toJSON: {
        transform(doc, ret) {
            delete ret.password;
            delete ret.__v;
            return ret;
        }
    }
})

const Student = mongoose.model("Students", studentSchema, "students")
export default Student