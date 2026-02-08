import React, {useEffect, useState} from 'react';

export default function CartControls({addItem, removeItem, clearCart, actionCountLifting}) {

  const [actionCount, setActionCount] = useState(0);

  const setActionCountWrapper = () => {
    setActionCount(prevState => prevState + 1);
  }

  const handleAddItem = () => {
    addItem();
    setActionCountWrapper();
  }

  const handleRemoveItem = () => {
    removeItem();
    setActionCountWrapper();

  }

  const handleClearCart = () => {
    clearCart();
    setActionCountWrapper();
  }

  useEffect(() => {
    actionCountLifting(actionCount);
  }, [actionCount])

  return (
    <>
      <div className={'button-block'}>
        <button className={'button'} onClick={handleAddItem}>Add item (+100₴)</button>
        <button className={'button'} onClick={handleRemoveItem}>Remove item (-100₴)</button>
        <button className={'button button-clear'} onClick={handleClearCart}>Clear cart</button>
      </div>
    </>
)
}
