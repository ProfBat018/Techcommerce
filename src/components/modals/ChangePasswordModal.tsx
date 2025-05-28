import React, { useState } from "react";
import { changePassword } from "@/services/authService";
import { toast } from "react-toastify";
import styles from "./Modals.module.css";
import { useTranslation } from "react-i18next";

interface Props {
  onClose: () => void;
}

const ChangePasswordModal: React.FC<Props> = ({ onClose }) => {
  const { t } = useTranslation();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await changePassword({ oldPassword, newPassword });
      toast.success(t("password.success"));
      onClose();
    } catch (e) {
      toast.error(t("password.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>{t("password.title")}</h2>
        <input
          type="password"
          placeholder={t("password.old")}
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          className={styles.modalInput}
        />
        <input
          type="password"
          placeholder={t("password.new")}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className={styles.modalInput}
        />
        <div className={styles.modalButtons}>
          <button onClick={onClose} className={styles.modalCancel}>
            {t("password.cancel")}
          </button>
          <button
            onClick={handleSubmit}
            className={styles.modalConfirm}
            disabled={loading || !oldPassword || !newPassword}
          >
            {t("password.save")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordModal;
