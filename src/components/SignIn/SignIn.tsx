import React, { useState, useContext } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "./SignIn.module.css";
import { AuthContext } from "@/contexts/AuthContext";
import { login, getProfile } from "@/services/authService";

interface FormData {
  username: string;
  password: string;
}

const SignIn = () => {
  const [formData, setFormData] = useState<FormData>({
    username: "",
    password: "",
  });
  const { setIsAuthenticated } = useContext(AuthContext);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(formData); // авторизация + cookie
      await getProfile(); // проверка профиля
      setIsAuthenticated(true);
      toast.success("Успешный вход");
      router.push("/");
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || error.message || "Ошибка входа";
      toast.error(errorMessage);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.formwrapper}>
        <h2 className={styles.title}>Sign In</h2>
        <form onSubmit={handleLogin} className={styles.form}>
          <div className={styles.inputgroup}>
            <label>Username</label>
            <input
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.inputgroup}>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className={styles.submitbutton}>
            Sign In
          </button>
        </form>
        <p className={styles.footertext}>
          Do not have an account? <Link href="/signUp">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
