// src/context/CartContext.jsx
import React, { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const initialState = [];

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const itemIndex = state.findIndex(
        (i) => i.title === action.payload.title
      );
      if (itemIndex !== -1) {
        const updated = [...state];
        updated[itemIndex].quantity += 1;
        return updated;
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case "REMOVE_ITEM":
      return state.filter((item) => item.title !== action.payload);
    case "INCREASE":
      return state.map((item) =>
        item.title === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    case "DECREASE":
      return state
        .map((item) =>
          item.title === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (item) => dispatch({ type: "ADD_ITEM", payload: item });
  const removeItem = (title) =>
    dispatch({ type: "REMOVE_ITEM", payload: title });
  const increase = (title) => dispatch({ type: "INCREASE", payload: title });
  const decrease = (title) => dispatch({ type: "DECREASE", payload: title });
  const clearCart = () => dispatch({ type: "CLEAR" });

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, increase, decrease, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
