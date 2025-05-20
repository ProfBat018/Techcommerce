import React, { useEffect, useState } from "react";
import styles from "./Favorites.module.css";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  loadFavorites,
  selectFavorites,
  selectFavoritesLoaded,
  removeFavorite,
} from "@/store/favoritesSlice";
import { addToCart } from "@/store/cartSlice";
import Image from "next/image";

const Favorites: React.FC = () => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);
  const isLoaded = useAppSelector(selectFavoritesLoaded);
  const [removingIds, setRemovingIds] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      try {
        dispatch(loadFavorites(JSON.parse(saved)));
      } catch (e) {
        console.error("Failed to parse favorites from localStorage", e);
      }
    } else {
      dispatch(loadFavorites([]));
    }
  }, [dispatch]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }
  }, [favorites, isLoaded]);

  const handleRemove = (id: number) => {
    setRemovingIds((prev) => [...prev, id]);
    setTimeout(() => {
      dispatch(removeFavorite(id));
      setRemovingIds((prev) => prev.filter((remId) => remId !== id));
    }, 300);
  };

  const handleAddToCart = (product: typeof favorites[0]) => {
    dispatch(addToCart(product));
  };

  return (
    <div className={styles.favoritesContainer}>
      <h1 className={styles.h1}>Your Favorites</h1>
      {favorites.length > 0 ? (
        <div className={styles.favoriteList}>
          {favorites.map((product) => (
            <div key={product.id} className={styles.favoriteItem}>
              <Image src={product.image} alt={product.name} width={160} height={150} />
              <h3>{product.name}</h3>
              <p>${product.price.toFixed(2)}</p>
              <p>{product.description}</p>
              <div className={styles.buttonGroup}>
                <button onClick={() => handleRemove(product.id)} className={styles.removeButton}>
                  Remove
                </button>
                <button onClick={() => handleAddToCart(product)} className={styles.addToCartBtn}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>You have no favorite products yet.</p>
      )}
    </div>
  );
};

export default Favorites;
