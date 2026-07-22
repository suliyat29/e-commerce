import React from 'react'
import {ShopContext} from "../../context/shop-context";
import { useContext } from 'react';

export const Product = (props) => {
    const {id, ProductName, Price, productImage} = props.data;
    const { addToCart, cartItems } = useContext (ShopContext);

    const cartItemAmount = cartItems [id];

  return (
    <div className ="product">
        <img src={productImage} alt="product" />
        <div className="description">
            <p><b>{ProductName}</b></p>
            <p>${Price}</p>
        </div>
         <button className="addToCartBtn" onClick={() => addToCart (id)}>Add To Cart { cartItemAmount > 0 && <> ({cartItemAmount}) </>} </button>
    </div>
  )
}
