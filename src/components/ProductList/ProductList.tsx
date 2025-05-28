import React, { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import products from "@/data/products";
import styles from "./ProductList.module.css";
import { useTranslation } from "react-i18next";

const ProductList: React.FC = () => {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  
    useEffect(() => {
      setMounted(true);
    }, []);
  
    if (!mounted) return null;

  return (
    <div className={styles.productListContainer}>
      <h2 className={styles.h2}>{t("products")}</h2>
      <div className={styles.productList}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
