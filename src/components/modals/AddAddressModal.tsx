// AddAddressModal.tsx
import React, { useEffect, useState } from "react";
import { addAddress, updateAddress } from "@/services/authService";
import { toast } from "react-toastify";
import styles from "./Modals.module.css";

interface Props {
  onClose: () => void;
  addressToEdit?: {
    addressId: string;
    country: string;
    city: string;
    street: string;
    zipCode: string;
    isDefault: boolean;
  };
}

const AddAddressModal: React.FC<Props> = ({ onClose, addressToEdit }) => {
  const [form, setForm] = useState({
    country: "",
    city: "",
    street: "",
    zipCode: "",
    isDefault: false,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (addressToEdit) {
      const { country, city, street, zipCode, isDefault } = addressToEdit;
      setForm({ country, city, street, zipCode, isDefault });
    }
  }, [addressToEdit]);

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
      if (addressToEdit) {
        await updateAddress({ addressId: addressToEdit.addressId, ...form });
        toast.success("Адрес обновлён");
      } else {
        await addAddress(form);
        toast.success("Адрес добавлен");
      }
      onClose();
    } catch (e) {
      toast.error("Не удалось сохранить адрес");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>
          {addressToEdit ? "Редактировать адрес" : "Добавить адрес"}
        </h2>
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
            disabled={
              loading ||
              !form.country ||
              !form.city ||
              !form.street ||
              !form.zipCode
            }
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAddressModal;
