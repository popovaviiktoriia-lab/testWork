import { Box, Typography, Chip, Card, Divider, Stack, Paper, Button, } from "@mui/material";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import SchoolIcon from "@mui/icons-material/School";
import CategoryIcon from "@mui/icons-material/Category";
import TimelineIcon from "@mui/icons-material/Timeline";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useState, useEffect } from "react";
import { useUser } from "../../Context/UserContext.js";
import toast from "react-hot-toast";
import { fetchAnswers } from "../../api/courseApi.js";

export default function CourseFullInformation({ course, onBack }) {

    const [openTextareaIndex, setOpenTextareaIndex] = useState(null);
    const [typedAnswer, setTypedAnswer] = useState("");
    const [answeredQuestions, setAnsweredQuestions] = useState([]);

    const { user } = useUser();

    useEffect(() => {
        fetchAnswers().then(setAnsweredQuestions);
    }, []);

    const isLessonAnswered = (lessonId, answeredQuestions, userId) => {
        return answeredQuestions?.some(
            (record) =>
                record.lessonId === lessonId && record.studentId === userId
        );
    };

    const handleAnswer = async (courseId, lessonId, studentId, answer, question) => {
        try {
            const res = await fetch(
                "http://localhost:5000/api/course/studentAnswer",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ courseId, lessonId, studentId, answer, question }),
                }
            );
            const responseJson = await res.json();
            if (!res.ok) {
                toast.error(responseJson.message);
                return;
            }
            toast.success(responseJson.message);
            setAnsweredQuestions((prev) => [
                ...prev,
                { lessonId, studentId, answer, question },
            ]);
            setOpenTextareaIndex(null);
            setTypedAnswer("");
            return;
        } catch (err) {
            toast.error(err.message);
        }
    };

    if (!course) return null;

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                mt: 4,
                mb: 8,
            }}
        >
            <Paper
                elevation={6}
                sx={{
                    p: 4,
                    borderRadius: 4,
                    width: "100%",
                    maxWidth: 900,
                    backgroundColor: "#fafafa",
                }}
            >
                <Button
                    variant="text"
                    startIcon={<ArrowBackIcon />}
                    onClick={onBack}
                    sx={{ mb: 2 }}
                >
                    Back to Courses
                </Button>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                    {course.title}
                </Typography>

                {course.description && (
                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ mb: 3, lineHeight: 1.6 }}
                    >
                        {course.description}
                    </Typography>
                )}
                <Divider sx={{ mb: 3 }} />
                <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
                    <Chip
                        icon={<CategoryIcon />}
                        label={course.category || "Uncategorized"}
                        color="primary"
                    />
                    <Chip
                        icon={<TimelineIcon />}
                        label={course.level}
                        color="secondary"
                    />
                </Stack>
                <Typography variant="h5" gutterBottom>
                    Lessons
                </Typography>

                {course.lessons?.map((lesson, idx) => {
                    const answered = isLessonAnswered(
                        lesson._id,
                        answeredQuestions,
                        user._id, lesson.question,
                    );
                    const subscribtionExists = course?.students.includes(user._id)
                    return (
                        <Card
                            key={lesson._id}
                            sx={{ p: 2, mb: 2, borderRadius: 2 }}
                        >
                            <Typography variant="h6" sx={{ mb: 1 }}>
                                {lesson?.title}
                            </Typography>
                            <Typography variant="h6" sx={{ mb: 1 }}>
                                {lesson?.content}
                            </Typography>
                            {!subscribtionExists && (
                                <Typography color="error.main">
                                    You don't have subscription
                                </Typography>
                            )}

                            {subscribtionExists && !answered && (
                                <Button
                                    onClick={() =>
                                        setOpenTextareaIndex(
                                            openTextareaIndex === idx ? null : idx
                                        )
                                    }
                                >
                                    Answer
                                </Button>
                            )}
                            {subscribtionExists && answered && (
                                <Typography color="success.main">
                                    You already answered this question
                                </Typography>
                            )}

                            {openTextareaIndex === idx && !answered && (
                                <Box sx={{ mt: 2 }}>
                                    <TextareaAutosize
                                        minRows={3}
                                        placeholder="Write your answer..."
                                        style={{
                                            width: "100%",
                                            padding: "10px",
                                            borderRadius: "8px",
                                            border: "1px solid #ccc",
                                            fontSize: "16px",
                                        }}
                                        value={typedAnswer}
                                        onChange={(e) => {
                                            e.preventDefault()
                                            setTypedAnswer(e.target.value)
                                        }
                                        }
                                    />
                                    <Button
                                        variant="contained"
                                        sx={{ mt: 2 }}
                                        onClick={() => {
                                            handleAnswer(
                                                course._id,
                                                lesson._id,
                                                user._id,
                                                typedAnswer, lesson.content
                                            )
                                        }
                                        }
                                    >
                                        Send
                                    </Button>
                                </Box>
                            )}
                        </Card>
                    );
                })}
                <Divider sx={{ my: 3 }} />
                <Stack direction="row" spacing={1} alignItems="center">
                    <SchoolIcon color="action" />
                    <Typography variant="body2" color="text.secondary">
                        {course.students?.length || 0} enrolled student(s)
                    </Typography>
                </Stack>
            </Paper>
        </Box>
    );
}
