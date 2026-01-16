import { useUser } from "../Context/UserContext";

const useRefreshUser = () => {

    const {setUser} = useUser()

    const refreshUser = async () => {
        const response = await fetch("http://localhost:5000/api/student/refresh-user", {
                method: "GET",
                credentials:"include"
            }
        )
        const data = await response.json()
        if (data.success) {
            setUser(data.student)
        }
        return data.student;
    }
    return refreshUser;
}

export default useRefreshUser;