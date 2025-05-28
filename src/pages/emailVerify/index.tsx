import React from "react";
import Image from "next/image";
import styles from './EmailVerify.module.css';
import { useRouter } from "next/router"; // ✅ правильный useRouter
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

const VerifyEmail: React.FC = () => {
  const router = useRouter();
  const { t, ready } = useTranslation();

  // ✅ Не рендерим, пока переводы не готовы (во избежание гидрации)
  if (!ready) return null;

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

        <h1 className={styles.confirmedText}>{t("verifyEmail.greeting", { name: "User" })}</h1>
        <p className={styles.subText}>
          {t("verifyEmail.instructions")}
        </p>

        <button onClick={() => router.push('/')} className={styles.btnGo}>
          {t("verifyEmail.verifyButton")}
        </button>

        <div className={styles.divider}></div>

        <p className={styles.subText2}>
          {t("verifyEmail.contact")}{" "}
          <a href="mailto:EF-eCommerce@gmail.com" className={styles.emailLink}>
            EF-eCommerce@gmail.com
          </a>.
        </p>

        <p className={styles.subText3}>
          <a href="tel:+5166666666" className={styles.phoneLink}>+51 666 66 66</a>
        </p>

        <p className={styles.subText3}>© 2024 EF-eCommerce | Baku, Azerbaijan</p>
        <p className={styles.subText3}>{t("verifyEmail.terms")}</p>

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
