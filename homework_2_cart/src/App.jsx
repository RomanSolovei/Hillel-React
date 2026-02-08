import React, {useState} from 'react';
import CartControls from "./components/CartControls";
import CartSummary from "./components/CartSummary";
import CartStatistics from "./components/CartStatistics";

export default function App() {

  const [cartItemsAmount, setCartItemAmount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [actionCount, setActionCount] = useState(0);

  const addItem = () => {
    setCartItemAmount(prevState => prevState + 1);
    setTotalPrice(prevState => prevState + 100);
  }

  const removeItem = () => {
    +cartItemsAmount > 0 && setCartItemAmount(prevState => prevState - 1);
    +totalPrice > 0 && setTotalPrice(prevState => prevState - 100);
  }

  const clearCart = () => {
    setCartItemAmount(0);
    setTotalPrice(0);
  }

  const actionCountLifting = (actionValue) => {
    setActionCount(actionValue);
  }

  return (
    <>
      <CartSummary cartItemsAmount={cartItemsAmount} totalPrice={totalPrice}/>
      <CartControls addItem={addItem} removeItem={removeItem} clearCart={clearCart} actionCountLifting={actionCountLifting}/>
      <CartStatistics  cartItemsAmount={cartItemsAmount} totalPrice={totalPrice} actionCount={actionCount}/>
    </>
  )
}