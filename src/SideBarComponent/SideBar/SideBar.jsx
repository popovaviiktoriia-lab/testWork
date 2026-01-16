import styles from './SideBar.module.css'
import { useUser } from '../../Context/UserContext.js'
import ModalWindow from '../../Modal/ModalWindow.jsx'
import { useState } from 'react'
import { useForm } from "react-hook-form";
import { Input, Button, ToggleButton } from '@mui/material';
import SearchBar from '../SearchBar/SearchBar.jsx'
import { useFetchAllCourses, useFetchStudentCourse, useFetchTeacherCourse } from '../../api/courseApi.js';
import { useAbility } from '../../Context/AbilityContext.js';
import CourseForm from '../../CourseComponent/CourseForm/CourseForm.jsx'
import toast from 'react-hot-toast';

const SideBar = ({ setCourseCard, setFilteredCourses, setStudentAnswers }) => {

    const { user } = useUser()
    const ability = useAbility()

    const { data: course, isLoading: courseLoading, isError: courseError } = useFetchAllCourses()
    const { data: studentCourse, isLoading: studentCourseLoading, isError: studentCourseError } = useFetchStudentCourse(user?._id)
    const { data: teacherCourse, isLoading: teacherCourseLoading, isError: teacherCourseError } = useFetchTeacherCourse(user?._id)

    const { register, handleSubmit, formState: { errors } } = useForm({})

    const [selected, setSelected] = useState(false);
    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const onSubmit = async (data) => {
        try {
            const res = await fetch(`http://localhost:5000/api/student/update/${user?._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            const response = await res.json()
            if (!res.ok) {
                toast.error(response.message)
                return;
            }
            toast.success(response.message)
            return setOpen(false);
        } catch (err) {
            toast.error(err.message)
        }
    };

    const handleToggle = async () => {
        if (selected) {
            setSelected(false)
            setCourseCard(course)
            setStudentAnswers(false);
        } else {
            if (ability.can("read", "MyLessons")) {
                setSelected(true)
                setCourseCard(teacherCourse)
            } else {
                setSelected(true)
                setCourseCard(studentCourse)
            }
        }
    }

    if (studentCourseLoading || courseLoading || teacherCourseLoading) return <p>Loading...</p>
    if (studentCourseError || courseError || teacherCourseError) return <p>Error. Please reload the page.</p>

    return (
        <div className={styles.SideBar}>
            {ability.can("read", "PersonalInformation") && (
                <div className={styles.SideBar}>
                    <img src="#" alt="picture_will_be_here_later" />
                    <p>Hello, <strong>{user?.name || 'No name'} {user?.surname || 'No surname'}</strong>!</p>
                    <p>You logged in as a: <strong>{user?.role || 'No role'}</strong></p>
                    <SearchBar setFilteredCourses={setFilteredCourses} />
                    <button className={`${styles.toggleButton} ${selected ? styles.selected : ""}`} onClick={handleOpen}>Change information</button>
                    <ToggleButton
                        value="check"
                        selected={selected}
                        onChange={handleToggle}
                        className={`${styles.toggleButton} ${selected ? styles.selected : ""}`}
                    >
                        {selected ? "All courses" : "My courses"}
                    </ToggleButton>
                    <ModalWindow open={open} handleClose={handleClose}>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            {/* <input
                                type="file"
                                accept="image/*"
                                {...register("image")}
                            /> */}
                            <Input
                                {...register("name", { required: "Name is required" })}
                                placeholder="Name"
                                fullWidth />
                            {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
                            <Input
                                {...register("surname", { required: "Surname is required" })}
                                placeholder="Surname"
                                fullWidth />
                            <Input type='email'
                                {...register("email", { required: "Email is required" })}
                                placeholder="Email"
                                fullWidth />
                            <Input type='password'
                                {...register("password", { required: "Password is required" })}
                                placeholder="Password"
                                fullWidth
                            />
                            {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
                            <Button type="submit" variant="contained" fullWidth>Save Changes</Button>
                        </form>
                    </ModalWindow>
                </div>
            )}
            {ability.can("create", "NewCourse") && (
                <div>
                    <Button onClick={handleOpen} fullWidth>Create New Course</Button>
                    <Button fullWidth onClick={() => setStudentAnswers(true)} >Check Student's Answers</Button>
                    <Button onClick={handleToggle} fullWidth>Courses</Button>
                    <ModalWindow open={open} handleClose={handleClose}>
                        <CourseForm onSuccess={handleClose} />
                    </ModalWindow>
                </div>
            )}
        </div>
    )
}
export default SideBar