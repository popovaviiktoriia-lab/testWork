import { useAuth } from "../Context/AuthContext";
import { useUser } from "../Context/UserContext";

const useRefreshToken = () => {

    const {setUser} = useUser()
    const {setAuth} = useAuth()

    const refresh = async () => {
        const response = await fetch(
            'http://localhost:5000/api/student/refresh-token', {
                method: "GET",
                credentials: "include"
            }
        )
        const data = await response.json()
        if (data.success) {
            setAuth(prev => ({
                ...prev,
                accessToken: data.newAccessToken,
                role: data.role
            }))
            setUser(data.studentExist)
        }
        return data.newAccessToken;
    }

    return refresh;
}

export default useRefreshToken;