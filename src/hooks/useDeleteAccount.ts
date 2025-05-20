import { useState } from "react";
import { useRouter } from "next/router";
import Swal from "sweetalert2";
import { useAppDispatch } from "@/store/hooks";
import { setUserDetails, setProfileImage } from "@/store/accountSettingsSlice";

export const useDeleteAccount = () => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const router = useRouter();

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
        throw new Error("Failed to delete account.");
      }

      // Очистка Redux
      dispatch(setUserDetails({ name: "", email: "", password: "", address: "" }));
      dispatch(setProfileImage(null));

      // Очистка localStorage
      localStorage.removeItem("userDetails");
      localStorage.removeItem("profileImage");

      // Уведомление + редирект
      await Swal.fire({
        icon: "success",
        title: "Account deleted",
        text: "Your account has been permanently deleted.",
        confirmButtonColor: "#024455",
      });

      router.push("/");
    } catch (err) {
      setError("An error occurred while deleting the account.");
    } finally {
      setIsDeleting(false);
    }
  };

  const confirmAndDelete = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone. Your account will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#ccc",
      confirmButtonText: "Yes, delete it",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteAccount();
      }
    });
  };

  return { isDeleting, error, confirmAndDelete };
};
