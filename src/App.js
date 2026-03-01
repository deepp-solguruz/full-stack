import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import ShoppingCart from './components/ShoppingCart';
import ProductGrid from './components/ProductGrid';
import { products } from './data/products';

function App() {
  const [currentView, setCurrentView] = useState('products');

  const handleCartClick = () => {
    setCurrentView('cart');
  };

  const handleHomeClick = () => {
    setCurrentView('products');
  };

  const handleContinueShopping = () => {
    setCurrentView('products');
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Header 
          onCartClick={handleCartClick}
          onHomeClick={handleHomeClick}
          currentView={currentView}
        />
        
        <main className="py-8">
          {currentView === 'cart' ? (
            <ShoppingCart onContinueShopping={handleContinueShopping} />
          ) : (
            <ProductGrid products={products} />
          )}
        </main>
        
        <footer className="bg-gray-900 text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-400">
              © 2024 ShopCart. Built with React and Tailwind CSS.
            </p>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}

export default App;