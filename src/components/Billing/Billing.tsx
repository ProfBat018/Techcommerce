import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "./Billing.module.css";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCardNumber,
  setExpiryMonth,
  setExpiryYear,
  setCvv,
  setFirstName,
  setLastName,
  setIsCvvFocused,
  setIsDefault,
  setErrors,
  clearBillingData,
} from "@/store/billingSlice";
import { useCards } from "@/hooks/useCards";
import { addCard, deleteCard } from "@/services/billingService";
import { AnimatePresence, motion } from "framer-motion";

const BillingPageModern: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    cardNumber,
    expiryMonth,
    expiryYear,
    cvv,
    firstName,
    lastName,
    isCvvFocused,
    isDefault,
    errors,
  } = useAppSelector((state) => state.billing);

  const [mounted, setMounted] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [currentMonth, setCurrentMonth] = useState<number | null>(null);
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  const { cards, isLoading, mutateCards } = useCards();

  useEffect(() => {
    const now = new Date();
    setCurrentMonth(now.getMonth() + 1);
    setCurrentYear(now.getFullYear() % 100);
    setMounted(true);
  }, []);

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

  const handleSave = async () => {
    if (!validateForm()) return;

    const sanitizedNumber = cardNumber.replace(/\s+/g, "");
    const isDuplicate = cards.some(card =>
      card.last4 && sanitizedNumber.endsWith(card.last4)
    );

    if (isDuplicate) {
      toast.warning("This card already exists.");
      return;
    }

    const expirationDate = `${expiryMonth.padStart(2, "0")}/${expiryYear}`;
    const cardHolderName = `${firstName} ${lastName}`;

    try {
      const result = await addCard({
        number: sanitizedNumber,
        expirationDate,
        cvv,
        cardHolderName,
        isDefault,
      });

      if (result.isSuccess) {
        toast.success("Your card was successfully saved.", { autoClose: 1500 });
        await mutateCards();
        dispatch(clearBillingData());
        setShowForm(false);
      } else throw new Error(result.message || "Unknown error");
    } catch (err: any) {
      toast.error(err?.message || "Something went wrong.");
    }
  };

  const handleDeleteCard = async (cardId: string) => {
    try {
      const result = await deleteCard({ cardId });
      if (result.isSuccess) {
        toast.success("The card was successfully removed.", { autoClose: 1500 });
        await mutateCards();
      } else throw new Error(result.message || "Failed to delete");
    } catch (err: any) {
      toast.error(err?.message || "Could not delete the card.");
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d{0,3}$/.test(value)) {
      dispatch(setCvv(value));
    }
  };

  const formatCardNumber = (value: string): string => {
    return value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
  };

  return (
    <div className={styles.container}>
      <ToastContainer position="top-right" />
      <h1 className={styles.h1}>Billing</h1>
      <p className={styles.p}>Securely manage your card and billing details below.</p>

      <div className={styles.actions}>
        <button className={styles.saveButton} onClick={() => setShowForm(prev => !prev)}>
          {showForm ? "Hide Form" : "Add New Card"}
        </button>
      </div>

      <AnimatePresence>
        {/* Form markup unchanged */}
      </AnimatePresence>

      {isLoading ? (
        <p>Loading cards...</p>
      ) : cards.length === 0 ? (
        <p>No cards saved yet.</p>
      ) : (
        <div className={styles.savedCards}>
          {cards.map((card) => (
            <div key={card.id} className={styles.visualCard} data-primary={card.isDefault}>
              <div className={styles.cardNumber}>**** **** **** {card.last4}</div>
              <div className={styles.visualCardRow}>
                <div className={styles.cardHolder}>{card.cardHolder}</div>
              </div>
              <button className={styles.primaryButton}>
                {card.isDefault ? "Primary ✓" : "Set as Primary"}
              </button>
              <button className={styles.deleteButton} onClick={() => handleDeleteCard(card.id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BillingPageModern;
