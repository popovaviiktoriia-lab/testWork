import { useForm, useFieldArray } from "react-hook-form";
import { Input, Button } from "@mui/material";
import { useMemo, useEffect } from "react";
import styles from './CourseForm.module.css'
import { useFetchAllTeachers, useFetchCourseById } from "../../api/courseApi";
import toast from "react-hot-toast";

const CourseForm = ({ courseId, onSuccess }) => {

    const { data: teachers, isLoading: teachersIsLoading, isError: teacherError } = useFetchAllTeachers()
    const { data: course, isLoading: courseLoading, isError: courseError } = useFetchCourseById(courseId)

    const { register, control, handleSubmit, reset, formState: { errors }, } = useForm({
        defaultValues: { title: "", description: "", level: "", category: "", teacher: "", lessons: [], },
    });

    useEffect(() => {
        console.log("Errors in the form:", errors);
    }, [errors]);

    useEffect(() => {
        if (course) {
            reset({
                title: course.title || "",
                description: course.description || "",
                level: course.level || "",
                category: course.category || "",
                teacher: course.teacher || "",
                lessons: course.lessons || [],
            });
        }
    }, [course, reset]);

    const { fields, append, remove } = useFieldArray({ control, name: "lessons" });

    const filteredTeachers = useMemo(() => {
        return teachers?.filter(t => t?.role === "teacher") || []
    }, [teachers])


    const handleCourseSubmit = async (data) => {
        console.log("data", data)
        const url = course?._id
            ? `http://localhost:5000/api/course/changeCourse/${course?._id}`
            : "http://localhost:5000/api/course/saveTheCourse";

        const method = course?._id ? "PATCH" : "POST";
        try {
            const response = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const res = await response.json();

            if (!response.ok) {
                throw new Error(res.message);
            }
            toast.success(res.message)
            onSuccess?.();
            return;

        } catch (error) {
            toast.error(error.message)
            return;
        }
    }

    if (teachersIsLoading || courseLoading) return <div><p>Loading...</p></div>
    if (teacherError || courseError) return <><p>Error. Reload the page.</p></>

    return (
        <form onSubmit={handleSubmit(handleCourseSubmit)} className={styles.form}>

            {errors.description?.type === 'maxLength' && <strong>Max symbols length is 50</strong>}

            <Input className={styles.input} placeholder="Title" {...register("title", { required: true })}
                aria-invalid={errors.title ? "true" : "false"}
            />
            <Input className={styles.input} placeholder="description" {...register("description", { required: true, maxLength: 50 })}
                aria-invalid={errors.description ? "true" : "false"}
            />
            <select className={styles.select} id="level" {...register("level", { required: true })}>
                <option value="">Select level...</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
            </select>
            <select className={styles.select} id="category" {...register("category", { required: true })}>
                <option value="">Select category...</option>
                <option value="IT">IT</option>
                <option value="Marketing">Marketing</option>
                <option value="Business">Business</option>
            </select>
            <select className={styles.select} id="teacher" {...register("teacher", { required: true })}>
                <option value="">Select the teacher...</option>
                {filteredTeachers.map(t => <option key={t?._id} value={t?._id}>{t?.name} {t?.surname}</option>)}
            </select>
            {fields.map((field, index) => (
                <div className={styles.lessonBlock}
                    key={field.id}
                    style={{
                        marginBottom: "1rem",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        padding: "1rem",
                    }}
                >
                    <Input
                        className={styles.input}
                        placeholder="Lesson Title"
                        {...register(`lessons.${index}.title`, { required: true })}
                        fullWidth
                        sx={{ mb: 1 }}
                    />
                    <Input
                        className={styles.input}
                        placeholder="Lesson Content"
                        {...register(`lessons.${index}.content`, { required: true })}
                        fullWidth
                        sx={{ mb: 1 }}
                    />
                    <Button
                        type="button"
                        variant="outlined"
                        color="error"
                        onClick={() => remove(index)}
                    > Remove Lesson </Button>
                </div>
            ))}
            <Button
                type="button"
                variant="outlined"
                onClick={() => append({ title: "", content: "" })}
                sx={{ mr: 2 }}
            >Add Lesson
            </Button>
            <Button type="submit" variant="contained">Save Course</Button>
        </form>
    )
}
export default CourseForm