import React from 'react';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';
import EmptyCart from './EmptyCart';

const ShoppingCart = ({ onContinueShopping }) => {
  const { cartItems, clearCart, getCartTotal, getCartItemsCount } = useCart();

  if (cartItems.length === 0) {
    return <EmptyCart onContinueShopping={onContinueShopping} />;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h8m-8 0a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              Shopping Cart
            </h1>
            <div className="text-white">
              <span className="text-sm opacity-90">
                {getCartItemsCount()} {getCartItemsCount() === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="p-6">
          <div className="space-y-4 mb-6">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Cart Summary */}
          <div className="border-t border-gray-200 pt-6">
            <div className="glass-effect rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-semibold text-gray-900">Subtotal:</span>
                <span className="text-2xl font-bold text-gray-900">
                  ${getCartTotal().toFixed(2)}
                </span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onContinueShopping}
                  className="btn-secondary flex-1 flex items-center justify-center"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Continue Shopping
                </button>
                
                <button
                  onClick={clearCart}
                  className="btn-secondary text-red-600 hover:text-red-700 hover:bg-red-50 flex items-center justify-center"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Clear Cart
                </button>
                
                <button className="btn-primary flex-1 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;