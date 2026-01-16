import { Button } from "@mui/material"
import styles from './Header.module.css'
import { useAuth } from "../Context/AuthContext"
import toast from "react-hot-toast"

const Header = () => {

    const { auth, setAuth } = useAuth()

    const onLogout = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/student/logout",
                {
                    method: "POST",
                    credentials: "include"
                }
            )
            const responseJson = await res.json()

            if (!res.ok) {
                toast.error(responseJson.message)
                return
            }
            toast.success(responseJson.message)
            setAuth({})
            return;
        }
        catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <header className={styles.Header}>
            <Button onClick={onLogout} variant="outlined" color="error">Log Out</Button>
        </header>
    )
}
export default Header