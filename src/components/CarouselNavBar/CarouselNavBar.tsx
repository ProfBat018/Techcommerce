import React from "react";
import styles from "./CarouselNavBar.module.css";

const brands = [
  "Nike",
  "Adidas",
  "Apple",
  "Samsung",
  "Sony",
  "Dell",
  "Microsoft",
  "LG",
  "Canon",
];

const CarouselNavbar: React.FC = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.carouselWrapper}>
        <ul className={styles.carousel}>
          {[...brands, ...brands].map((brand, i) => (
            <li key={i} className={styles.brand}>
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default CarouselNavbar;
