// ChangeEmailModal.tsx
import { changeEmail } from "@/services/authService";
import React, { useState } from "react";
import { toast } from "react-toastify";
import styles from "./Modals.module.css";

interface Props {
  onClose: () => void;
}

const ChangeEmailModal: React.FC<Props> = ({ onClose }) => {
  const [newEmail, setNewEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await changeEmail({ id: "", newEmail }); // ID может быть получен из глобального state
      toast.success("Email обновлён");
      onClose();
    } catch (e) {
      toast.error("Не удалось обновить email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>Изменить Email</h2>
        <input
          type="email"
          placeholder="Новый Email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          className={styles.modalInput}
        />
        <div className={styles.modalButtons}>
          <button onClick={onClose} className={styles.modalCancel}>
            Отмена
          </button>
          <button
            onClick={handleSubmit}
            className={styles.modalConfirm}
            disabled={loading || !newEmail}
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangeEmailModal;
