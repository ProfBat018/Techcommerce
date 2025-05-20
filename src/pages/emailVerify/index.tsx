import React from "react";
import Image from "next/image";
import styles from './EmailVerify.module.css';
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const VerifyEmail: React.FC = () => {
  const router = useRouter();

  return (
    <div className={styles.container}>
      <div className={styles.containerCentre}>
        <Image
          src="/EF_ecommerce-3-removebg-preview.svg"
          alt="Logo"
          width={280}
          height={120}
          className={styles.logoImg}
          priority
        />

        <h1 className={styles.confirmedText}>Dear [name]!</h1>
        <p className={styles.subText}>
          Please verify your email by clicking below. So you can access all the features of our platform.
        </p>

        <button onClick={() => router.push('/')} className={styles.btnGo}>
          Verify email
        </button>


        <div className={styles.divider}></div>
        <p className={styles.subText2}>
            If you have any questions/issues regarding the process, feel free to contact us at 
           <a href="mailto:EF-eCommerce@gmail.com" className={styles.emailLink}> EF-eCommerce@gmail.com</a>.
          </p>

        <p className={styles.subText3}>
          <a href="tel:+5166666666" className={styles.phoneLink}>+51 666 66 66</a>
        </p>

        <p className={styles.subText3}>© 2024 EF-eCommerce | Baku, Azerbaijan</p>
        <p className={styles.subText3}>Terms of use | Privacy Policy</p>

        <div className={styles.iconContainer}>
          <FontAwesomeIcon icon={faInstagram} className={styles.icon} />
          <FontAwesomeIcon icon={faFacebook} className={styles.icon} />
          <FontAwesomeIcon icon={faEnvelope} className={styles.icon} />
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
