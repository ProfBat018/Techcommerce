import React, { useEffect, useState } from "react";
import styles from "./Billing.module.css";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCardNumber,
  setExpiryMonth,
  setExpiryYear,
  setCvv,
  setFirstName,
  setLastName,
  setIsEditing,
  setIsCvvFocused,
  setErrors,
  clearBillingData,
  addCard,
  setCardsFromStorage,
  setPrimaryCard
} from "@/store/billingSlice";
import Swal from "sweetalert2";

const BillingPageModern: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    cardNumber,
    expiryMonth,
    expiryYear,
    cvv,
    firstName,
    lastName,
    isEditing,
    isCvvFocused,
    errors,
    cards,
  } = useAppSelector((state) => state.billing);

  const [mounted, setMounted] = useState(false);
  const [currentMonth, setCurrentMonth] = useState<number | null>(null);
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    setCurrentMonth(now.getMonth() + 1);
    setCurrentYear(now.getFullYear() % 100);
    setMounted(true);

    const storedCards = localStorage.getItem("billingCards");
    if (storedCards) {
      dispatch(setCardsFromStorage(JSON.parse(storedCards)));
    }
  }, [dispatch]);

  if (!mounted) return null;

  const validateCardNumber = (number: string): boolean => {
    const sanitized = number.replace(/\s+/g, "");
    if (!/^\d{16}$/.test(sanitized)) return false;
    let sum = 0;
    for (let i = 0; i < 16; i++) {
      let digit = parseInt(sanitized[i]);
      if (i % 2 === 0) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    }
    return sum % 10 === 0;
  };

  const validateForm = () => {
    if (currentMonth === null || currentYear === null) return false;
    const newErrors: { [key: string]: string } = {};
    const nameRegex = /^[A-Za-z]{3,}$/;

    if (!firstName.trim() || !nameRegex.test(firstName)) {
      newErrors.firstName = "First name must contain at least 3 letters.";
    }
    if (!lastName.trim() || !nameRegex.test(lastName)) {
      newErrors.lastName = "Last name must contain at least 3 letters.";
    }
    if (!validateCardNumber(cardNumber)) {
      newErrors.cardNumber = "Invalid card number.";
    }
    


    const month = parseInt(expiryMonth, 10);
    const year = parseInt(expiryYear, 10);
    if (!month || month < 1 || month > 12) {
      newErrors.expiryMonth = "Month must be 01-12.";
    } else if ((year === currentYear && month < currentMonth) || year < currentYear) {
      newErrors.expiryMonth = "Card expired.";
    }
    if (!expiryYear || expiryYear.length !== 2 || year < currentYear) {
      newErrors.expiryYear = "Invalid expiry year.";
    }
    if (cvv && !/^\d{3}$/.test(cvv)) {
      newErrors.cvv = "CVV must be 3 digits.";
    }

    dispatch(setErrors(newErrors));
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {

      const sanitizedNumber = cardNumber.replace(/\s+/g, "");
      const isDuplicate = cards.some(card => card.cardNumber.replace(/\s+/g, "") === sanitizedNumber);

    if (isDuplicate) {
      alert("This card is already saved.");
      return;
    }

      const card = { cardNumber, expiryMonth, expiryYear, cvv, firstName, lastName };
      dispatch(addCard(card));
      Swal.fire({
        icon: "success",
        title: "Card Added",
        text: "Your card was successfully saved.",
        timer: 1500,
        showConfirmButton: false,
      });
      
      dispatch(clearBillingData());
    }
  };

  const handleDelete = (index: number) => {
    const newCards = [...cards];
    newCards.splice(index, 1);
    localStorage.setItem("billingCards", JSON.stringify(newCards));
    dispatch(setCardsFromStorage(newCards));
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d{0,3}$/.test(value)) {
      dispatch(setCvv(value));
    }
  };

  const formatCardNumber = (value: string): string => {
    return value
      .replace(/\D/g, "") // удалить всё кроме цифр
      .replace(/(.{4})/g, "$1 ") // вставлять пробел после каждых 4 цифр
      .trim();            
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.h1}>Billing</h1>
      <p className={styles.p}>Securely manage your card and billing details below.</p>

      {cards.length > 0 && (
        <div className={styles.savedCards}>
          {cards.map((card, idx) => (
            <div key={idx} className={styles.visualCard} data-primary={card.isPrimary} >
              <div className={styles.cardNumber}>{card.cardNumber}</div>
              <div className={styles.visualCardRow}>
                <div className={styles.cardHolder}>{card.firstName} {card.lastName}</div>
                <div className={styles.expiryDate}>{card.expiryMonth}/{card.expiryYear}</div>
              </div>
              
              <button
      className={styles.primaryButton}
      onClick={() => dispatch(setPrimaryCard(idx))}
    >
      {card.isPrimary ? "Primary ✓" : "Set as Primary"}
    </button>
              <button className={styles.deleteButton} onClick={() => handleDelete(idx)}>Delete</button>
              
            </div>
          ))}
        </div>
      )}

      <div className={styles.visualCardForm}>
        <input
          className={styles.input}
          placeholder="First Name"
          value={firstName}
          onChange={(e) => dispatch(setFirstName(e.target.value))}
        />
        {errors.firstName && <span className={styles.error}>{errors.firstName}</span>}

        <input
          className={styles.input}
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => dispatch(setLastName(e.target.value))}
        />
        {errors.lastName && <span className={styles.error}>{errors.lastName}</span>}

        <input
          className={styles.input}
          placeholder="Card Number"
          value={cardNumber}
          onChange={(e) => dispatch(setCardNumber(formatCardNumber(e.target.value)))}
          maxLength={19}
        />
        {errors.cardNumber && <span className={styles.error}>{errors.cardNumber}</span>}

        <div className={styles.row}>
          <input
            className={styles.input}
            placeholder="MM"
            maxLength={2}
            value={expiryMonth}
            onChange={(e) => dispatch(setExpiryMonth(e.target.value))}
          />
          <input
            className={styles.input}
            placeholder="YY"
            maxLength={2}
            value={expiryYear}
            onChange={(e) => dispatch(setExpiryYear(e.target.value))}
          />
        </div>
        {(errors.expiryMonth || errors.expiryYear) && (
          <span className={styles.error}>
            {errors.expiryMonth || errors.expiryYear}
          </span>
        )}

        <input
          className={styles.input}
          placeholder="CVV"
          maxLength={3}
          value={isCvvFocused ? cvv : "*".repeat(cvv.length)}
          onFocus={() => dispatch(setIsCvvFocused(true))}
          onBlur={() => dispatch(setIsCvvFocused(false))}
          onChange={handleCvvChange}
        />
        {errors.cvv && <span className={styles.error}>{errors.cvv}</span>}

        <div className={styles.actions}>
          <button className={styles.saveButton} onClick={handleSave}>
            Add Card
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillingPageModern;
