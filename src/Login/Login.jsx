import { useForm } from "react-hook-form";
import styles from './Login.module.css'
import { Input, Button } from '@mui/material'
import { useNavigate } from "react-router-dom";
import { useUser } from '../Context/UserContext';
import { useAuth } from "../Context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {

  const navigate = useNavigate()
  const { setUser } = useUser()
  const { setAuth } = useAuth()
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:5000/api/student/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const responseJson = await response.json()
      if (!response.ok) {
        toast.error(responseJson.message)
        return;
      }
      toast.success(responseJson.message)
      setUser(responseJson.studentExist)
      setAuth({ accessToken: responseJson.accessToken, role: responseJson.studentExist.role })
      navigate('/dashboard')
      return;
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div className={styles.login}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        {errors.email?.type === 'required' && <strong>Enter your email</strong>}
        {errors.password?.type === 'required' && <strong>Enter your password</strong>}
        <Input placeholder="Email" {...register("email", { required: true })}
          aria-invalid={errors.email ? "true" : "false"}
        />
        <Input placeholder="password" type="password" {...register("password", { required: true })}
          aria-invalid={errors.password ? "true" : "false"}
        />
        <Button type="submit">Log In</Button>
      </form>
    </div>
  );
}

export default Login;
