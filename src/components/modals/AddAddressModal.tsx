// AddAddressModal.tsx
import React, { useState } from "react";
import { addAddress } from "@/services/authService";
import { toast } from "react-toastify";
import styles from "./Modals.module.css";

interface Props {
  onClose: () => void;
}

const AddAddressModal: React.FC<Props> = ({ onClose }) => {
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
      toast.success("Адрес добавлен");
      onClose();
    } catch (e) {
      toast.error("Не удалось добавить адрес");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>Добавить адрес</h2>
        <input
          type="text"
          name="country"
          placeholder="Страна"
          value={form.country}
          onChange={handleChange}
          className={styles.modalInput}
        />
        <input
          type="text"
          name="city"
          placeholder="Город"
          value={form.city}
          onChange={handleChange}
          className={styles.modalInput}
        />
        <input
          type="text"
          name="street"
          placeholder="Улица"
          value={form.street}
          onChange={handleChange}
          className={styles.modalInput}
        />
        <input
          type="text"
          name="zipCode"
          placeholder="Почтовый индекс"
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
          Основной адрес
        </label>
        <div className={styles.modalButtons}>
          <button onClick={onClose} className={styles.modalCancel}>
            Отмена
          </button>
          <button
            onClick={handleSubmit}
            className={styles.modalConfirm}
            disabled={loading || !form.country || !form.city || !form.street || !form.zipCode}
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAddressModal;