import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (ticket) => {
    if (ticket.number > 0) {
      // 統一使用 ticketId 作為識別符，但保持向後兼容
      const ticketId = ticket.ticketId || ticket.id;
      const existingItem = cartItems.find((item) => (item.ticketId || item.id) === ticketId);

      if (existingItem) {
        setCartItems(
          cartItems.map((item) =>
            (item.ticketId || item.id) === ticketId
              ? { ...item, number: item.number + ticket.number }
              : item
          )
        );
      } else {
        // 確保儲存時有統一的ID屬性
        const normalizedTicket = { 
          ...ticket, 
          ticketId: ticketId,
          id: ticketId // 保持向後兼容
        };
        setCartItems([...cartItems, normalizedTicket]);
      }
    }
  };

  const removeFromCart = (ticketId) => {
    setCartItems(cartItems.filter((item) => (item.ticketId || item.id) !== ticketId));
  };

  const updateCartQuantity = (ticketId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(ticketId);
    } else {
      setCartItems(
        cartItems.map((item) =>
          (item.ticketId || item.id) === ticketId ? { ...item, number: newQuantity } : item
        )
      );
    }
  };

  const getTotalAmount = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.number, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.number, 0);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        getTotalAmount,
        getTotalItems,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
