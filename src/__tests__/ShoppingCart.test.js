import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ShoppingCart from '../components/ShoppingCart';
import { CartProvider } from '../context/CartContext';

const mockOnContinueShopping = jest.fn();

const renderWithCartProvider = (component) => {
  return render(
    <CartProvider>
      {component}
    </CartProvider>
  );
};

// Mock cart with items for testing
const CartWithItems = ({ children }) => {
  const { addItem } = require('../context/CartContext').useCart();
  
  React.useEffect(() => {
    addItem({
      id: 1,
      name: 'Test Product 1',
      price: 10.99,
      image: 'test1.jpg'
    });
    addItem({
      id: 2,
      name: 'Test Product 2',
      price: 15.99,
      image: 'test2.jpg'
    });
  }, [addItem]);

  return children;
};

describe('ShoppingCart', () => {
  beforeEach(() => {
    mockOnContinueShopping.mockClear();
    localStorage.clear();
  });

  test('renders empty cart state when no items', () => {
    renderWithCartProvider(
      <ShoppingCart onContinueShopping={mockOnContinueShopping} />
    );
    
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    expect(screen.getByText('Continue Shopping')).toBeInTheDocument();
  });

  test('calls onContinueShopping when continue shopping button is clicked in empty state', () => {
    renderWithCartProvider(
      <ShoppingCart onContinueShopping={mockOnContinueShopping} />
    );
    
    fireEvent.click(screen.getByText('Continue Shopping'));
    expect(mockOnContinueShopping).toHaveBeenCalledTimes(1);
  });

  test('renders cart header with correct title', () => {
    // Create a test component that adds items to cart
    const TestCartWithItems = () => {
      const { addItem } = require('../context/CartContext').useCart();
      
      React.useEffect(() => {
        addItem({
          id: 1,
          name: 'Test Product',
          price: 10.99,
          image: 'test.jpg'
        });
      }, [addItem]);

      return <ShoppingCart onContinueShopping={mockOnContinueShopping} />;
    };

    renderWithCartProvider(<TestCartWithItems />);
    
    expect(screen.getByText('Shopping Cart')).toBeInTheDocument();
  });

  test('displays subtotal section when items are present', () => {
    const TestCartWithItems = () => {
      const { addItem } = require('../context/CartContext').useCart();
      
      React.useEffect(() => {
        addItem({
          id: 1,
          name: 'Test Product',
          price: 10.99,
          image: 'test.jpg'
        });
      }, [addItem]);

      return <ShoppingCart onContinueShopping={mockOnContinueShopping} />;
    };

    renderWithCartProvider(<TestCartWithItems />);
    
    expect(screen.getByText('Subtotal:')).toBeInTheDocument();
  });

  test('displays action buttons when items are present', () => {
    const TestCartWithItems = () => {
      const { addItem } = require('../context/CartContext').useCart();
      
      React.useEffect(() => {
        addItem({
          id: 1,
          name: 'Test Product',
          price: 10.99,
          image: 'test.jpg'
        });
      }, [addItem]);

      return <ShoppingCart onContinueShopping={mockOnContinueShopping} />;
    };

    renderWithCartProvider(<TestCartWithItems />);
    
    expect(screen.getByText('Continue Shopping')).toBeInTheDocument();
    expect(screen.getByText('Clear Cart')).toBeInTheDocument();
    expect(screen.getByText('Proceed to Checkout')).toBeInTheDocument();
  });

  test('calls onContinueShopping when continue shopping button is clicked', () => {
    const TestCartWithItems = () => {
      const { addItem } = require('../context/CartContext').useCart();
      
      React.useEffect(() => {
        addItem({
          id: 1,
          name: 'Test Product',
          price: 10.99,
          image: 'test.jpg'
        });
      }, [addItem]);

      return <ShoppingCart onContinueShopping={mockOnContinueShopping} />;
    };

    renderWithCartProvider(<TestCartWithItems />);
    
    const continueButton = screen.getAllByText('Continue Shopping')[0];
    fireEvent.click(continueButton);
    expect(mockOnContinueShopping).toHaveBeenCalledTimes(1);
  });
});