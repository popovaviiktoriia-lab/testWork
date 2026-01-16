import mongoose from "mongoose";
import express from 'express';
import Course from "../schema/courseSchema.js";
import Answer from '../schema/answerSchema.js';

const router = express.Router();

const db = mongoose.connection.useDb("School");
const CourseModel = db.model("Courses", Course.schema, "courses")
const AnswerModel = db.model("Answers", Answer.schema, "answers")

router.get("/getAllCourses", async (req, res) => {
    try {
        const getAllCourses = await CourseModel.find()
        if (getAllCourses) {
            return res.status(201).json(getAllCourses)
        }
        res.status(404).json({
            message: "No course was found"
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})

router.get("/getAnswers", async (req, res) => {
    try {
        const getAnswers = await AnswerModel.find()
        if (getAnswers.length > 0) {
            return res.status(201).json(getAnswers)
        }
        return res.status(201).json(getAnswers)
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})

router.get("/getStudentCourse/:studentId", async (req, res) => {
    try {
        const studentId = req.params.studentId
        const studentCourse = await CourseModel.find({
            students: studentId
        })
        if (studentCourse) {
            return res.status(201).json(studentCourse)
        }
        return res.status(404).json({
            message: "No course was found"
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})

router.get("/getTeacherCourse/:teacherId", async (req, res) => {
    try {
        const teacherId = req.params.teacherId
        const teacherCourse = await CourseModel.find({
            teacher: teacherId
        })

        if (teacherCourse.length !== 0) {
            return res.status(200).json(teacherCourse)
        }
        return res.status(404).json({
            message: "No course was found"
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})

router.get("/getByCourseId/:courseId", async (req, res) => {

    try {
        const course = await CourseModel.findById(req.params.courseId)

        if (!course) {
            return res.status(404).json({
                message: "Something went wrong"
            })
        }
        return res.status(200).json(course)
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})

router.post("/saveTheCourse", async (req, res) => {
    try {
        const checkCourseName = await CourseModel.findOne({
            title: req.body.title
        })
        if (checkCourseName) {
            return res.status(400).json({
                message: "Course with that name already exists"
            })
        }
        if (typeof req.body.title !== "string" ||
            req.body.title.trim().length === 0) {
            return res.status(400).json({
                message: "You should not leave empty fields"
            })
        }
        const course = await CourseModel.create(req.body)
        if (!course) {
            return res.status(400).json({
                message: "Course wasn't saved"
            })
        }
        return res.status(201).json({
            message: "Course was created successufully"
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})

router.post("/studentAnswer", async (req, res) => {
    try {
        const {
            courseId,
            lessonId,
            studentId,
            answer,
            question
        } = req.body
        const studentAnswer = await AnswerModel.create({
            courseId,
            lessonId,
            studentId,
            answer,
            question
        })
        return res.status(201).json({
            message: "Great!"
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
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
                const numberOfStudents = await CourseModel.findByIdAndUpdate(courseId, {
                    $pull: {
                        students: studentId
                    }
                }, {
                    new: true
                })
                return res.status(200).json({
                    message: "Student unsubscribed successfully",
                    subscribed: false,
                    totalStudents: numberOfStudents.students.length
                });
            }
            const numberOfStudents = await CourseModel.findByIdAndUpdate(courseId, {
                $addToSet: {
                    students: studentId
                }
            }, {
                new: true
            })
            return res.status(200).json({
                message: "Student subscribed successfully",
                subscribed: true,
                totalStudents: numberOfStudents.students.length
            });
        }
        return res.status(404).json({
            message: "Course not found"
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})

router.patch("/changeCourse/:courseId", async (req, res) => {
    try {
        const courseToUpdate = await CourseModel.findByIdAndUpdate(
            req.params.courseId,
            req.body, {
                new: true,
                runValidators: true
            }
        )
        if (courseToUpdate) {
            return res.status(200).json({
                message: "Course is updated."
            })
        }
        return res.status(404).json({
            message: "Course was not updated. Try again."
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})

router.patch("/teacherApproveTheAnswer/:answerId", async (req, res) => {
    try {
        const answerUpdate = await AnswerModel.findByIdAndUpdate(
            req.params.answerId, {
                $set: {
                    approved: true
                }
            }, {
                new: true,
                runValidators: true
            })
        if (answerUpdate) {
            res.status(200).json({
                message: "Answer is approved."
            })
        } else {
            res.status(404).json({
                message: "Question was not found or outdated."
            })
        }
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})

router.delete("/deleteCourse/:courseId", async (req, res) => {
    try {
        const courseToDelete = await CourseModel.findById(req.params.courseId)
        if (courseToDelete) {
            await CourseModel.deleteOne({
                _id: req.params.courseId
            })
            return res.status(200).json({
                message: "Course is deleted."
            })
        }
        return res.status(404).json({
            message: "Course is not deleted. Something went wrong."
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})

router.delete("/teacherDeclineTheAnswer/:answerId", async (req, res) => {
    try {
        const answerToDelete = await AnswerModel.findById(req.params.answerId)
        if (answerToDelete) {
            await AnswerModel.deleteOne({
                _id: req.params.answerId
            })
            return res.status(200).json({
                message: "Answer is deleted."
            })
        }
        return res.status(404).json({
            message: "Something went wrong."
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})

export default router