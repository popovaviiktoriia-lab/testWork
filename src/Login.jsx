import { useForm } from "react-hook-form";
import styles from './Login.module.css'
import { Input, Button } from '@mui/material'
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useUser } from "./Context/UserContext";

const Login = () => {

  const navigate = useNavigate()

  const [error, setError] = useState("")

  const { setUser } = useUser()

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:5000/api/student/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const responseJson = await response.json()
      if (!response.ok) {
        setError(responseJson.message)
        return
      }
      setUser(responseJson.studentExist)
      navigate('/dashboard')
    } catch (err) {
      console.error("Error: ", err);
    }
  }

  return (
    <div className={styles.login}>
      <form onSubmit={handleSubmit(onSubmit)}>
        {error && <p>{error}</p>}
        {errors.email?.type==='required' && <p>Please, enter your email</p>}
        <Input placeholder="Email" {...register("email", { required: true })}
          aria-invalid={errors.email ? "true" : "false"}
        />
        {errors.password?.type==='required' && <p>Please, enter your password</p>}
        <Input placeholder="password" {...register("password", { required: true })}
          aria-invalid={errors.password ? "true" : "false"}
        />
        <Button type="submit">Log In</Button>
      </form>
    </div>
  );
}

export default Login;
