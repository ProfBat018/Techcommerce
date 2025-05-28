import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./DeleteAccount.module.css";
import { useDeleteAccount } from "@/hooks/useDeleteAccount";
import { useAppSelector } from "@/store/hooks";
import { useAccountSettings } from "@/hooks/useAccountSettings";
import { useTranslation } from "react-i18next";

const DeleteAccount = () => {
  const { t } = useTranslation();

  const { userDetails, profileImage, isLoaded } = useAppSelector((state) => state.accountSettings);
  const { isDeleting, error, confirmAndDelete } = useDeleteAccount();
  useAccountSettings();
  
  const [isConfirmed, setIsConfirmed] = useState(false);

  const checkboxRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.focus();
    }
  }, []);

  if (!isLoaded) {
    return <div className={styles.loading}>{t("deleteAccount.loading")}</div>;
  }
  
  



  return (
    <div className={styles.container}>
      <div className={styles.main}>
        <div>
          <div className={styles.profileHeader}>
            <div className={styles.profilePictureContainer}>
            {isLoaded && profileImage && (
              <Image
              src={profileImage}
              width={150}
              height={150}
              alt="Profile Picture"
              className={styles.profilePicture}
              priority/>
              )}
            </div>

            <div className={styles.profileDetails}>
              <h1>
                <input
                  type="text"
                  name="name"
                  value={userDetails.name}
                  className={styles.inputField}
                  readOnly
                />
              </h1>

              <p>
                <input
                  type="email"
                  name="email"
                  value={userDetails.email}
                  className={styles.inputField}
                  readOnly
                />
              </p>

              <p>
                <input
                  type="text"
                  name="address"
                  value={userDetails.address}
                  className={styles.inputField}
                  readOnly
                />
              </p>
            </div>
          </div>

          {/* Delete Account Section */}
          <div className={styles.deleteAccountSection}>
          <h2>{t("deleteAccountSection.title")}</h2>
          <p className={styles.confirmationText}>{t("deleteAccountSection.confirmText")}</p>
          <label className={styles.labelAcc}>
            <input
              type="checkbox"
              checked={isConfirmed}
              onChange={(e) => setIsConfirmed(e.target.checked)}
              ref={checkboxRef}/>
          <span>{t("deleteAccountSection.checkboxLabel")}</span>
</label>
    {error && <p style={{ color: "red" }}>{error}</p>}
    <button
  onClick={() => {
    if (!isDeleting && isConfirmed) {
      confirmAndDelete();
    }
  }}
  disabled={isDeleting || !isConfirmed}
  className={styles.buttonDelete}
>
  {isDeleting ? t("deleteAccountSection.deleting") : t("deleteAccountSection.deleteButton")}
</button>



          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteAccount;
