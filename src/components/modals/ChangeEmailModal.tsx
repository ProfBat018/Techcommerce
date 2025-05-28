import { changeEmail } from "@/services/authService";
import React, { useState } from "react";
import { toast } from "react-toastify";
import styles from "./Modals.module.css";
import { useTranslation } from "react-i18next";

interface Props {
  onClose: () => void;
}

const ChangeEmailModal: React.FC<Props> = ({ onClose }) => {
  const { t } = useTranslation();
  const [newEmail, setNewEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await changeEmail({ id: "", newEmail }); // ID можно получить из Redux или контекста
      toast.success(t("email.success"));
      onClose();
    } catch (e) {
      toast.error(t("email.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>{t("email.title")}</h2>
        <input
          type="email"
          placeholder={t("email.placeholder")}
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          className={styles.modalInput}
        />
        <div className={styles.modalButtons}>
          <button onClick={onClose} className={styles.modalCancel}>
            {t("email.cancel")}
          </button>
          <button
            onClick={handleSubmit}
            className={styles.modalConfirm}
            disabled={loading || !newEmail}
          >
            {t("email.save")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangeEmailModal;
