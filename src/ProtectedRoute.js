import { Outlet } from "react-router-dom";
import { useAuth } from "../src/Context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute=()=>{

    const {auth} = useAuth()

    if (!auth?.accessToken){
        return <Navigate to="/" replace/>
    } 

    return <Outlet />;
}
export default ProtectedRoute