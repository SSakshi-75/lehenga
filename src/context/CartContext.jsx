import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [bookingDraft, setBookingDraft] = useState(null);

  const startBooking = (draft) => {
    setBookingDraft(draft);
  };

  const clearBooking = () => {
    setBookingDraft(null);
  };

  return (
    <CartContext.Provider value={{ bookingDraft, startBooking, clearBooking }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
