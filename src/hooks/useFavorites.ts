import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addFavorite,
  removeFavorite,
  loadFavorites,
  selectFavorites,
  selectFavoritesLoaded,
} from "@/store/favoritesSlice";
import { useEffect } from "react";

export const useFavorites = () => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);
  const isLoaded = useAppSelector(selectFavoritesLoaded);

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      dispatch(loadFavorites(JSON.parse(stored)));
    }
  }, [dispatch]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }
  }, [favorites, isLoaded]);

  const add = (product: any) => dispatch(addFavorite(product));
  const remove = (id: number) => dispatch(removeFavorite(id));

  return {
    favorites,
    isLoaded,
    add,
    remove,
  };
};
