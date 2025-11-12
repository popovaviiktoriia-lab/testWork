import styles from './SideBar.module.css'
import { useUser } from '../Context/UserContext'
import ModalWindow from '../Modal/ModalWindow.jsx'
import { useState, useEffect } from 'react'
import { useForm } from "react-hook-form";
import { Input, Button, ToggleButton } from '@mui/material';
import SearchBar from '../SearchBar/SearchBar.jsx';
import socket from '../socket.js'
import { useFetchAllCourses } from '../api/courseApi.js';

const SideBar = ({ setStudentCourse, setAllCourses }) => {

    const [count, setCount] = useState(0);
    const [isBlinking, setIsBlinking] = useState(false)
    const { data: course, isLoading: courseLoading, isError: courseError } = useFetchAllCourses()

    const { user } = useUser()

    function blinking() {
        setIsBlinking(true)
        setTimeout(() => setIsBlinking(false), 600)
    }

    useEffect(() => {
        const handler = (msg) => {
            if (msg.data.courseId) setCount((prev) => prev + 1);
            blinking();
        };
        socket.on("messageReceived", handler);
        return () => socket.off("messageReceived", handler);
    }, [count]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: user.name,
            surname: user.surname,
            email: user.email,
            password: user.password,
        },
    });
    const [selected, setSelected] = useState(false);
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const onSubmit = async (data) => {
        try {
            const res = await fetch(`http://localhost:5000/api/student/update/${user._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            const response = await res.json()
            if (!res.ok) {
                throw new Error(response.message || 'Data was not updated')
            }
            return setOpen(false);

        } catch (err) {
            console.error(err);
        }
    };

    const handleStudentCourse = async () => {
        try {
            const res = await fetch(`http://localhost:5000/api/course/getStudentCourse/${user._id}`,
                {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                }
            )
            const response = await res.json()
            if (!res.ok) {
                console.log(response.massage)
            }
            setStudentCourse(response.message)
        } catch (error) {
            console.log(error)
        }
    }

    const handleToggle = async () => {
        if (selected) {
            setSelected(false)
            setAllCourses(course)

        } else {
            setAllCourses(null)
            setSelected(true)
            await handleStudentCourse()
        }
    }

    return (
        <div className={styles.SideBar}>
            <img src="#" alt="picture_will_be_here_later" />
            <p>Hello, {user?.name || 'No name'} {user?.surname || 'No surname'}!</p>
            <p>{user?.email || 'No email'}</p>
            <button onClick={handleOpen}>Change Info</button>
            <ToggleButton
                value="check"
                selected={selected}
                onChange={handleToggle}
                sx={{
                    textTransform: "none",
                    fontSize: "1rem",
                    color: selected ? "white" : "black",
                    bgcolor: selected ? "primary.main" : "grey.200",
                    "&:hover": { bgcolor: selected ? "primary.dark" : "grey.300" },
                }}
            >
                {selected ? "My Courses" : "All Courses"}
            </ToggleButton>
            {/* {count !== null && (
                <Button onClick={() => handleStudentCourse()}
                    variant="contained"
                    color="primary"
                    sx={{
                        fontSize: "1rem",
                        animation: isBlinking ? "blink 0.8s ease" : "none",
                        "@keyframes blink": {
                            "0%": { opacity: 2 },
                            "50%": { opacity: 0.5 },
                            "100%": { opacity: 1 },
                        },
                    }}> "All Courses" </Button>
            )} */}
            <SearchBar />
            <ModalWindow open={open} handleClose={handleClose}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Input
                        {...register("name", { required: "Name is required" })}
                        placeholder="Name"
                        fullWidth />
                    {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
                    <Input
                        {...register("surname", { required: "Surname is required" })}
                        placeholder="Surname"
                        fullWidth />
                    <Input
                        {...register("email", { required: "Email is required" })}
                        placeholder="Email"
                        fullWidth />
                    <Input
                        {...register("password", { required: "Password is required" })}
                        placeholder="Password"
                        fullWidth
                    />
                    {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
                    <Button type="submit" variant="contained" fullWidth>Save Changes</Button>
                </form>
            </ModalWindow>
        </div>
    )
}
export default SideBar