import React from "react";
import styles from "./Contact.module.css";

const Contact: React.FC = () => {
  return (

      <div className={styles.container}>
        <div className={styles.contactFormWrapper}>
          <div className={styles.contactFormContent}>
            <h3>Get In Touch</h3>
            <p>Feel free to ask us any questions or send your feedback!</p>
            <form className={styles.contactForm}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className={styles.inputField}
                />
              </div>
              <div className={styles.inputGroup}>
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  className={styles.inputField}
                />
              </div>
              <div className={styles.inputGroup}>
                <textarea
                  placeholder="Your Message"
                  required
                  className={styles.inputField}
                ></textarea>
              </div>
              <div className={styles.submitButton}>
                <button type="submit" className={styles.submitBtn}>
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className={styles.contactDetailsWrapper}>
          <h3>Contact Details</h3>
          <ul className={styles.contactDetails}>
            <li>
              <i className="fa fa-map-marker" aria-hidden="true"></i>
              <p>123 Street, City, Country</p>
            </li>
            <li>
              <i className="fa fa-phone" aria-hidden="true"></i>
              <p>+123 456 7890</p>
            </li>
            <li>
              <i className="fa fa-envelope" aria-hidden="true"></i>
              <p>contact@domain.com</p>
            </li>
          </ul>
        </div>
        

      </div>
  );
};

export default Contact;
