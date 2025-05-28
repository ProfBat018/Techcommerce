import React from "react";
import styles from "./AccountSideBar.module.css";
import Link from "next/link";
import { useTranslation } from "react-i18next";

interface Props {
  isOpen?: boolean;
  onNavigate?: () => void;
}

const AccountSideBar: React.FC<Props> = ({ isOpen, onNavigate }) => {
  const { t } = useTranslation();

  return (
    <div className={`${styles.sidebarWrapper} ${isOpen ? styles.open : ""}`}>
      <div className={styles.topBar}>
        <div className={styles.logo}>EF-Ecommerce</div>
      </div>

      <nav className={styles.nav}>
        <Link href="/orders" className={styles.navItem} onClick={onNavigate}>
          {t("orders")}
        </Link>
        <Link href="/notifications" className={styles.navItem} onClick={onNavigate}>
          {t("notifications")}
        </Link>
        <Link href="/billing" className={styles.navItem} onClick={onNavigate}>
          {t("billing")}
        </Link>
        <Link href="/accountsettings" className={styles.navItem} onClick={onNavigate}>
          {t("accountSettings")}
        </Link>
        <Link href="/deleteaccount" className={styles.navItemDelete} onClick={onNavigate}>
          {t("deleteAccount")}
        </Link>
      </nav>
    </div>
  );
};

export default AccountSideBar;
