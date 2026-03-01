import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CartProvider, useCart } from '../context/CartContext';

// Test component to interact with cart context
const TestComponent = () => {
  const { cartItems, addItem, removeItem, updateQuantity, clearCart, getCartTotal, getCartItemsCount } = useCart();

  const testProduct = {
    id: 1,
    name: 'Test Product',
    price: 10.99,
    image: 'test.jpg'
  };

  return (
    <div>
      <div data-testid="cart-count">{getCartItemsCount()}</div>
      <div data-testid="cart-total">{getCartTotal().toFixed(2)}</div>
      <div data-testid="cart-items">{cartItems.length}</div>
      
      <button onClick={() => addItem(testProduct)} data-testid="add-item">
        Add Item
      </button>
      <button onClick={() => removeItem(1)} data-testid="remove-item">
        Remove Item
      </button>
      <button onClick={() => updateQuantity(1, 3)} data-testid="update-quantity">
        Update Quantity
      </button>
      <button onClick={clearCart} data-testid="clear-cart">
        Clear Cart
      </button>
      
      {cartItems.map(item => (
        <div key={item.id} data-testid={`item-${item.id}`}>
          {item.name} - Qty: {item.quantity} - Price: ${item.price}
        </div>
      ))}
    </div>
  );
};

const renderWithCartProvider = (component) => {
  return render(
    <CartProvider>
      {component}
    </CartProvider>
  );
};

describe('CartContext', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  test('should start with empty cart', () => {
    renderWithCartProvider(<TestComponent />);
    
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0');
    expect(screen.getByTestId('cart-total')).toHaveTextContent('0.00');
    expect(screen.getByTestId('cart-items')).toHaveTextContent('0');
  });

  test('should add item to cart', () => {
    renderWithCartProvider(<TestComponent />);
    
    fireEvent.click(screen.getByTestId('add-item'));
    
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
    expect(screen.getByTestId('cart-total')).toHaveTextContent('10.99');
    expect(screen.getByTestId('cart-items')).toHaveTextContent('1');
    expect(screen.getByTestId('item-1')).toHaveTextContent('Test Product - Qty: 1 - Price: $10.99');
  });

  test('should increase quantity when adding same item', () => {
    renderWithCartProvider(<TestComponent />);
    
    fireEvent.click(screen.getByTestId('add-item'));
    fireEvent.click(screen.getByTestId('add-item'));
    
    expect(screen.getByTestId('cart-count')).toHaveTextContent('2');
    expect(screen.getByTestId('cart-total')).toHaveTextContent('21.98');
    expect(screen.getByTestId('cart-items')).toHaveTextContent('1');
    expect(screen.getByTestId('item-1')).toHaveTextContent('Test Product - Qty: 2 - Price: $10.99');
  });

  test('should remove item from cart', () => {
    renderWithCartProvider(<TestComponent />);
    
    fireEvent.click(screen.getByTestId('add-item'));
    fireEvent.click(screen.getByTestId('remove-item'));
    
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0');
    expect(screen.getByTestId('cart-total')).toHaveTextContent('0.00');
    expect(screen.getByTestId('cart-items')).toHaveTextContent('0');
  });

  test('should update item quantity', () => {
    renderWithCartProvider(<TestComponent />);
    
    fireEvent.click(screen.getByTestId('add-item'));
    fireEvent.click(screen.getByTestId('update-quantity'));
    
    expect(screen.getByTestId('cart-count')).toHaveTextContent('3');
    expect(screen.getByTestId('cart-total')).toHaveTextContent('32.97');
    expect(screen.getByTestId('item-1')).toHaveTextContent('Test Product - Qty: 3 - Price: $10.99');
  });

  test('should clear entire cart', () => {
    renderWithCartProvider(<TestComponent />);
    
    fireEvent.click(screen.getByTestId('add-item'));
    fireEvent.click(screen.getByTestId('add-item'));
    fireEvent.click(screen.getByTestId('clear-cart'));
    
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0');
    expect(screen.getByTestId('cart-total')).toHaveTextContent('0.00');
    expect(screen.getByTestId('cart-items')).toHaveTextContent('0');
  });

  test('should remove item when quantity is set to 0', () => {
    renderWithCartProvider(<TestComponent />);
    
    fireEvent.click(screen.getByTestId('add-item'));
    
    // Update quantity to 0
    const updateButton = screen.getByTestId('update-quantity');
    fireEvent.click(updateButton);
    
    // Manually trigger update to 0
    const TestComponentWithZeroUpdate = () => {
      const { cartItems, addItem, updateQuantity, getCartItemsCount } = useCart();
      
      const testProduct = {
        id: 1,
        name: 'Test Product',
        price: 10.99,
        image: 'test.jpg'
      };

      return (
        <div>
          <div data-testid="cart-count">{getCartItemsCount()}</div>
          <button onClick={() => addItem(testProduct)} data-testid="add-item">Add Item</button>
          <button onClick={() => updateQuantity(1, 0)} data-testid="update-to-zero">Update to Zero</button>
        </div>
      );
    };

    render(
      <CartProvider>
        <TestComponentWithZeroUpdate />
      </CartProvider>
    );

    fireEvent.click(screen.getByTestId('add-item'));
    fireEvent.click(screen.getByTestId('update-to-zero'));
    
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0');
  });
});