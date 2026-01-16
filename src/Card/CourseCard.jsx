import { Card, CardContent, Typography, Chip, Stack, Divider, Box, Tooltip, Button } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import CategoryIcon from "@mui/icons-material/Category";
import TimelineIcon from "@mui/icons-material/Timeline";
import styles from './CourseCard.module.css'
import { useUser } from '../Context/UserContext.js'
import { useState } from "react";
import { useQueryClient } from '@tanstack/react-query'
import { useAbility } from "../Context/AbilityContext.js";
import ModalWindow from '../Modal/ModalWindow.jsx'
import CourseForm from "../CourseComponent/CourseForm/CourseForm.jsx"
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import toast from "react-hot-toast";

const CourseCard = ({ courseCard, onSelectedCourse, filteredCourses }) => {

    const { user } = useUser()
    const queryClient = useQueryClient()
    const ability = useAbility()
    const displayCourses = filteredCourses && filteredCourses.length > 0 ? filteredCourses : courseCard;

    const [open, setOpen] = useState(false);
    const [course, setCourse] = useState(null)

    const handleOpen = () => setOpen(true);
    const handleClose = () => setCourse(false);

    const handleSubscribe = async (courseId) => {
        try {
            const res = await fetch(`http://localhost:5000/api/course/newSubscriber/${courseId}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ studentId: user._id }),
                }
            )
            const responseJson = await res.json()
            if (!res.ok) {
                toast.error(responseJson.message)
                return;
            }
            toast.success(responseJson.message)
            queryClient.invalidateQueries(["studentCourses", user._id])
            return;
        }
        catch (error) {
            toast.error(error.message)
        }
    }
    const handleDelete = async (courseId) => {
        try {
            const response = await fetch(`http://localhost:5000/api/course/deleteCourse/${courseId}`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                })
            const responseJson = await response.json()

            if (!response.ok) {
                toast.error(responseJson.message)
                return;
            }
            toast.success(responseJson.message)
            queryClient.invalidateQueries(["studentCourses", user._id])
            return;
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <div className={styles.divCourse}>
            {displayCourses?.length > 0 ? (
                displayCourses.map(c => (
                    <Card key={c._id}
                        onClick={() => onSelectedCourse(c)}
                        sx={{
                            minWidth: 300,
                            borderRadius: 3,
                            boxShadow: 4,
                            overflow: "hidden",
                            transition: "0.3s",
                            "&:hover": { boxShadow: 8, transform: "translateY(-2px)" },
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                {c?.title}
                            </Typography>
                            {ability.can("change", "Course") && (
                                <button onClick={(e) => {
                                    e.stopPropagation();
                                    setCourse(c._id)
                                    handleOpen();
                                }}>
                                    Change The Course
                                </button>
                            )}
                            <ModalWindow open={Boolean(course)} handleClose={handleClose}>
                                <CourseForm courseId={course} onSuccess={handleClose} />
                            </ModalWindow>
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
                                <Chip label={c?.level} color={c.level === 'Beginner' ? "success" : c.level === "Intermediate" ? "info" : c.level === "Advanced" ? "warning" : "default"} size="small" />
                            </Stack>
                            <Divider sx={{ mb: 1 }} />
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
                        {ability.can("change", "SubscribtionStatus") && (
                            <div>
                                {c.students.includes(user._id) ?
                                    (<Button onClick={() => handleSubscribe(c._id)} variant="contained" color="warning" fullWidth>UnSubscribe</Button>) :
                                    (<Button onClick={() => handleSubscribe(c._id)} variant="contained" color="success" fullWidth>Subscribe</Button>)
                                }
                            </div>
                        )}
                        {ability.can("change", "Course") && (
                            <div>
                                <Button onClick={(e) => { e.stopPropagation(); handleDelete(c?._id) }} variant="contained" color="warning" fullWidth>Delete This Course</Button>
                            </div>
                        )}
                    </Card>
                ))
            ) : (<Box sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                mt: 3,
                gap: 2,
                textAlign: "center",
            }}>
                <Box sx={{ width: { xs: 140, sm: 180, md: 220 } }}>
                    <DotLottieReact
                        src="https://lottie.host/baf846b7-d9dd-4720-a30d-11ddfa140d9c/eoH4J2j1Z5.lottie"
                        loop
                        autoplay
                    />
                </Box>
                <p>Open a course to check your progress</p></Box>)
            }
        </div>
    );
};

export default CourseCard;
