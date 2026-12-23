
import React, { useState } from "react";

import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from "./CartSlice";

import QRCode from "react-qr-code";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./Cart.css";

function Cart() {

  const dispatch = useDispatch();

  // GET CART ITEMS
  const cartItems = useSelector(
    globalState => globalState.cart?.items || []
  );

  const [showPayment, setShowPayment] = useState(false);

  // YOUR UPI DETAILS
  const upiId = "9000405203-2@ybl";
  const upiName = "Pabbathi Tejaswi";

  // CALCULATE GRAND TOTAL
  const grandTotal = cartItems.reduce(
    (total, item) =>
      total + item.price * (item.quantity || 1),
    0
  );

  // GENERATE UPI PAYMENT LINK
  const paymentLink =
    `upi://pay?pa=${encodeURIComponent(upiId)}` +
    `&pn=${encodeURIComponent(upiName)}` +
    `&am=${grandTotal.toFixed(2)}` +
    `&cu=INR`;

  // INCREASE QUANTITY
  const handleIncrease = (item) => {

    dispatch(increaseQuantity(item.id));

    setShowPayment(false);

    toast.success(
      `${item.name} quantity increased!`,
      { autoClose: 5000 }
    );

  };

  // DECREASE QUANTITY
  const handleDecrease = (item) => {

    if ((item.quantity || 1) <= 1) {

      toast.warning("Minimum quantity is 1!", {
        autoClose: 5000
      });

      return;
    }

    dispatch(decreaseQuantity(item.id));

    setShowPayment(false);

    toast.info(
      `${item.name} quantity decreased!`,
      { autoClose: 5000 }
    );

  };

  // REMOVE ITEM
  const handleRemove = (item) => {

    dispatch(removeFromCart(item.id));

    setShowPayment(false);

    toast.error(
      `${item.name} removed from cart!`,
      { autoClose: 5000 }
    );

  };

  // CLEAR CART
  const handleClearCart = () => {

    if (cartItems.length === 0) {

      toast.warning("Your cart is already empty!");

      return;
    }

    dispatch(clearCart());

    setShowPayment(false);

    toast.success("Cart cleared successfully!", {
      autoClose: 5000
    });

  };

  // CHECKOUT
  const handleCheckout = () => {

    if (cartItems.length === 0 || grandTotal <= 0) {

      toast.error("Your cart is empty!");

      return;
    }

    setShowPayment(true);

    toast.success("Your payment QR code is ready!", {
      autoClose: 5000
    });

  };

  // OPEN UPI APP
  const handleUPIPayment = () => {

    if (grandTotal <= 0) {

      toast.error("Invalid payment amount!");

      return;
    }

    window.location.href = paymentLink;

  };

  return (

    <div className="cart-container">

      {/* PAGE HEADING */}

      <h1>🛒 My Shopping Cart</h1>

      {cartItems.length === 0 ? (

        /* EMPTY CART */

        <div className="empty-cart">

          <h2>🛒 Your Cart is Empty!</h2>

          <p>
            Add some fresh products to your cart.
          </p>

        </div>

      ) : (

        <>

          {/* CLEAR CART BUTTON */}

          <div className="clear-cart-section">

            <button
              className="clear-cart-btn"
              onClick={handleClearCart}
            >
              🗑️ Clear Cart
            </button>

          </div>

          {/* CART PRODUCTS */}

          <div className="cart-products">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                {/* PRODUCT IMAGE */}

                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/300x250?text=Product";
                  }}
                />

                {/* PRODUCT NAME */}

                <h3>{item.name}</h3>

                {/* PRODUCT PRICE */}

                <p>
                  Price: ₹{item.price}
                </p>

                {/* QUANTITY CONTROLS */}

                <div className="quantity-controls">

                  <button
                    onClick={() => handleDecrease(item)}
                    disabled={(item.quantity || 1) <= 1}
                  >
                    -
                  </button>

                  <span>
                    {item.quantity || 1}
                  </span>

                  <button
                    onClick={() => handleIncrease(item)}
                  >
                    +
                  </button>

                </div>

                {/* ITEM TOTAL */}

                <h3>
                  Total: ₹
                  {(
                    item.price * (item.quantity || 1)
                  ).toFixed(2)}
                </h3>

                {/* REMOVE BUTTON */}

                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item)}
                >
                  Remove Item
                </button>

              </div>

            ))}

          </div>

          {/* GRAND TOTAL */}

          <div className="cart-total">

            <h2>
              Grand Total: ₹{grandTotal.toFixed(2)}
            </h2>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>

          </div>

          {/* PAYMENT SECTION */}

          {showPayment && (

            <div className="payment-section">

              <h2>💳 FRESHZO Payment</h2>

              <p>
                Scan this QR code using Google Pay,
                PhonePe or Paytm.
              </p>

              {/* AMOUNT */}

              <h2 className="payment-amount">
                Amount: ₹{grandTotal.toFixed(2)}
              </h2>

              {/* YOUR UPI QR CODE */}

              <div className="qr-code-container">

                <QRCode
                  value={paymentLink}
                  size={220}
                  level="H"
                  bgColor="#FFFFFF"
                  fgColor="#000000"
                />

              </div>

              {/* UPI DETAILS */}

              <div className="upi-details">

                
                  <p>UPI Name: Pabbathi Tejaswi</p>
                

                <p>UPI ID: 9000405203-2@ybl</p>

              </div>

              {/* PAY BUTTON */}

              <button
                className="pay-btn"
                onClick={handleUPIPayment}
              >
                📱 Pay Using UPI
              </button>

              <p className="payment-note">
                Scan the QR code to make your payment.
              </p>

              {/* CLOSE BUTTON */}

              <button
                className="close-payment-btn"
                onClick={() => setShowPayment(false)}
              >
                Close Payment
              </button>

            </div>

          )}

        </>

      )}

    </div>

  );

}

export default Cart;
