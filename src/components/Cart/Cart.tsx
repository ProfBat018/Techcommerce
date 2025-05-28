import React, { useEffect, useState } from "react";
import styles from "./Cart.module.css";
import Image from "next/image";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  removeFromCart,
  updateQuantity,
  calculateTotal,
  loadFromStorage,
  selectCartItems,
  selectTotalPrice,
  selectIsCartLoaded,
} from "@/store/cartSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import CheckoutModal from "../CheckoutModal/CheckoutModal";
import { useTranslation } from "react-i18next";

config.autoAddCss = false;

const Cart: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectTotalPrice);
  const isLoaded = useAppSelector(selectIsCartLoaded);

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Безопасная загрузка из localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("cart");
      if (saved) {
        try {
          dispatch(loadFromStorage(JSON.parse(saved)));
        } catch (e) {
          console.error("Failed to parse cart from storage:", e);
          dispatch(loadFromStorage([]));
        }
      } else {
        dispatch(loadFromStorage([]));
      }
    }
  }, [dispatch]);

  // Сохранение и пересчёт при изменении корзины
  useEffect(() => {
    if (isLoaded) {
      dispatch(calculateTotal());
      if (typeof window !== "undefined") {
        localStorage.setItem("cart", JSON.stringify(cartItems));
      }
    }
  }, [cartItems, dispatch, isLoaded]);

  const increaseQuantity = (id: number, quantity: number) => {
    dispatch(updateQuantity({ id, quantity: quantity + 1 }));
  };

  const decreaseQuantity = (id: number, quantity: number) => {
    if (quantity > 1) {
      dispatch(updateQuantity({ id, quantity: quantity - 1 }));
    }
  };

  const removeItem = (id: number) => {
    dispatch(removeFromCart(id));
  };

  if (!mounted || !isLoaded) {
    return <div className={styles.loading}>{t("cart.loading")}</div>;
  }

  return (
    <div className={styles.cartContainer}>
      <h2 className={styles.title}>{t("cart.title")}</h2>

      {cartItems.length > 0 ? (
        <>
          {cartItems.map((item) => (
            <div key={item.product.id} className={styles.cartItem}>
              <Image
                src={item.product.image}
                alt={item.product.name}
                className={styles.cartItemImage}
                width={150}
                height={150}
                priority
              />
              <h4>{item.product.name}</h4>
              <p className={styles.price}>
                {t("cart.price")}: ${item.product.price.toFixed(2)}
              </p>
              <p className={styles.subtotalPrice}>
                {t("cart.subtotal")}: ${(item.product.price * item.quantity).toFixed(2)}
              </p>

              <div className={styles.quantityControls}>
                <button onClick={() => decreaseQuantity(item.product.id, item.quantity)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.product.id, item.quantity)}>+</button>
              </div>

              <button
                className={styles.removeItemButton}
                onClick={() => removeItem(item.product.id)}
              >
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </div>
          ))}

          <div className={styles.totalPriceContainer}>
            <h3>{t("cart.totalPrice")}: ${totalPrice.toFixed(2)}</h3>
            <button className={styles.CartBtn} onClick={() => setIsCheckoutOpen(true)}>
              <span className={styles.IconContainer}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="1em"
                  viewBox="0 0 576 512"
                  fill="white"
                  className={styles.cart}
                >
                  <path d="M0 24C0 10.7 10.7 0 24 0H69.5c22 0 41.5 12.8 50.6 32h411c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3H170.7l5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5H488c13.3 0 24 10.7 24 24s-10.7 24-24 24H199.7c-34.6 0-64.3-24.6-70.7-58.5L77.4 54.5c-.7-3.8-4-6.5-7.9-6.5H24C10.7 48 0 37.3 0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z"></path>
                </svg>
              </span>
              <p className={styles.text}>{t("cart.checkout")}</p>
            </button>

            <CheckoutModal
              isOpen={isCheckoutOpen}
              onClose={() => setIsCheckoutOpen(false)}
              totalPrice={totalPrice}
            />
          </div>
        </>
      ) : (
        <p className={styles.emptyCart}>{t("cart.empty")}</p>
      )}
    </div>
  );
};

export default Cart;
