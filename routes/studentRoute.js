import mongoose from "mongoose";
import express from 'express';
import Student from "../schema/studentSchema.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';
import { promisify } from 'util';

const JWT_SECRET = process.env.JWT_SECRET || 'your-default-secret-key';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'youyfddfghjr-default-secret-key';

//works with transactions
const verifyToken = promisify(jwt.verify);

const router = express.Router();

const db = mongoose.connection.useDb("School");
const StudentModel = db.model("Students", Student.schema, "students")


// ROUTES
router.post("/login", async (req, res) => {

    const studentPlayload = req.body

    try {
        if (studentPlayload) {
            const studentExist = await StudentModel.findOne({ email: studentPlayload.email })

            if (!studentExist) {
                return res.status(401).json({ success: false, message: "User doesn't exist" })
            }

            const passwordCheck = await bcrypt.compare(studentPlayload.password, studentExist.password);

            if (!passwordCheck) {
                return res.status(401).json({ success: false, message: "Invalid password" })
            } else {

                //ACCESS TOKEN
                const token = jwt.sign(
                    { id: studentExist._id, },
                    JWT_SECRET, { expiresIn: '15m' }
                )
                //REFRESH TOKEN
                const refreshToken = jwt.sign({
                    id: studentExist._id,
                },
                    JWT_REFRESH_SECRET, { expiresIn: '5d' }
                )

                res.cookie("refreshToken", refreshToken, {
                    httpOnly: true,
                    secure: false,
                    sameSite: "Lax",
                    maxAge: 7 * 24 * 60 * 60 * 1000,
                    path: "/",
                });
                return res.status(201).json({ success: true, message: "Successuful login", studentExist: studentExist.toJSON() })
            }
        }
    } catch (error) {
        return res.status(500).json({ error })
    }
});

router.post("/refresh-token", async (req, res) => {

    const refreshToken = req.cookies.refreshToken;

    try {

        if (!refreshToken) {
            return res.status(401).json({ success: false, error: 'Refresh token is missing' });
        }

        const decoded = await verifyToken(refreshToken, JWT_REFRESH_SECRET);

        const studentExist = await StudentModel.findOne({ _id: decoded.id })

        if (!studentExist) {
            return res.status(404).json({ success: false, error: 'Student not found' });
        }

        const newAccessToken = jwt.sign(
            { id: studentExist._id, },
            JWT_SECRET,
            { expiresIn: '1d' }
        );

        return res.status(201).json({
            success: true,
            token: newAccessToken,
        });

    } catch (error) {
        return res.status(403).json({ success: false, error: error.message });
    }
});

router.put("/update/:id", async (req, res) => {

    const studentToUpdate = req.body;
    const saltRounds = 10;

    if (studentToUpdate.password) {
        const hash = bcrypt.hashSync(studentToUpdate.password, saltRounds);
        studentToUpdate.password = hash
    }

    const updatedStudent = await StudentModel.updateOne({ _id: req.params.id }, { $set: studentToUpdate })
    if (updatedStudent.matchedCount === 1) {
        return res.status(201).json({ success: true, message: "Your data is updated" })
    }
    return res.status(404).json({ success: false, message: "Student not found" })
})

export default router