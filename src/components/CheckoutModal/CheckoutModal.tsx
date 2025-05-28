import React, { useEffect, useRef } from "react";
import styles from "./CheckoutModal.module.css";
import { useTranslation } from "react-i18next";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalPrice: number;
  shippingPrice?: number;
  taxPrice?: number;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  totalPrice,
  shippingPrice = 10,
  taxPrice = 30.4,
}) => {
  const { t } = useTranslation();
  const modalRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.checkoutModal} ref={modalRef}>
        <button className={styles.closeButton} onClick={onClose}>×</button>

        <h2 className={styles.checkoutTitle}>{t("checkout.title")}</h2>
        <div className={styles.checkoutContent}>
          <div className={styles.checkoutLeft}>
            <div className={styles.checkoutSection}>
              <h3>{t("checkout.shippingAddress")}</h3>
              <p>{t("checkout.deliveryAddress")}</p>
              <p>{t("checkout.deliveryLocation")}</p>
            </div>

            <div className={styles.checkoutSection}>
              <h3>{t("checkout.paymentMethod")}</h3>
              <p>Visa</p>
              <p>**** **** **** 4243</p>
            </div>

            <div className={styles.checkoutSection}>
              <h3>{t("checkout.promoCode")}</h3>
              <form className={styles.promoForm} onSubmit={(e) => e.preventDefault()}>
                <input className={styles.inputField} placeholder={t("checkout.enterPromo")} type="text" />
                <button type="button" className={styles.applyButton}>
                  {t("checkout.apply")}
                </button>
              </form>
            </div>
          </div>

          <div className={styles.checkoutRight}>
            <h3>{t("checkout.orderSummary")}</h3>
            <div className={styles.orderDetails}>
              <p>{t("checkout.subtotal")}: <span>${totalPrice.toFixed(2)}</span></p>
              <p>{t("checkout.shipping")}: <span>${shippingPrice.toFixed(2)}</span></p>
              <p>{t("checkout.tax")}: <span>${taxPrice.toFixed(2)}</span></p>
              <hr />
              <p className={styles.totalPrice}>
                {t("checkout.total")}: <span>${(totalPrice + shippingPrice + taxPrice).toFixed(2)}</span>
              </p>
            </div>

            <button className={styles.checkoutButtonFinal}>
              <div className={styles.leftside}>
                <div className={styles.card}><div className={styles.cardline}></div></div>
                <div className={styles.post}>
                  <div className={styles.postline}></div>
                  <div className={styles.screen}><div className={styles.dollar}>$</div></div>
                </div>
              </div>
              <div className={styles.rightside}>
                <div className={styles.new}>{t("checkout.purchase")}</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
