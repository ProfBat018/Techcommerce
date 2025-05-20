import React from "react";
import styles from "./CheckoutModal.module.css";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalPrice: number;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, totalPrice }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.checkoutModal}>
        <button className={styles.closeButton} onClick={onClose}>×</button>

        <h2 className={styles.checkoutTitle}>Checkout</h2>
        <div className={styles.checkoutContent}>
          <div className={styles.checkoutLeft}>
            <div className={styles.checkoutSection}>
              <h3>Shipping Address</h3>
              <p>221B Baker Street, W1U 8ED</p>
              <p>London, United Kingdom</p>
            </div>

            <div className={styles.checkoutSection}>
              <h3>Payment Method</h3>
              <p>Visa</p>
              <p>**** **** **** 4243</p>
            </div>

            <div className={styles.checkoutSection}>
              <h3>Promo Code</h3>
              <form className={styles.promoForm}>
                <input className={styles.inputField} placeholder="Enter a Promo Code" type="text" />
                <button className={styles.applyButton}>Apply</button>
              </form>
            </div>
          </div>

          <div className={styles.checkoutRight}>
            <h3>Order Summary</h3>
            <div className={styles.orderDetails}>
              <p>Subtotal: <span>${totalPrice.toFixed(2)}</span></p>
              <p>Shipping: <span>$10.00</span></p>
              <p>Tax: <span>$30.40</span></p>
              <hr />
              <p className={styles.totalPrice}>Total: <span>${(totalPrice + 10 + 30.4).toFixed(2)}</span></p>
            </div>
            <button className={styles.checkoutButtonFinal}>
      <div className={styles.leftside}>
        <div className={styles.card}>
          <div className={styles.cardline}></div>
          <div className={styles.buttons}></div>
        </div>
        <div className={styles.post}>
          <div className={styles.postline}></div>
          <div className={styles.screen}>
            <div className={styles.dollar}>$</div>
          </div>
          <div className={styles.numbers}></div>
          <div className={styles.numbersline2}></div>
        </div>
      </div>
      <div className={styles.rightside}>
        <div className={styles.new}>Purchase</div>
      </div>
    </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
