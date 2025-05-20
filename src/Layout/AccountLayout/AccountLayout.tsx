import React, { ReactNode, useEffect, useRef, useState } from "react";
import AccountSideBar from "@/components/AccountSideBar/AccountSideBar";
import styles from "./AccountLayout.module.css";

interface AccountLayoutProps {
  children: ReactNode;
}

const AccountLayout: React.FC<AccountLayoutProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement | null>(null);

  // Disable scroll only on small screens
  useEffect(() => {
    if (isOpen && window.innerWidth <= 768) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node) &&
        window.innerWidth <= 768
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      <button
        className={styles.sidebarToggleButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      <div className={styles.accountContainer}>
        <div
          className={`${styles.accountSidebar} ${isOpen ? styles.open : ""}`}
          ref={sidebarRef}
        >
          <AccountSideBar isOpen={isOpen} onNavigate={() => setIsOpen(false)} />
        </div>

        <div className={styles.accountContent}>{children}</div>
      </div>
    </>
  );
};

export default AccountLayout;
