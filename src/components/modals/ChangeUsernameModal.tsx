// ChangeUsernameModal.tsx
import React, { useState } from "react";
import { changeUsername, logout, refreshToken } from "@/services/authService";
import { toast } from "react-toastify";
import styles from "./Modals.module.css";
import router from "next/router";

interface Props {
  onClose: () => void;
}

const ChangeUsernameModal: React.FC<Props> = ({ onClose }) => {
  const [newUsername, setNewUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await changeUsername({ newUsername });
      toast.success("Имя пользователя изменено");
     await logout();
      router.push("/signIn");
      onClose();
    } catch (e) {
      toast.error("Не удалось изменить имя пользователя");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>Изменить имя пользователя</h2>
        <input
          type="text"
          placeholder="Новое имя пользователя"
          value={newUsername}
          onChange={(e) => setNewUsername(e.target.value)}
          className={styles.modalInput}
        />
        <div className={styles.modalButtons}>
          <button onClick={onClose} className={styles.modalCancel}>
            Отмена
          </button>
          <button
            onClick={handleSubmit}
            className={styles.modalConfirm}
            disabled={loading || !newUsername}
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangeUsernameModal;