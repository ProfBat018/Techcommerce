import React, { useEffect } from "react";
import styles from "./AccountSettings.module.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useAccountSettings } from "@/hooks/useAccountSettings";
import Image from "next/image";
import { getProfile } from "@/services/authService";
import { setUserDetails } from "@/store/accountSettingsSlice";

const AccountSettings = () => {
  const {
    userDetails,
    tempUserDetails,
    profileImage,
    isEditing,
    isPasswordVisible,
    isMenuOpen,
    isModalOpen,
    errors,
    isLoaded,
    handleChange,
    saveChanges,
    resetToDefault,
    handleImageChange,
    toggleModal,
    toggleMenu,
    toggleEdit,
    togglePassword,
    setTempUserDetails,
    addAddress,
    removeAddress,
    updateAddress,
    setLoaded,
    setPrimaryAddress,
    menuRef,
  } = useAccountSettings();

  const fields: (keyof typeof userDetails)[] = ["name", "email", "password"];

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const result = await getProfile();
        setUserDetails(result.data);
    setLoaded(true); 

      } catch {
       setLoaded(true); 

      }
    };

    loadProfile();
  }, []);

  if (!isLoaded) {
    return <div className={styles.loading}>Loading profile...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.main}>
        <div className={styles.profileHeader}>
          <div className={styles.profilePictureOuter}>
            <div className={styles.profilePictureContainer} onClick={toggleMenu}>
              <Image
                src={profileImage || "/EF ecommerce-2.png"}
                alt="Profile"
                className={styles.profilePicture}
                fill
                sizes="130px"
                priority
              />
              <div className={styles.avatarOverlay}>
                <button className={styles.overlayButton} onClick={() => toggleModal(true)}>
                  👁 View
                </button>
                <label className={styles.overlayButton}>
                  🖼 Change
                  <input
                    type="file"
                    accept="image/png"
                    onChange={(e) =>
                      e.target.files && handleImageChange(e.target.files[0])
                    }
                    className={styles.fileInput}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className={styles.profileDetails}>
            {fields.map((field) => (
              <p key={field}>
                {isEditing ? (
                  <>
                    {field === "password" ? (
                      <div className={styles.passwordContainer}>
                        <input
                          type={isPasswordVisible ? "text" : "password"}
                          name={field}
                          value={tempUserDetails[field]}
                          onChange={(e) => handleChange(field, e.target.value)}
                          className={styles.inputField}
                        />
                        {isPasswordVisible ? (
                          <FaEye onClick={togglePassword} className={styles.eyeIcon} />
                        ) : (
                          <FaEyeSlash onClick={togglePassword} className={styles.eyeIcon} />
                        )}
                      </div>
                    ) : (
                      <input
                        type={field === "email" ? "email" : "text"}
                        name={field}
                        value={tempUserDetails[field]}
                        onChange={(e) => handleChange(field, e.target.value)}
                        className={styles.inputField}
                      />
                    )}
                    {errors[field] && <span className={styles.error}>{errors[field]}</span>}
                  </>
                ) : (
                  field === "password" ? "********" : userDetails[field]
                )}
              </p>
            ))}

            <div className={styles.addressSection}>
              <label className={styles.label}>Addresses:</label>
              {isEditing ? (
                <>
                  {tempUserDetails.address.map((addr, idx) => (
                    <div key={idx} className={styles.addressRow}>
                      <div className={styles.inputWrapper}>
                        <input
                          type="text"
                          value={addr}
                          onChange={(e) =>
                            handleChange("address", { index: idx, value: e.target.value })
                          }
                          className={styles.inputField}
                        />
                        {errors[`address-${idx}`] && (
                          <span className={styles.error}>{errors[`address-${idx}`]}</span>
                        )}
                        <button
                          onClick={() => removeAddress(idx)}
                          className={styles.addressButtons}
                        >
                          ✖
                        </button>
                        <button
                          onClick={() => setPrimaryAddress(idx)}
                          className={styles.primaryButton}
                          disabled={tempUserDetails.primaryAddressIndex === idx}
                        >
                          {tempUserDetails.primaryAddressIndex === idx
                            ? "Primary"
                            : "Set as Primary"}
                        </button>
                      </div>

                    </div>
                  ))}

                  <button onClick={() => addAddress("")} className={styles.addButton}>+ Add Address</button>
                </>
              ) : (
                <ul className={styles.addressList}>
                  {Array.isArray(userDetails.address) &&
                    userDetails.address.map((addr, idx) => (
                      <li key={idx}>
                        {addr}
                        {idx === userDetails.primaryAddressIndex && (
                          <span className={styles.primaryBadge}> (Primary)</span>
                        )}
                      </li>
                    ))}
                </ul>
              )}
            </div>

            <div className={styles.buttonContainer}>
              {!isEditing ? (
                <button onClick={() => toggleEdit(true)} className={styles.buttonPrimary}>
                  Edit Profile
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      toggleEdit(false);
                      setTempUserDetails(userDetails);
                    }}
                    className={styles.buttonCancel}
                  >
                    Cancel
                  </button>
                  <button onClick={resetToDefault} className={styles.buttonCancel}>
                    Reset to Default
                  </button>
                  <button onClick={saveChanges} className={styles.buttonPrimary}>
                    Save Changes
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {isModalOpen && (
          <div className={styles.modal}>
            <div className={styles.modalContent}>
              <div className={styles.modalHeader}>
                <button className={styles.closeModal} onClick={() => toggleModal(false)}>
                  ✖
                </button>
              </div>
              <Image
                src={profileImage || "/EF ecommerce-2.png"}
                alt="Modal View"
                className={styles.modalImage}
                fill
                priority
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountSettings;

function dispatch(arg0: any) {
  throw new Error("Function not implemented.");
}
