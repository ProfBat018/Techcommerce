import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import products from "@/data/products";
import styles from './Products.module.css';

const Products: React.FC = () => {
  return (
    <div className={styles.productListContainer}>
      <h2 className={styles.h2}>Products</h2>
      <div className={styles.productList}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product} // ✅ Redux handled inside ProductCard
          />
        ))}
      </div>
    </div>
  );
};

export default Products;
