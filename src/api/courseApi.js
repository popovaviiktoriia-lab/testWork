import {
    useQuery
} from "@tanstack/react-query";


// fetch all courses from DB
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

const fetchTeachers = async () => {
    const response = await fetch("http://localhost:5000/api/student/getAllTeachers");
    if (!response.ok) {
        return;
    }
    return response.json();
};

export const useFetchAllTeachers = () => {
    return useQuery({
        queryKey: ["allTeachers"],
        queryFn: fetchTeachers,
    })
}

export const useFetchCourseById = (courseId) => {
    return useQuery({
        queryKey: ["courseId", courseId],
        queryFn: ()=> fetch(`http://localhost:5000/api/course/getByCourseId/${courseId}`).then(response=>response.json()),
        enabled: !!courseId
    })
}

//fetch the one student subscribed
// const studentCourses = async (userId) => {
//     try {
//         const res = await fetch(`http://localhost:5000/api/course/getStudentCourse/${userId}`, {
//             method: "GET",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//         })
//         if (!res.ok) {
//             throw new Error(response.message)
//         }
//         const response = await res.json()
//         return response;
//     } catch (error) {
//         throw new Error(error)
//     }
// }

export const useFetchStudentCourse = (userId) => {
    return useQuery({
        queryKey: ["studentCourses", userId],
        queryFn: () => fetch(`http://localhost:5000/api/course/getStudentCourse/${userId}`).then(response => response.json()),
        enabled: !!userId
    })
}

export const fetchAnswers = async () => {
    const res = await fetch("http://localhost:5000/api/course/getAnswers");
    const response = await res.json();
    if (!res.ok) throw new Error(response.message);
    return response;
};

export const useFetchAnswers = () => {
    return useQuery({
        queryKey: ["studentAnswers"],
        queryFn: fetchAnswers,
    });
};

export const useFetchTeacherCourse = (teacherId) => {
    return useQuery({
        queryKey: ["teacherCourses", teacherId],
        queryFn: () => fetch(`http://localhost:5000/api/course/getTeacherCourse/${teacherId}`).then(response => response.json()),
    })
}