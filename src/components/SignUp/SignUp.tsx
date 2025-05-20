import React, { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./SignUp.module.css";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { registerAsync } from "@/store/authSlice";
import { useRouter } from "next/router";
import { toast } from "react-toastify";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const SignUp = () => {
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
      toast.success("Registration successful");
      router.push("/");
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const validateField = (name: string, value: string) => {
    let error = "";

    if (name === "firstName" || name === "lastName") {
      const nameRegex = /^[A-Za-z]+$/;
      if (!value.trim()) {
        error = `${name === "firstName" ? "First" : "Last"} Name is required`;
      } else if (!nameRegex.test(value)) {
        error = `${name === "firstName" ? "First" : "Last"} Name should not contain numbers or symbols`;
      } else if (value.length <= 2) {
        error = `${name === "firstName" ? "First" : "Last"} Name should be more than 2 characters`;
      }
    }

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) {
        error = "Email is required";
      } else if (!emailRegex.test(value)) {
        error = "Enter a valid email";
      }
    }

    if (name === "password") {
      const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;
      if (!value) {
        error = "Password is required";
      } else if (!passwordRegex.test(value)) {
        error = "Password must be at least 8 characters and include uppercase, lowercase, number, special char";
      }
    }

    if (name === "confirmPassword") {
      if (!value) {
        error = "Confirm password is required";
      } else if (value !== formData.password) {
        error = "Passwords must match";
      }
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
      toast.error("Please fix validation errors");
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
        <h2 className={styles.title}>Sign Up</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          {["firstName", "lastName", "email", "password", "confirmPassword"].map((field) => (
            <div className={styles.inputgroup} key={field}>
              <label>{field.replace(/([A-Z])/g, " $1")}</label>
              <input
                type={
                  field.includes("password")
                    ? "password"
                    : field === "email"
                    ? "email"
                    : "text"
                }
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
            {loading ? "Registering..." : "Sign Up"}
          </button>
        </form>
        <p className={styles.footertext}>
          Already have an account? <Link href="/signIn">Sign in</Link>
        </p>
      </div>
      {/* <button onClick={() => router.push("/")} className={styles.backButton}>
        Back
      </button> */}
    </div>
  );
};

export default SignUp;
