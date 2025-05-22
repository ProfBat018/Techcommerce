// ChangePasswordModal.tsx
import React, { useState } from "react";
import { changePassword } from "@/services/authService";
import { toast } from "react-toastify";
import styles from "./Modals.module.css";

interface Props {
  onClose: () => void;
}

const ChangePasswordModal: React.FC<Props> = ({ onClose }) => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await changePassword({ oldPassword, newPassword });
      toast.success("Пароль изменён");
      onClose();
    } catch (e) {
      toast.error("Не удалось изменить пароль");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>Изменить пароль</h2>
        <input
          type="password"
          placeholder="Старый пароль"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          className={styles.modalInput}
        />
        <input
          type="password"
          placeholder="Новый пароль"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className={styles.modalInput}
        />
        <div className={styles.modalButtons}>
          <button onClick={onClose} className={styles.modalCancel}>
            Отмена
          </button>
          <button
            onClick={handleSubmit}
            className={styles.modalConfirm}
            disabled={loading || !oldPassword || !newPassword}
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordModal;