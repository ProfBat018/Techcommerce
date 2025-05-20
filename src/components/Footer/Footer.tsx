import React from "react";
import styles from './Footer.module.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
config.autoAddCss = false; 

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.socialLinks}>
      <FontAwesomeIcon icon={faInstagram} />
      <FontAwesomeIcon icon={faFacebook} />
      <FontAwesomeIcon icon={faLinkedin} />
      
      </div>
      <p>&copy; 2024 eCommerce Inc. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
