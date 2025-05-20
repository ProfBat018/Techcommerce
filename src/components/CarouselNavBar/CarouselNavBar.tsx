import React from "react";
import styles from "./CarouselNavBar.module.css";

const CarouselNavbar: React.FC = () => {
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

  return (
    <nav className={styles.navbar}>
      <ul className={styles.carousel}>
        {brands.concat(brands).map((brand, index) => (
          <li key={index} className={styles.brand}>
            {brand}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default CarouselNavbar;
