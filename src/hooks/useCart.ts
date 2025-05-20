import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  calculateTotal,
  loadFromStorage,
  selectCartItems,
  selectTotalPrice,
  selectIsCartLoaded,
} from "@/store/cartSlice";
import { useEffect } from "react";

export const useCart = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectTotalPrice);
  const isLoaded = useAppSelector(selectIsCartLoaded);

  useEffect(() => {
    const stored = localStorage.getItem("cartItems");
    if (stored) {
      dispatch(loadFromStorage(JSON.parse(stored)));
    }
  }, [dispatch]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }
  }, [cartItems, isLoaded]);

  const add = (product: any) => dispatch(addToCart(product));
  const remove = (id: number) => dispatch(removeFromCart(id));
  const updateQty = (id: number, quantity: number) =>
    dispatch(updateQuantity({ id, quantity }));
  const calculate = () => dispatch(calculateTotal());

  return {
    cartItems,
    totalPrice,
    isLoaded,
    add,
    remove,
    updateQty,
    calculate,
  };
};
