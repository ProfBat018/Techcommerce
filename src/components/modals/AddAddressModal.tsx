import React, { useState } from "react";
import { addAddress } from "@/services/authService";
import { toast } from "react-toastify";
import styles from "./Modals.module.css";
import { useTranslation } from "react-i18next";

interface Props {
  onClose: () => void;
}

const AddAddressModal: React.FC<Props> = ({ onClose }) => {
  const { t } = useTranslation();
  
  const [form, setForm] = useState({
    country: "",
    city: "",
    street: "",
    zipCode: "",
    isDefault: false,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await addAddress(form);
      toast.success(t("addAddress.success"));
      onClose();
    } catch (e) {
      toast.error(t("addAddress.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>{t("addAddress.title")}</h2>
        <input
          type="text"
          name="country"
          placeholder={t("addAddress.country")}
          value={form.country}
          onChange={handleChange}
          className={styles.modalInput}
        />
        <input
          type="text"
          name="city"
          placeholder={t("addAddress.city")}
          value={form.city}
          onChange={handleChange}
          className={styles.modalInput}
        />
        <input
          type="text"
          name="street"
          placeholder={t("addAddress.street")}
          value={form.street}
          onChange={handleChange}
          className={styles.modalInput}
        />
        <input
          type="text"
          name="zipCode"
          placeholder={t("addAddress.zipCode")}
          value={form.zipCode}
          onChange={handleChange}
          className={styles.modalInput}
        />
        <label className="flex items-center mb-4">
          <input
            type="checkbox"
            name="isDefault"
            checked={form.isDefault}
            onChange={handleChange}
            className="mr-2"
          />
          {t("addAddress.default")}
        </label>
        <div className={styles.modalButtons}>
          <button onClick={onClose} className={styles.modalCancel}>
            {t("addAddress.cancel")}
          </button>
          <button
            onClick={handleSubmit}
            className={styles.modalConfirm}
            disabled={loading || !form.country || !form.city || !form.street || !form.zipCode}
          >
            {t("addAddress.save")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAddressModal;
