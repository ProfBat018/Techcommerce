import React, { useEffect, useState } from "react";
import styles from "./Contact.module.css";
import { useTranslation } from "react-i18next";


const Contact: React.FC = () => {
  const { t } = useTranslation();
   const [mounted, setMounted] = useState(false);
    
      useEffect(() => {
        setMounted(true);
      }, []);
    
      if (!mounted) return null;

  return (
    <div className={styles.container}>
      <div className={styles.contactFormWrapper}>
        <div className={styles.contactFormContent}>
          <h3>{t("contactSection.getInTouch")}</h3>
          <p>{t("contactSection.description")}</p>
          <form className={styles.contactForm}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder={t("contactSection.yourName")}
                required
                className={styles.inputField}
              />
            </div>
            <div className={styles.inputGroup}>
              <input
                type="email"
                placeholder={t("contactSection.yourEmail")}
                required
                className={styles.inputField}
              />
            </div>
            <div className={styles.inputGroup}>
              <textarea
                placeholder={t("contactSection.yourMessage")}
                required
                className={styles.inputField}
              ></textarea>
            </div>
            <div className={styles.submitButton}>
              <button type="submit" className={styles.submitBtn}>
                {t("contactSection.sendMessage")}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className={styles.contactDetailsWrapper}>
        <h3>{t("contactSection.contactDetails")}</h3>
        <ul className={styles.contactDetails}>
          <li>
            <i className="fa fa-map-marker" aria-hidden="true"></i>
            <p>{t("contactSection.address")}</p>
          </li>
          <li>
            <i className="fa fa-phone" aria-hidden="true"></i>
            <p>{t("contactSection.phone")}</p>
          </li>
          <li>
            <i className="fa fa-envelope" aria-hidden="true"></i>
            <p>{t("contactSection.email")}</p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Contact;
