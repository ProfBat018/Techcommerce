
// ✅ Footer.tsx
import React, { useEffect, useState } from "react";
import styles from './Footer.module.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { useTranslation } from "react-i18next";

config.autoAddCss = false;

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  return (
    <footer className={styles.footer}>
      <div className={styles.socialLinks}>
        <FontAwesomeIcon icon={faInstagram} />
        <FontAwesomeIcon icon={faFacebook} />
        <FontAwesomeIcon icon={faLinkedin} />
      </div>
       <p>{t("footer.copyright")}</p>
    </footer>
  );
};

export default Footer;
