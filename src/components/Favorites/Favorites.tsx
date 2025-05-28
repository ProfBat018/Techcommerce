import React, { useEffect, useState } from "react";
import styles from "./Favorites.module.css";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  loadFavorites,
  selectFavorites,
  selectFavoritesLoaded,
  removeFavorite,
  addToFavoritesStorage,
} from "@/store/favoritesSlice";
import { addToCart } from "@/store/cartSlice";
import Image from "next/image";
import { useTranslation } from "react-i18next";

const Favorites: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);
  const isLoaded = useAppSelector(selectFavoritesLoaded);

  const [mounted, setMounted] = useState(false);
  const [removingIds, setRemovingIds] = useState<number[]>([]);

  useEffect(() => setMounted(true), []);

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
      dispatch(addToFavoritesStorage(favorites));
    }
  }, [favorites, isLoaded, dispatch]);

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
      {mounted && <h1 className={styles.h1}>{t("favorites.title")}</h1>}

      {favorites.length > 0 ? (
        <div className={styles.favoriteList}>
          {favorites.map((product) => (
            <div
              key={product.id}
              className={`${styles.favoriteItem} ${removingIds.includes(product.id) ? styles.removing : ""}`}
            >
              <Image src={product.image} alt={product.name} width={160} height={150} className={styles.image} />
              <h3>{product.name}</h3>
              <p className={styles.price}>${product.price.toFixed(2)}</p>
              <p className={styles.description}>{product.description}</p>
              <div className={styles.buttonGroup}>
                <button onClick={() => handleRemove(product.id)} className={styles.removeButton}>
                  {t("favorites.remove")}
                </button>
                <button onClick={() => handleAddToCart(product)} className={styles.addToCartBtn}>
                  {t("favorites.addToCart")}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        mounted && <p className={styles.empty}>{t("favorites.empty")}</p>
      )}
    </div>
  );
};

export default Favorites;
