import React, { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./SignUp.module.css";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { registerAsync } from "@/store/authSlice";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const SignUp = () => {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  
    useEffect(() => {
      setMounted(true);
    }, []);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { loading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      toast.success(t("signup.success"));
      router.push("/");
    }
  }, [isAuthenticated, router, t]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const validateField = (name: string, value: string) => {
    let error = "";

    if (name === "firstName") {
      if (!value.trim()) error = t("signup.errors.firstNameRequired");
      else if (!/^[A-Za-z]+$/.test(value)) error = t("signup.errors.firstNameInvalid");
      else if (value.length <= 2) error = t("signup.errors.firstNameShort");
    }

    if (name === "lastName") {
      if (!value.trim()) error = t("signup.errors.lastNameRequired");
      else if (!/^[A-Za-z]+$/.test(value)) error = t("signup.errors.lastNameInvalid");
      else if (value.length <= 2) error = t("signup.errors.lastNameShort");
    }

    if (name === "email") {
      if (!value.trim()) error = t("signup.errors.emailRequired");
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = t("signup.errors.emailInvalid");
    }

    if (name === "password") {
      if (!value) error = t("signup.errors.passwordRequired");
      else if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(value))
        error = t("signup.errors.passwordWeak");
    }

    if (name === "confirmPassword") {
      if (!value) error = t("signup.errors.confirmPasswordRequired");
      else if (value !== formData.password) error = t("signup.errors.passwordMismatch");
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<FormData> = {};
    Object.entries(formData).forEach(([key, value]) => validateField(key, value));

    if (Object.values(errors).some(Boolean)) {
      toast.error(t("signup.errors.fixValidation"));
      return;
    }

    dispatch(
      registerAsync({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      })
    );
  };
  

  return (
    <div className={styles.container}>
      <div className={styles.formwrapper}>
        <h2 className={styles.title}>{t("signup.title")}</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          {["firstName", "lastName", "email", "password", "confirmPassword"].map((field) => (
            <div className={styles.inputgroup} key={field}>
              <label>{t(`signup.fields.${field}`)}</label>
              <input
                type={field.includes("password") ? "password" : field === "email" ? "email" : "text"}
                name={field}
                value={formData[field as keyof FormData]}
                onChange={handleChange}
              />
              {errors[field as keyof FormData] && (
                <p className={styles.errortext}>{errors[field as keyof FormData]}</p>
              )}
            </div>
          ))}
          <button type="submit" className={styles.submitbutton} disabled={loading}>
            {loading ? t("signup.registering") : t("signup.button")}
          </button>
        </form>
        <p className={styles.footertext}>
          {t("signup.alreadyAccount")} <Link href="/signIn">{t("signup.signIn")}</Link>
        </p>
      </div>
      <button onClick={() => router.push("/")} className={styles.backButton}>
        {t("signup.back")}
      </button>
    </div>
  );
};

export default SignUp;
