import React from 'react';

const EmptyCart = ({ onContinueShopping }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 animate-fade-in">
      <div className="glass-effect rounded-2xl p-8 text-center max-w-md w-full">
        <div className="mb-6">
          <svg 
            className="w-24 h-24 mx-auto text-gray-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={1.5} 
              d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h8m-8 0a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z" 
            />
          </svg>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Your cart is empty
        </h2>
        
        <p className="text-gray-600 mb-8 leading-relaxed">
          Looks like you haven't added any items to your cart yet. 
          Start shopping to fill it up!
        </p>
        
        <button
          onClick={onContinueShopping}
          className="btn-primary w-full text-lg py-3"
        >
          <svg className="w-5 h-5 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default EmptyCart;