import Header from "./Header/Header.jsx"
import SideBar from "./SideBar/SideBar.jsx"
//import CourseForm from "./CourseForm/CourseForm.jsx"
import CourseCard from "./Card/CourseCard.jsx"
import { useState } from "react"


const Dashboard = () => {
    const [studentCourse, setStudentCourse] = useState([])
    const [allCourses, setAllCourses] = useState([])

    return (
        <div>
            <Header />
            <div style={{ display: "flex" }}>
                <SideBar setStudentCourse={setStudentCourse} setAllCourses={setAllCourses} />
                <div style={{ flex: 1, padding: "20px" }}>
                    <CourseCard studentCourse={studentCourse} allCourses={allCourses} />
                    {/* <CourseForm/> */}
                </div>
            </div>
        </div>
    )
}
export default Dashboard