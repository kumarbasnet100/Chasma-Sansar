import React, { useEffect, useReducer } from "react";
import { CartContext } from "./CartContext";

// A cart line is unique by product, color and size
const isSameItem = (item, target) =>
  item.id === target.id &&
  item.selectedColor === target.selectedColor &&
  item.selectedSize === target.selectedSize;

const STORAGE_KEY = "chasma-sansar-cart";

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { items: Array.isArray(saved) ? saved : [] };
  } catch {
    return { items: [] };
  }
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case "CLEAR_CART":
      return { ...state, items: [] };

    case "ADD_TO_CART":
      const existingItem = state.items.find((item) =>
        isSameItem(item, action.payload)
      );

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            isSameItem(item, action.payload)
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, action.payload],
      };

    case "REMOVE_FROM_CART":
      return {
        ...state,
        items: state.items.filter((item) => !isSameItem(item, action.payload)),
      };

    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((item) =>
          isSameItem(item, action.payload)
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Storage can be blocked; the cart then lasts until refresh
    }
  }, [state.items]);

  const addToCart = (
    product,
    selectedColor,
    selectedSize = "S",
    quantity = 1
  ) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { ...product, selectedColor, selectedSize, quantity },
    });
  };

  const removeFromCart = (id, selectedColor, selectedSize) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: { id, selectedColor, selectedSize },
    });
  };

  const updateQuantity = (id, selectedColor, selectedSize, quantity) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id, selectedColor, selectedSize, quantity },
    });
  };

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const getCartTotal = () => {
    return state.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const getCartItemsCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cart: state.items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
