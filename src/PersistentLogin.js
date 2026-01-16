import {
  useEffect,
  useState
} from "react";
import { Navigate } from "react-router-dom";
import {
  useAuth
} from "../src/Context/AuthContext.js";
import useRefreshToken from "../src/hooks/useRefreshToken.js";
import {
  Outlet
} from "react-router-dom";
import {
  useUser
} from "./Context/UserContext.js";
import useRefreshUser from "../src/hooks/useRefreshUser.js";

const PersistentLogin = () => {

  const [isLoading, setIsLoading] = useState(true);
  const refresh = useRefreshToken();
  const refreshUser = useRefreshUser()
  const {
    auth
  } = useAuth();
  const {
    user
  } = useUser()

  useEffect(() => {
    const verifyRefreshToken = async () => {
      try {
        if (!auth?.accessToken) {
          await refresh()
        }
        if (!user?.student) {
          await refreshUser()
        }
      } catch (error) {
        console.error("Refresh failed:", error);
      } finally {
        setIsLoading(false)
      }
    };
    verifyRefreshToken()
  }, [])

if (isLoading) return <p>Loading</p>


return <Outlet />;
}
export default PersistentLogin;