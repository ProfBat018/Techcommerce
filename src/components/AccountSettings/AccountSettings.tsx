// AccountSettings.tsx
import React, { use, useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import Image from "next/image";
import ChangeAvatarModal from "../modals/ChangeAvatarModal";
import ChangeEmailModal from "../modals/ChangeEmailModal";
import ChangePasswordModal from "../modals/ChangePasswordModal";
import ChangeUsernameModal from "../modals/ChangeUsernameModal";
import AddAddressModal from "../modals/AddAddressModal";
import { useProfile } from "@/hooks/useProfile";
import { useAddresses } from "@/hooks/useAddresses";
import styles from "./AccountSettings.module.css";
import { AddressResponse } from "@/types/responseDTOs";
import { refreshToken } from "@/services/authService";
import DeleteAddressModal from "../modals/DeleteAddressModal";

const AccountSettings = () => {

//   useEffect(() => {
//     const testRefreshToken = async () => {
//       const res = await refreshToken();
      
//   };
//   testRefreshToken();
//   }, []
// );

  const [avatarModal, setAvatarModal] = useState(false);
  const [emailModal, setEmailModal] = useState(false);
  const [passwordModal, setPasswordModal] = useState(false);
  const [usernameModal, setUsernameModal] = useState(false);
  const [addressModal, setAddressModal] = useState(false);
  const [addressToEdit, setAddressToEdit] = useState<null | (AddressResponse & { addressId: string })>(null);
 const [addressToDelete, setAddressToDelete] = useState<null | (AddressResponse & { addressId: string })>(null);

  const { profile, isLoading: loadingProfile } = useProfile();
  const { addresses, isLoading: loadingAddresses, mutateAddresses } = useAddresses();

  if (loadingProfile || loadingAddresses || !profile)
    return <div className={styles.loading}>Загрузка профиля...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.main}>
        <h2 className="text-2xl font-semibold mb-4">Профиль</h2>
        <div className={styles.profileHeader}>
          <div className={styles.profilePictureOuter}>
            <div className={styles.profilePictureContainer}>
              <Image
                src={profile.avatarPath || "/EF ecommerce-2.png"}
                alt="Avatar"
                fill
                sizes="128px"
                className={styles.profilePicture}
                priority
              />
              <div className={styles.avatarOverlay}>
                <button
                  className={styles.overlayButton}
                  onClick={() => setAvatarModal(true)}
                >
                  👁 Изменить
                </button>
              </div>
            </div>
          </div>

          <div className={styles.profileDetails}>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-medium">{profile.username}</span>
              <FaEdit
                className="cursor-pointer text-gray-500"
                onClick={() => setUsernameModal(true)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-600">{profile.email}</span>
              <FaEdit
                className="cursor-pointer text-gray-500"
                onClick={() => setEmailModal(true)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-600">********</span>
              <FaEdit
                className="cursor-pointer text-gray-500"
                onClick={() => setPasswordModal(true)}
              />
            </div>
          </div>
        </div>

        <div className={styles.addressSection}>
          <label className={styles.label}>Адреса доставки</label>

          {addresses.length < 5 ? (
            <button
              onClick={() => {
                setAddressToEdit(null);
                setAddressModal(true);
              }}
              className={styles.addButton}
            >
              + Добавить адрес
            </button>
          ) : (
            <p className="text-center text-sm text-red-500 font-medium mb-4">
              Максимум 5 адресов. Удалите один, чтобы добавить новый.
            </p>
          )}

          <div className={styles.addressList}>
            {addresses.map((addr, idx) => (
              <div key={idx} className={styles.addressCard}>
                <p className={styles.addressText}>
                  <strong>{addr.country}</strong>, {addr.city}, {addr.street}, {addr.postalCode}
                  {addr.isDefault && (
                    <span className="ml-2 text-green-600">(Основной)</span>
                  )}
                </p>
                <div className={styles.addressActions}>
                  <button
                    className={styles.editButton}
                    onClick={() => {
                      setAddressToEdit({ ...addr, addressId: (addr as any).addressId });
                      setAddressModal(true);
                    }}
                  >
                    Редактировать
                  </button>
           <button
                    className={styles.deleteButton}
                    disabled={addr.isDefault}
                    onClick={() => {
                      setAddressToDelete({ ...addr, addressId: (addr as any).addressId });
                    }}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {avatarModal && <ChangeAvatarModal onClose={() => setAvatarModal(false)} />}
        {emailModal && <ChangeEmailModal onClose={() => setEmailModal(false)} />}
        {passwordModal && <ChangePasswordModal onClose={() => setPasswordModal(false)} />}
        {usernameModal && <ChangeUsernameModal onClose={() => setUsernameModal(false)} />}
        {addressModal && (
          <AddAddressModal
            onClose={() => {
              setAddressModal(false);
              setAddressToEdit(null);
            }}
            addressToEdit={addressToEdit!}
            mutateAddresses={mutateAddresses}
          />
        )}
          {addressToDelete && (
          <DeleteAddressModal
            address={addressToDelete}
            onClose={() => setAddressToDelete(null)}
            mutateAddresses={mutateAddresses}
          />
        )}
      </div>
    </div>
  );
};

export default AccountSettings;