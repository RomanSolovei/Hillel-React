import React from 'react';

export default function CartStatistics({cartItemsAmount, totalPrice, actionCount}) {
  return (
    <>
      <div className={'cart-section cart-summary'}>
        <h2>Cart statistics</h2>
        <h4>Cart items count: {cartItemsAmount}</h4>
        <h4>Cart total price: {totalPrice} ₴</h4>
        <h4>Action count: {actionCount} </h4>
      </div>
    </>
)
}
