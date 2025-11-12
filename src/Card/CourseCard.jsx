import {
    Card,
    CardContent,
    Typography,
    Chip,
    Stack,
    Divider,
    Box,
    Tooltip, Button
} from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import CategoryIcon from "@mui/icons-material/Category";
import TimelineIcon from "@mui/icons-material/Timeline";
import { useFetchAllCourses } from '../api/courseApi.js'
import styles from './CourseCard.module.css'
import { useUser } from '../Context/UserContext.js'
import { useState } from "react";
import socket from "../socket.js";

const CourseCard = ({ studentCourse, allCourses }) => {

    console.log("allc", allCourses)
        console.log("studentCourse", studentCourse)

    

    const { user } = useUser()
    // const { data: course, isLoading: courseLoading, isError: courseError } = useFetchAllCourses()
    const [error, setError] = useState(null)
    const [buttonSubscribe, setButtonSubscribe] = useState([])

    //if (courseLoading) return <p>Loading...</p>
    // if (courseError) return <p>Error, try to reload the page</p>


    const handleSubscribe = async (courseId) => {
        try {
            const res = await fetch(`http://localhost:5000/api/course/newSubscriber/${courseId}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ studentId: user._id }),
                }
            )
            const response = await res.json()
            if (!res.ok) {
                setError(response.message)
                return;
            }
            setButtonSubscribe((prev) => {
                if (prev.includes(courseId)) {
                    return prev.filter((id) => id !== courseId);
                } else {
                    return [...prev, courseId];
                }
            });
            setError(response.message)
            socket.emit("subscriber", {
                courseId: courseId,
            })
            return;
        }
        catch (error) {
            console.log(error)
        }
    }


    return (
        <div className={styles.divCourse}>
            {studentCourse?.length > 0 ? (studentCourse.map(s => (
                <Card key={s._id}
                    sx={{
                        minWidth: 300,
                        borderRadius: 3,
                        boxShadow: 4,
                        overflow: "hidden",
                        transition: "0.3s",
                        "&:hover": { boxShadow: 8, transform: "translateY(-2px)" },
                    }}
                >
                    {/* Обложка (если добавишь поле image в схему) */}
                    {/* 
        <CardMedia
        component="img"
        height="180"
        image={course.image || "/default-course.jpg"}
        alt={course.title}
      /> 
      */}
                    <CardContent>
                        <Typography variant="h6" gutterBottom>
                            {s?.title}
                        </Typography>
                        {s?.description && (
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                {s?.description}
                            </Typography>
                        )}
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                            <CategoryIcon color="primary" fontSize="small" />
                            <Chip
                                label={s?.category || "Uncategorized"}
                                color="primary"
                                size="small"
                            />
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                            <TimelineIcon color="secondary" fontSize="small" />
                            <Chip label={s?.level} color="secondary" size="small" />
                        </Stack>
                        <Divider sx={{ mb: 1 }} />
                        {/* Уроки */}
                        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                            Lessons:
                        </Typography>
                        {s?.lessons && s?.lessons.length > 0 ? (
                            <Stack spacing={0.5}>
                                {s?.lessons.slice(0, 3).map((lesson, idx) => (
                                    <Typography
                                        key={idx}
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ pl: 1 }}
                                    >
                                        • {lesson?.title}
                                    </Typography>
                                ))}
                                {s.lessons.length > 3 && (
                                    <Typography variant="body2" color="text.secondary">
                                        +{s.lessons.length - 3} more...
                                    </Typography>
                                )}
                            </Stack>
                        ) : (
                            <Typography variant="body2" color="text.secondary">
                                No lessons yet.
                            </Typography>
                        )}
                        <Divider sx={{ my: 1 }} />
                        <Box display="flex" alignItems="center" gap={1}>
                            <SchoolIcon color="action" />
                            <Tooltip title="Number of enrolled students">
                                <Typography variant="body2" color="text.secondary">
                                    {s?.students.length || 0} students
                                </Typography>
                            </Tooltip>
                        </Box>
                    </CardContent>
                    <Button onClick={() => handleSubscribe(s._id)} variant="contained" color="error" fullWidth>UnSubscribe</Button>
                </Card>
            ))) : (
                allCourses?.length > 0 ? (
                    allCourses.map(c => (
                        <Card key={c._id}
                            sx={{
                                minWidth: 300,
                                borderRadius: 3,
                                boxShadow: 4,
                                overflow: "hidden",
                                transition: "0.3s",
                                "&:hover": { boxShadow: 8, transform: "translateY(-2px)" },
                            }}
                        >
                            {/* Обложка (если добавишь поле image в схему) */}
                            {/* 
        <CardMedia
        component="img"
        height="180"
        image={course.image || "/default-course.jpg"}
        alt={course.title}
      /> 
      */}
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    {c?.title}
                                </Typography>
                                {c?.description && (
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                        {c?.description}
                                    </Typography>
                                )}
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                                    <CategoryIcon color="primary" fontSize="small" />
                                    <Chip
                                        label={c?.category || "Uncategorized"}
                                        color="primary"
                                        size="small"
                                    />
                                </Stack>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                    <TimelineIcon color="secondary" fontSize="small" />
                                    <Chip label={c?.level} color="secondary" size="small" />
                                </Stack>
                                <Divider sx={{ mb: 1 }} />
                                {/* Уроки */}
                                <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                                    Lessons:
                                </Typography>
                                {c?.lessons && c?.lessons.length > 0 ? (
                                    <Stack spacing={0.5}>
                                        {c?.lessons.slice(0, 3).map((lesson, idx) => (
                                            <Typography
                                                key={idx}
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ pl: 1 }}
                                            >
                                                • {lesson?.title}
                                            </Typography>
                                        ))}
                                        {c.lessons.length > 3 && (
                                            <Typography variant="body2" color="text.secondary">
                                                +{c.lessons.length - 3} more...
                                            </Typography>
                                        )}
                                    </Stack>
                                ) : (
                                    <Typography variant="body2" color="text.secondary">
                                        No lessons yet.
                                    </Typography>
                                )}
                                <Divider sx={{ my: 1 }} />
                                <Box display="flex" alignItems="center" gap={1}>
                                    <SchoolIcon color="action" />
                                    <Tooltip title="Number of enrolled students">
                                        <Typography variant="body2" color="text.secondary">
                                            {c?.students.length || 0} students
                                        </Typography>
                                    </Tooltip>
                                </Box>
                            </CardContent>
                            {buttonSubscribe.includes(c._id) ?
                                (<Button onClick={() => handleSubscribe(c._id)} variant="contained" color="success" fullWidth>Subscribe</Button>) :
                                (<Button onClick={() => handleSubscribe(c._id)} variant="contained" color="error" fullWidth>UnSubscribe</Button>)
                            }
                        </Card>
                    ))
                ) : (<p>No courses</p>)
            )}

        </div>
    );
};

export default CourseCard;
