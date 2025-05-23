// DeleteAddressModal.tsx
import React, { useState } from "react";
import styles from "./Modals.module.css";
import { toast } from "react-toastify";
import { removeAddress } from "@/services/authService";
import { AddressResponse } from "@/types/responseDTOs";

interface Props {
  address: AddressResponse & { addressId: string };
  onClose: () => void;
  mutateAddresses: () => void;
}

const DeleteAddressModal: React.FC<Props> = ({ address, onClose, mutateAddresses }) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await removeAddress({ addressId: address.addressId });
      toast.success("Адрес удалён");
      mutateAddresses();
      onClose();
    } catch (e) {
      toast.error("Не удалось удалить адрес");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>Удалить адрес</h2>
        <p>
          Вы уверены, что хотите удалить адрес:
          <br />
          <strong>{address.country}, {address.city}, {address.street}</strong>?
        </p>
        <div className={styles.modalButtons}>
          <button className={styles.modalCancel} onClick={onClose}>
            Отмена
          </button>
          <button
            className={styles.modalConfirm}
            onClick={handleDelete}
            disabled={loading}
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteAddressModal;