import React, { useRef } from "react";
import styles from './ProductCard.module.css';
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import router from "next/router";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart } from "@/store/cartSlice";
import {
  addFavorite,
  removeFavorite,
  selectFavorites,
} from "@/store/favoritesSlice";
// в обоих файлах
import type { Product } from "@/types/Product";

interface ProductProps {
  product: Product;
}

const ProductCard: React.FC<ProductProps> = ({ product }) => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);
  const isFavorite = favorites.some((fav) => fav.id === product.id);
  const favoriteBtnRef = useRef<HTMLButtonElement | null>(null);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFavorite(product.id));
    } else {
      dispatch(addFavorite(product));
    }

    if (favoriteBtnRef.current) {
      favoriteBtnRef.current.classList.add(styles.pulsing);
      setTimeout(() => {
        favoriteBtnRef.current?.classList.remove(styles.pulsing);
      }, 500);
    }
  };

  const handleCardClick = () => {
    router.push(`/product/${product.id}`);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  return (
    <div className={styles.card} onClick={handleCardClick}>
      <Image
        src={product.image}
        alt={product.name}
        className={styles.productImage}
        width={130}
        height={120}
        priority
      />
      <h3 className={styles.productName}>{product.name}</h3>
      <p className={styles.productDescription}>{product.description}</p>
      <p className={styles.productPrice}>${product.price.toFixed(2)}</p>

      <button
        ref={favoriteBtnRef}
        className={`${styles.favoriteBtn} ${isFavorite ? styles.favorited : ""}`}
        onClick={toggleFavorite}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        <FontAwesomeIcon icon={faHeart} color={isFavorite ? "red" : "gray"} />
      </button>

      <button className={styles.addToCartBtn} onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
