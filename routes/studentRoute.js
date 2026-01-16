import mongoose from "mongoose";
import express from 'express';
import Student from "../schema/studentSchema.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';
import { promisify } from 'util';
import { json } from "stream/consumers";

const JWT_SECRET = process.env.JWT_SECRET || 'your-default-secret-key';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'youyfddfghjr-default-secret-key';

//works with transactions
const verifyToken = promisify(jwt.verify);

const router = express.Router();

const db = mongoose.connection.useDb("School");
const StudentModel = db.model("Students", Student.schema, "students")

//ROUTES

//test register
// router.post("/register", async (req, res) => {
//   const studentPayload = req.body;

//   try {
//     const {  email, password } = studentPayload;

//     if ( !email || !password) {
//       return res.status(400).json({
//         message: "All fields are required"
//       });
//     }

//     const studentExist = await StudentModel.findOne({ email });

//     if (studentExist) {
//       return res.status(409).json({
//         message: "User already exists"
//       });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newStudent = await StudentModel.create({
//       email,
//       password: hashedPassword,
//       role: "student"
//     });

//     // ACCESS TOKEN
//     const accessToken = jwt.sign(
//       {
//         id: newStudent._id,
//         role: newStudent.role
//       },
//       JWT_SECRET,
//       { expiresIn: "15m" }
//     );

//     // REFRESH TOKEN
//     const refreshToken = jwt.sign(
//       {
//         id: newStudent._id,
//         role: newStudent.role
//       },
//       JWT_REFRESH_SECRET,
//       { expiresIn: "5d" }
//     );

//     res.cookie("refreshToken", refreshToken, {
//       httpOnly: true,
//       secure: false,
//       sameSite: "Lax",
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//       path: "/"
//     });

//     return res.status(201).json({
//       accessToken,
//       message: `Welcome, ${newStudent.name}!`,
//       studentExist: newStudent.toJSON()
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: error.message
//     });
//   }
// });

router.post("/login", async (req, res) => {

    const studentPlayload = req.body

    try {
        if (studentPlayload) {
            const studentExist = await StudentModel.findOne({
                email: studentPlayload.email
            })

            if (!studentExist) {
                return res.status(401).json({
                    message: "User doesn't exist"
                })
            }

            const passwordCheck = await bcrypt.compare(studentPlayload.password, studentExist.password);

            if (!passwordCheck) {
                return res.status(401).json({
                    message: "Invalid password"
                })
            } else {

                //ACCESS TOKEN
                const token = jwt.sign({
                        id: studentExist._id,
                        role: studentExist.role
                    },
                    JWT_SECRET, {
                        expiresIn: '15m'
                    }
                )
                //REFRESH TOKEN
                const refreshToken = jwt.sign({
                        id: studentExist._id,
                        role: studentExist.role
                    },
                    JWT_REFRESH_SECRET, {
                        expiresIn: '5d'
                    }
                )
                res.cookie("refreshToken", refreshToken, {
                    httpOnly: true,
                    secure: false,
                    sameSite: "Lax",
                    maxAge: 7 * 24 * 60 * 60 * 1000,
                    path: "/",
                });
                return res.status(200).json({
                    accessToken: token,
                    message: `Welcome back, ${studentExist.name}!`,
                    studentExist: studentExist.toJSON()
                })
            }
        }
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
});

router.post("/logout", async (req, res) => {
    try {
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
            path: "/"
        });
        return res.status(200).json({
            message: "Bye!",
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
});

router.get("/refresh-user", async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET);

        const student = await StudentModel.findById(decoded.id);
        res.json({
            success: true,
            student
        })
    } catch (error) {
        res.status(401).json({
            message: error.message
        })
    }
})

router.get("/refresh-token", async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    try {

        if (!refreshToken) {
            return res.status(401).json({
                message: 'REFRESH TOKEN IS MISSING'
            });
        }

        const decoded = await verifyToken(refreshToken, JWT_REFRESH_SECRET);

        const studentExist = await StudentModel.findOne({
            _id: decoded.id,
        })

        if (!studentExist) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        const newAccessToken = jwt.sign({
                id: studentExist._id,
                role: studentExist.role
            },
            JWT_SECRET, {
                expiresIn: '1d'
            }
        );

        return res.status(200).json({
            success:true,
            newAccessToken: newAccessToken,
        });

    } catch (error) {
        return res.status(401).json({
            message: error.message
        });
    }
});

router.get("/getAllTeachers", async (req, res) => {
    try {
        const teachers = await StudentModel.find()
        if (teachers.length !== 0) {
            return res.status(201).json(teachers)
        }
        return res.status(404).json({
            message: "No teacher was found."
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})

// const auth = (req, res, next) => {
//     const header = req.header.authorization
//     if (!header || !header.startsWith("Bearer ")) {
//         return res.status(401).json({
//             message: "No token"
//         });
//     }
//     const token = header.split(" ")[1];
//     console.log("TOKEN EXTRACTED:", token);

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         console.log("PAYLOAD DECODED:", decoded);

//         req.user = decoded;

//         next();
//     } catch (err) {
//         return res.status(403).json({
//             message: "Invalid token"
//         });
//     }
// }

router.put("/update/:id", async (req, res) => {
    try {
        const studentToUpdate = req.body;
        const saltRounds = 10;

        if (studentToUpdate.password) {
            const hash = bcrypt.hashSync(studentToUpdate.password, saltRounds);
            studentToUpdate.password = hash
        }

        const updatedStudent = await StudentModel.updateOne({
            _id: req.params.id
        }, {
            $set: studentToUpdate
        })
        if (updatedStudent.matchedCount === 1) {
            return res.status(201).json({
                message: "Your data is updated"
            })
        }
        return res.status(404).json({
            message: "Student not found"
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
})


export default router