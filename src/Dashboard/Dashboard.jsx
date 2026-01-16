import Header from "../Header/Header.jsx"
import SideBar from "../SideBarComponent/SideBar/SideBar.jsx"
import CourseCard from "../Card/CourseCard.jsx"
import { useState } from "react"
import CourseFullInformation from '../CourseComponent/CourseFullInformation/CourseFullInformation.jsx'
import { useAbility } from '../Context/AbilityContext.js'
import StudentAnswer from "../StudentAnswer/StudentAnswer.jsx"

const Dashboard = () => {

    const ability = useAbility()
    const [courseCard, setCourseCard] = useState([])
    const [studentAnswers, setStudentAnswers] = useState(null)
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [filteredCourses, setFilteredCourses] = useState([])
    const canReadTheCourseFull = ability.can("read", "CheckLessons")
    return (
        <div>
            <Header />
            <div style={{ display: "flex" }}>
                <SideBar setCourseCard={setCourseCard} setFilteredCourses={setFilteredCourses} setStudentAnswers={setStudentAnswers} />
                <div style={{ flex: 1, padding: "20px" }}>
                    {studentAnswers && ability.can("read", "Results") ? (
                        <StudentAnswer />

                    ) : selectedCourse && canReadTheCourseFull ? (
                        <CourseFullInformation
                            course={selectedCourse}
                            onBack={() => setSelectedCourse(null)}
                        />

                    ) : (
                        <CourseCard
                            filteredCourses={filteredCourses}
                            courseCard={courseCard}
                            onSelectedCourse={setSelectedCourse}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}
export default Dashboard