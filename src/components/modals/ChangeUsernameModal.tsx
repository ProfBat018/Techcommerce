import React, { useState } from "react";
import { changeUsername } from "@/services/authService";
import { toast } from "react-toastify";
import styles from "./Modals.module.css";
import { useTranslation } from "react-i18next";

interface Props {
  onClose: () => void;
}

const ChangeUsernameModal: React.FC<Props> = ({ onClose }) => {
  const { t } = useTranslation();
  const [newUsername, setNewUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await changeUsername({ newUsername });
      toast.success(t("username.success"));
      onClose();
    } catch (e) {
      toast.error(t("username.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>{t("username.title")}</h2>
        <input
          type="text"
          placeholder={t("username.placeholder")}
          value={newUsername}
          onChange={(e) => setNewUsername(e.target.value)}
          className={styles.modalInput}
        />
        <div className={styles.modalButtons}>
          <button onClick={onClose} className={styles.modalCancel}>
            {t("username.cancel")}
          </button>
          <button
            onClick={handleSubmit}
            className={styles.modalConfirm}
            disabled={loading || !newUsername}
          >
            {t("username.save")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangeUsernameModal;
