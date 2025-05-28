import { useState } from "react";
import { useRouter } from "next/router";
import Swal from "sweetalert2";
import { useAppDispatch } from "@/store/hooks";
import { setUserDetails, setProfileImage } from "@/store/accountSettingsSlice";
import { useTranslation } from "react-i18next";

export const useDeleteAccount = () => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { t } = useTranslation();

  const deleteAccount = async () => {
    try {
      setIsDeleting(true);
      setError(null);

      // API call (можно заменить на реальный)
      const response = await fetch("/api/delete-account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(t("delete.error"));
      }

      dispatch(setUserDetails({ name: "", email: "", password: "", address: "" }));
      dispatch(setProfileImage(null));
      localStorage.removeItem("userDetails");
      localStorage.removeItem("profileImage");

      await Swal.fire({
        icon: "success",
        title: t("delete.successTitle"),
        text: t("delete.successText"),
        confirmButtonColor: "#024455",
      });

      router.push("/");
    } catch (err) {
      setError(t("delete.error"));
    } finally {
      setIsDeleting(false);
    }
  };

  const confirmAndDelete = () => {
    Swal.fire({
      title: t("delete.confirmTitle"),
      text: t("delete.confirmText"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#ccc",
      confirmButtonText: t("delete.confirmButton"),
    }).then((result) => {
      if (result.isConfirmed) {
        deleteAccount();
      }
    });
  };

  return { isDeleting, error, confirmAndDelete };
};
