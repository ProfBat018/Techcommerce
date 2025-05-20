import React, { useState, useEffect } from "react";
import { FaTrashAlt, FaBell, FaPlus, FaBroom } from "react-icons/fa";
import styles from "./Notifications.module.css";

interface Notification {
  id: number;
  message: string;
  type: "success" | "info" | "warning" | "error";
  timestamp: string;
}

const LOCAL_STORAGE_KEY = "userNotifications";

const Notifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        setNotifications(JSON.parse(stored));
      } catch {
        console.warn("Invalid notifications data");
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      }
    } else {
      const defaultNotifications: Notification[] = [
        { id: 1, message: "Your order has been shipped!", type: "success", timestamp: "10 mins ago" },
        { id: 2, message: "New product updates available.", type: "info", timestamp: "1 hour ago" },
        { id: 3, message: "Your payment failed. Please retry.", type: "error", timestamp: "2 hours ago" },
        { id: 4, message: "Limited-time offer! Get 20% off.", type: "warning", timestamp: "1 day ago" },
      ];
      setNotifications(defaultNotifications);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultNotifications));
    }
  }, []);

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
    const types: Notification["type"][] = ["success", "info", "warning", "error"];
    const randomType = types[Math.floor(Math.random() * types.length)];

    const newNotification: Notification = {
      id: Date.now(),
      message: `Test ${randomType} notification`,
      type: randomType,
      timestamp: "Just now",
    };

    const updated = [newNotification, ...notifications];
    saveToLocalStorage(updated);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.h1}><FaBell style={{ marginRight: "8px" }} /> Notifications</h1>
        <p className={styles.p}>Manage your notifications here.</p>
        <div className={styles.actions}>
          <button className={styles.addButton} onClick={handleAddTest}>
            <FaPlus /> Add Test
          </button>
          <button className={styles.clearButton} onClick={handleClearAll}>
            <FaBroom /> Clear All
          </button>
        </div>
      </div>

      <div className={styles.notificationsList}>
        {notifications.length === 0 ? (
          <p className={styles.noNotifications}>No new notifications.</p>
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
