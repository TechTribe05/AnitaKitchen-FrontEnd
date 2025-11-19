import React from "react";

const Cart = ({ cartItems, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md relative p-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
        >
          ×
        </button>

        {/* Header */}
        <h2 className="text-lg font-semibold mb-2">
          Your Cart ({cartItems.length} items)
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Review your selected items and proceed to checkout when ready.
        </p>

        {/* Cart Items */}
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-gray-500">
            <div className="text-5xl mb-4">🛍️</div>
            <p className="mb-6">Your cart is empty</p>
            <button
              onClick={onClose}
              className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div>
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-2 border-b"
              >
                <span>{item.name}</span>
                <span className="text-gray-600">${item.price}</span>
              </div>
            ))}
            <div className="mt-4 flex justify-end">
              <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
