import {
    Box,
    Card,
    CardContent,
    Typography,
    Button,
    CircularProgress,
    Grid,
} from "@mui/material";
import { Chip } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import { useFetchAnswers } from "../api/courseApi.js";
import toast from "react-hot-toast";

const StudentAnswer = () => {

    const { data: answers = [], isLoading, isError } = useFetchAnswers();

    const handleApprove = async (answerId) => {
        try {
            const res = await fetch(`http://localhost:5000/api/course/teacherApproveTheAnswer/${answerId}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                }
            )
            const response = await res.json()
            if (!res.ok) {
                toast.error(response.message)
                return
            }
            toast.success(response.message)
            return
        }
        catch (error) {
            toast.error(error.message)
        }
    }

    const handleDecline = async (answerId) => {
        try {
            const res = await fetch(`http://localhost:5000/api/course/teacherDeclineTheAnswer/${answerId}`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                })
            const response = await res.json()
            if (!res.ok) {
                toast.error(response.message)
                return;
            }
            toast.success(response.message)
            return;
        } catch (error) {
            toast.error(error.message)
        }
    }

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" mt={6}>
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return (
            <Typography color="error" align="center" mt={4}>
                Failed to load student answers
            </Typography>
        );
    }

    return (
        <Box sx={{ alignItems: "flex-start" }}>
            <Box sx={{
                display: "flex",
                alignItems: "start",
                gap: 2,
            }}>
                <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    mb={3}
                >
                    <Typography variant="h5" fontWeight={600}>
                        Student Answers
                    </Typography>
                </Box>
            </Box>

            {answers.length === 0 ? (
                <Typography color="text.secondary">
                    No answers yet.
                </Typography>
            ) : (
                <Grid container spacing={3} sx={{
                    minWidth: 200,
                    maxWidth: 400,
                }}>
                    {answers.map((a) => {
                        const isApproved = a.approved;
                        return (
                            <Grid item xs={12} md={6} key={a._id}>
                                <Card
                                    sx={{
                                        borderRadius: 3,
                                        boxShadow: 2,
                                        opacity: isApproved ? 0.6 : 1,
                                        pointerEvents: isApproved ? "none" : "auto",
                                        height: "100%",
                                        border: isApproved
                                            ? "2px solid #4caf50"
                                            :
                                            "2px solid #f39135eb"
                                    }}
                                >
                                    {isApproved ?
                                        <Chip
                                            label="Approved"
                                            size="small"
                                            icon={<CheckCircleIcon />}
                                            sx={{
                                                backgroundColor: "rgba(76, 175, 80, 0.12)",
                                                color: "#2e7d32",
                                                fontWeight: 600,
                                            }}
                                        /> : <Chip label="Waiting..."
                                            size="small"
                                            icon={<HourglassEmptyIcon />}
                                            sx={{
                                                backgroundColor: "rgba(76, 175, 80, 0.12)",
                                                color: "#e07913ff",
                                                fontWeight: 600,
                                            }} />
                                    }
                                    <CardContent>
                                        <Box
                                            display="flex"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            mb={1}
                                        >
                                        </Box>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>{a?.question || "No question was founded"}</strong>
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {a?.answer}
                                        </Typography>
                                        {!isApproved &&
                                            <>
                                                <Box display="flex" gap={1} mt={2}>
                                                    <Button
                                                        variant="contained"
                                                        color="success"
                                                        startIcon={<CheckIcon />}
                                                        onClick={() => handleApprove(a._id)}
                                                    >
                                                        Approve
                                                    </Button>

                                                    <Button
                                                        variant="outlined"
                                                        color="error"
                                                        startIcon={<CloseIcon />}
                                                        onClick={() => handleDecline(a._id)}
                                                    >
                                                        Decline
                                                    </Button>
                                                </Box>
                                            </>}
                                    </CardContent>
                                </Card>
                            </Grid>
                        )
                    })}
                </Grid>
            )}
        </Box>
    );
};

export default StudentAnswer;
