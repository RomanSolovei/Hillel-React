import React from 'react';

export default function CartSummary({cartItemsAmount, totalPrice}) {
  return (
    <>
      <div className={'cart-section cart-summary'}>
        <h2>Cart summary</h2>
        <h3>{cartItemsAmount} items in cart</h3>
        <h3>Total price: {totalPrice} ₴</h3>
      </div>
    </>
  )
}