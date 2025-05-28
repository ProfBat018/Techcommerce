import React, { useState, useEffect, useMemo } from "react";
import { FaTrashAlt, FaBell, FaPlus, FaBroom } from "react-icons/fa";
import styles from "./Notifications.module.css";
import { useTranslation } from "react-i18next";

type NotificationType = "success" | "info" | "warning" | "error";

interface Notification {
  id: number;
  message: string;
  type: NotificationType;
  timestamp: string;
}

const LOCAL_STORAGE_KEY = "userNotifications";

// ✅ Type guard для безопасного чтения localStorage
const isValidNotification = (item: any): item is Notification => {
  const validTypes = ["success", "info", "warning", "error"];
  return (
    typeof item.id === "number" &&
    typeof item.message === "string" &&
    validTypes.includes(item.type) &&
    typeof item.timestamp === "string"
  );
};

const Notifications = () => {
  const { t } = useTranslation();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const defaultNotifications: Notification[] = useMemo(() => [
    { id: 1, message: t("notificationsSection.default.shipped"), type: "success", timestamp: t("notificationsSection.timestamp.10min") },
    { id: 2, message: t("notificationsSection.default.update"), type: "info", timestamp: t("notificationsSection.timestamp.1hour") },
    { id: 3, message: t("notificationsSection.default.failed"), type: "error", timestamp: t("notificationsSection.timestamp.2hours") },
    { id: 4, message: t("notificationsSection.default.offer"), type: "warning", timestamp: t("notificationsSection.timestamp.1day") },
  ], [t]);

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const validated: Notification[] = Array.isArray(parsed)
          ? parsed.filter(isValidNotification)
          : [];
        setNotifications(validated);
      } catch {
        console.warn("Invalid data, resetting to default");
        setNotifications(defaultNotifications);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultNotifications));
      }
    } else {
      setNotifications(defaultNotifications);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultNotifications));
    }
  }, [defaultNotifications]);

  const saveToLocalStorage = (data: Notification[]) => {
    setNotifications(data);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  };

  const handleDelete = (id: number) => {
    const updated = notifications.filter((notif) => notif.id !== id);
    saveToLocalStorage(updated);
  };

  const handleClearAll = () => {
    saveToLocalStorage([]);
  };

  const handleAddTest = () => {
    const types: NotificationType[] = ["success", "info", "warning", "error"];
    const randomType = types[Math.floor(Math.random() * types.length)];

    const newNotification: Notification = {
      id: Date.now(),
      message: t(`notificationsSection.test.${randomType}`),
      type: randomType,
      timestamp: t("notificationsSection.timestamp.now"),
    };

    const updated = [newNotification, ...notifications];
    saveToLocalStorage(updated);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.h1}><FaBell style={{ marginRight: "8px" }} /> {t("notificationsSection.title")}</h1>
        <p className={styles.p}>{t("notificationsSection.description")}</p>
        <div className={styles.actions}>
          <button className={styles.addButton} onClick={handleAddTest}>
            <FaPlus /> {t("notificationsSection.add")}
          </button>
          <button className={styles.clearButton} onClick={handleClearAll}>
            <FaBroom /> {t("notificationsSection.clear")}
          </button>
        </div>
      </div>

      <div className={styles.notificationsList}>
        {notifications.length === 0 ? (
          <p className={styles.noNotifications}>{t("notificationsSection.empty")}</p>
        ) : (
          notifications.map((notif) => (
            <div key={notif.id} className={`${styles.notification} ${styles[notif.type]}`}>
              <div className={styles.messageContainer}>
                <p className={styles.message}>{notif.message}</p>
                <span className={styles.timestamp}>{notif.timestamp}</span>
              </div>
              <button className={styles.deleteButton} onClick={() => handleDelete(notif.id)}>
                <FaTrashAlt />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
