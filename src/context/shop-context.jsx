import React, { createContext, useState } from 'react'
import { PRODUCTS } from '../products';
import { Product } from '../pages/shop/product';
export const ShopContext = createContext (null);

const getDefaultCart = () => {
    let cart = {};
   for (let i = 1; i <= PRODUCTS.length; i++) {
        cart [i]= 0;
    }
    return cart;
}


export const ShopContextProvider = (props) => {
    const [cartItems, setCartItems] = useState (getDefaultCart ());
const getTotalCartAmount = () => {
  let totalAmount = 0;

  for (const item in cartItems) {
    if (cartItems[item] > 0) {
      const itemInfo = PRODUCTS.find(
        (product) => product.id === Number(item)
      );

      totalAmount += cartItems[item] * itemInfo.Price;
    }
  }

  return totalAmount;
};

    const addToCart = (ItemId) => {
        setCartItems ((prev) => ({...prev, [ItemId]: prev[ItemId] +1}))
    };


    const removeFromCart = (ItemId) => {
        setCartItems ((prev) => ({...prev, [ItemId]: prev[ItemId] -1}))
    };


   const updateCartItemCount = (newAmount, itemId) => {
  setCartItems((prev) => ({
    ...prev,
    [itemId]: newAmount,
  }));
};

    const contextvalue = {cartItems, addToCart, removeFromCart, updateCartItemCount, getTotalCartAmount}

    
    
  return (
        <ShopContext.Provider value={contextvalue}>{props.children}</ShopContext.Provider>
  )
    
  
}
