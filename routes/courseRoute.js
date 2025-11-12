import mongoose from "mongoose";
import express from 'express';
import Course from "../schema/courseSchema.js";

//works with transactions

const router = express.Router();

const db = mongoose.connection.useDb("School");
const CourseModel = db.model("Courses", Course.schema, "courses")

router.get("/getAllCourses", async (req, res) => {
    try {
        const getAllCourses = await CourseModel.find()
        if (getAllCourses) {
            return res.status(201).json(getAllCourses)
        }
        res.status(404).json({ success: false, message: "No course was found" })
    }
    catch (error) {
        res.status(500).json({ success: false, message: error })
    }
})

router.get("/getStudentCourse/:studentId", async (req, res) => {
    try {
        const studentId = req.params.studentId
        const studentCourse = await CourseModel.find({ students: studentId })
        if (studentCourse) {
            return res.status(201).json({ success: true, message: studentCourse })
        }
        return res.status(404).json({ success: false, message: "No course was found" })
    } catch (error) {
        throw new Error(error)
    }
})

router.post("/saveTheCourse", async (req, res) => {
    try {
        const checkCourseName = await CourseModel.findOne({ title: req.body.title })
        if (checkCourseName) {
            return res.status(400).json({ success: false, message: "Course with that name already exists" })
        }
        const course = await CourseModel.create(req.body)
        if (!course) {
            return res.status(400).json({ success: false, message: "Course wasn't saved" })
        }
        return res.status(201).json({ success: true, message: "Course was created successufully" })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
})

router.patch("/newSubscriber/:courseId", async (req, res) => {
    try {
        const courseId = req.params.courseId
        const studentId = req.body.studentId
        const courseExist = await CourseModel.findById(courseId)
        if (courseExist) {
            const studentAlreadyExists = courseExist.students.includes(studentId)
            if (studentAlreadyExists) {
                const numberOfStudents = await CourseModel.findByIdAndUpdate(courseId, { $pull: { students: studentId } },
                    { new: true })
                return res.status(200).json({
                    success: true,
                    message: "Student subscribed successfully",
                    subscribed: false,
                    totalStudents: numberOfStudents.students.length
                });
            }
            const numberOfStudents = await CourseModel.findByIdAndUpdate(courseId, { $addToSet: { students: studentId } }, { new: true })
            return res.status(200).json({
                success: true,
                message: "Student unsubscribed successfully",
                subscribed: true,
                totalStudents: numberOfStudents.students.length
            });
        }
        return res.status(404).json({ success: false, message: "Course not found" })
    }
    catch (err) {
        return res.status(500).json(err)
    }
})


export default router