import { useForm, useFieldArray } from "react-hook-form";
import { Input, Button } from "@mui/material";
import { useState } from "react";

const CourseForm = () => {
    const [error, setError] = useState(null)
    const { register, control, handleSubmit, formState: { errors } } = useForm();
    const { fields, append, remove } = useFieldArray({
        control,
        name: "lessons",
    });

    const onSubmit = async (data) => {
        try {
            const res = await fetch("http://localhost:5000/api/course/saveTheCourse", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })
            const response = await res.json()
            if (!res.ok) {
                setError(response.message)
            }
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {error && <p>{error}</p>}
            <Input placeholder="Title" {...register("title", { required: true })}
                aria-invalid={errors.title ? "true" : "false"}
            />
            <Input placeholder="description" {...register("description", { required: true, maxLength: 20 })}
                aria-invalid={errors.description ? "true" : "false"}
            />
            <select id="level" {...register("level", { required: true })}>
                <option value="">Select level...</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
            </select>
            <select id="category" {...register("category", { required: true })}>
                <option value="">Select category...</option>
                <option value="IT">IT</option>
                <option value="Marketing">Marketing</option>
                <option value="Business">Business</option>
            </select>
            {fields.map((field, index) => (
                <div
                    key={field.id}
                    style={{
                        marginBottom: "1rem",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        padding: "1rem",
                    }}
                >
                    <Input
                        placeholder="Lesson Title"
                        {...register(`lessons.${index}.title`, { required: true })}
                        fullWidth
                        sx={{ mb: 1 }}
                    />
                    <Input
                        placeholder="Lesson Content"
                        {...register(`lessons.${index}.content`, { required: true })}
                        fullWidth
                        sx={{ mb: 1 }}
                    />
                    <Button
                        variant="outlined"
                        color="error"
                        onClick={() => remove(index)}
                    >
                        Remove Lesson
                    </Button>
                </div>
            ))}

            <Button
                variant="contained"
                onClick={() => append({ title: "", content: "" })}
                sx={{ mr: 2 }}
            >
                Add Lesson
            </Button>
            <Button type="submit">Save Course</Button>
        </form>
    )
}
export default CourseForm