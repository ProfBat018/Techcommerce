import React from "react";
import styles from "./AccountSideBar.module.css";
import Link from "next/link";

interface Props {
  isOpen?: boolean;
  onNavigate?: () => void;
}

const AccountSideBar: React.FC<Props> = ({ isOpen, onNavigate }) => {
  return (
    <div className={`${styles.sidebarWrapper} ${isOpen ? styles.open : ""}`}>
      <div className={styles.topBar}>
        <div className={styles.logo}>EF-Ecommerce</div>
      </div>

      <nav className={styles.nav}>
        <Link href="/orders" className={styles.navItem} onClick={onNavigate}>Orders</Link>
        <Link href="/notifications" className={styles.navItem} onClick={onNavigate}>Notifications</Link>
        <Link href="/billing" className={styles.navItem} onClick={onNavigate}>Billing</Link>
        <Link href="/accountsettings" className={styles.navItem} onClick={onNavigate}>Account Settings</Link>
        <Link href="/deleteaccount" className={styles.navItemDelete} onClick={onNavigate}>Delete Account</Link>
      </nav>
    </div>
  );
};

export default AccountSideBar;
