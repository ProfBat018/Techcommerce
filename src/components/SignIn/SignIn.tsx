import React, { useState, useContext, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "./SignIn.module.css";
import { AuthContext } from "@/contexts/AuthContext";
import { login, getProfile } from "@/services/authService";
import { useTranslation } from "react-i18next";

interface FormData {
  username: string;
  password: string;
}

const SignIn = () => {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
      await login(formData);
      await getProfile();
      setIsAuthenticated(true);
      toast.success(t("signin.success"));
      router.push("/");
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || error.message;
      if (errorMessage) {
        toast.error(errorMessage);
      } else {
        toast.error(t("signin.error"));
      }
    }
  };

  // 🔐 Защита от ошибки гидрации
  if (!mounted) return null;

  return (
    <div className={styles.container}>
      <div className={styles.formwrapper}>
        <h2 className={styles.title}>{t("signin.title")}</h2>
        <form onSubmit={handleLogin} className={styles.form}>
          <div className={styles.inputgroup}>
            <label htmlFor="username">{t("signin.username")}</label>
            <input
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.inputgroup}>
            <label htmlFor="password">{t("signin.password")}</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className={styles.submitbutton}>
            {t("signin.submit")}
          </button>
        </form>
        <p className={styles.footertext}>
          {t("signin.noAccount")} <Link href="/signUp">{t("signin.signup")}</Link>
        </p>
      </div>
      <button onClick={() => router.push("/")} className={styles.backButton}>
        {t("signin.back")}
      </button>
    </div>
  );
};

export default SignIn;
