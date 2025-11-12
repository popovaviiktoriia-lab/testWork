import { useQuery } from "@tanstack/react-query";

const fetchCourse = async () => {
    const response = await fetch("http://localhost:5000/api/course/getAllCourses");
    if (!response.ok) {
        return;
    }
    return response.json();
};
export const useFetchAllCourses = () => {
    return useQuery({
        queryKey: ["allCourses"],
        queryFn: fetchCourse,
    })
}