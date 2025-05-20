import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setUserDetails,
  setTempUserDetails,
  setProfileImage,
  setEditing,
  setPasswordVisible,
  setMenuOpen,
  setModalOpen,
  setErrors,
  setLoaded,
  addAddress,
  removeAddress,
  updateAddress,
  defaultUserDetails,
  setPrimaryAddress,
} from "@/store/accountSettingsSlice";
import imageCompression from "browser-image-compression";
import Swal from "sweetalert2";
import { getProfile } from "@/services/authService";

const LOCAL_STORAGE_KEY = "userDetails";

type AddressUpdate = { index: number; value: string };
type FieldName = "name" | "email" | "password" | "address";
type ValidationValue = string | AddressUpdate;

export const useAccountSettings = () => {
  const state = useAppSelector((state) => state.accountSettings);
  const dispatch = useAppDispatch();
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const result = await getProfile();
        const user = result.data;

        const formattedUser = {
          name: user.username,
          email: user.email,
          password: "********",
          address: [],
          primaryAddressIndex: 0,
        };

        dispatch(setUserDetails(formattedUser));
        dispatch(setTempUserDetails(formattedUser));
      } catch (err) {
        console.error("Ошибка загрузки профиля:", err);
      } finally {
        dispatch(setLoaded(true));
      }
    };

    loadProfile();

    const storedImage = localStorage.getItem("profileImage");
    if (storedImage) {
      dispatch(setProfileImage(storedImage));
    }
  }, [dispatch]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        dispatch(setMenuOpen(false));
      }
    };

    if (state.isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [state.isMenuOpen, dispatch]);

  const validateField = (name: FieldName, value: ValidationValue): string => {
    const val = typeof value === "object" && value !== null ? value.value : value;
    let error = "";

    if (name === "name") {
      if (!val.trim()) error = "Name is required";
      else if (!/^[A-Za-z\s]+$/.test(val)) error = "Name should not contain numbers or symbols";
      else if (val.length <= 2) error = "Name should be more than 2 characters";
    }

    if (name === "email") {
      if (!val.trim()) error = "Email is required";
      else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val))
        error = "Enter a valid email address";
    }

    if (name === "password") {
      if (!val) error = "Password is required";
      else if (
        !/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/.test(val)
      )
        error = "Password must be at least 8 characters, include an uppercase, lowercase, number & symbol";
    }

    if (name === "address") {
      if (!val.trim()) error = "Address cannot be empty";
      else if (!/^([A-Za-z0-9\s,.'-]{5,})$/.test(val)) error = "Enter a valid address (min 5 characters, letters, numbers, spaces, ,.'-)";
    }

    return error;
  };

  const handleChange = (name: FieldName, value: ValidationValue) => {
    if (name === "address" && typeof value === "object" && "value" in value) {
      dispatch(updateAddress(value));
      const error = validateField(name, value);
      const newErrors = { ...state.errors };
      if (error) newErrors[`address-${value.index}`] = error;
      else delete newErrors[`address-${value.index}`];
      dispatch(setErrors(newErrors));
    } else {
      const updated = { ...state.tempUserDetails, [name]: value as string };
      dispatch(setTempUserDetails(updated));
      const error = validateField(name, value);
      dispatch(setErrors({ ...state.errors, [name]: error }));
    }
  };

  const handleImageChange = async (file: File) => {
    if (!file || file.type !== "image/png") {
      alert("Please upload a valid PNG image.");
      return;
    }

    try {
      const compressedFile = await imageCompression(file, {
        maxSizeMB: 0.4,
        maxWidthOrHeight: 800,
        useWebWorker: true,
      });

      const base64 = await imageCompression.getDataUrlFromFile(compressedFile);
      dispatch(setProfileImage(base64));
      localStorage.setItem("profileImage", base64);
      dispatch(setMenuOpen(false));
    } catch (err) {
      console.error("Image compression failed:", err);
      alert("Failed to process image. Try a smaller PNG.");
    }
  };

  const saveChanges = async () => {
    const newErrors: { [key: string]: string } = {};
    let hasErrors = false;

    for (let idx = 0; idx < state.tempUserDetails.address.length; idx++) {
      const addr = state.tempUserDetails.address[idx];
      const error = validateField("address", addr);
      if (error) {
        newErrors[`address-${idx}`] = error;
        hasErrors = true;
      }
    }

    if (
      state.tempUserDetails.address.length > 1 &&
      (state.tempUserDetails.primaryAddressIndex === undefined ||
        state.tempUserDetails.primaryAddressIndex === null ||
        state.tempUserDetails.primaryAddressIndex >= state.tempUserDetails.address.length)
    ) {
      Swal.fire({
        icon: "warning",
        title: "Primary address not set",
        text: "Please select a primary address before saving.",
        confirmButtonColor: "#024455",
      });
      return;
    }

    if (
      state.tempUserDetails.address.length === 0 ||
      state.tempUserDetails.address.some((addr) => addr.trim().length < 5)
    ) {
      Swal.fire({
        icon: "error",
        title: "Address Required",
        text: "Please provide a valid address before saving.",
        confirmButtonColor: "#024455",
      });
      return;
    }

    if (hasErrors) {
      dispatch(setErrors(newErrors));
      Swal.fire({
        icon: "error",
        title: "Validation Error",
        text: "Please correct the highlighted errors before saving.",
        confirmButtonColor: "#024455",
      });
      return;
    }

    dispatch(setUserDetails(state.tempUserDetails));
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.tempUserDetails));
    dispatch(setEditing(false));
    dispatch(setPasswordVisible(false));

    Swal.fire({
      icon: "success",
      title: "Changes Saved!",
      text: "Your profile has been updated successfully.",
      confirmButtonColor: "#024455",
    });
  };

  const resetToDefault = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will reset your profile to default values.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#024455",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, reset it!",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(setTempUserDetails(defaultUserDetails));
        dispatch(setUserDetails(defaultUserDetails));
        dispatch(setProfileImage("/EF ecommerce-2.png"));
        localStorage.removeItem("userDetails");
        localStorage.removeItem("profileImage");
        Swal.fire({
          icon: "info",
          title: "Reset Successful",
          text: "Your profile has been reset to default values.",
          confirmButtonColor: "#024455",
        });
      }
    });
  };

  return {
    ...state,
    handleChange,
    saveChanges,
    resetToDefault,
    handleImageChange,
    toggleMenu: () => dispatch(setMenuOpen(!state.isMenuOpen)),
    toggleModal: (open: boolean) => dispatch(setModalOpen(open)),
    toggleEdit: (edit: boolean) => dispatch(setEditing(edit)),
    togglePassword: () => dispatch(setPasswordVisible(!state.isPasswordVisible)),
    setTempUserDetails: (data: typeof state.tempUserDetails) =>
      dispatch(setTempUserDetails(data)),
    addAddress: (address: string) => dispatch(addAddress(address)),
    removeAddress: (index: number) => dispatch(removeAddress(index)),
    updateAddress: (index: number, value: string) =>
      dispatch(updateAddress({ index, value })),
    setPrimaryAddress: (index: number) => dispatch(setPrimaryAddress(index)),
    menuRef,
    setLoaded: (value: boolean) => dispatch(setLoaded(value)),
  };
};
