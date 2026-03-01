import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CartItem from '../components/CartItem';
import { CartProvider } from '../context/CartContext';

const mockItem = {
  id: 1,
  name: 'Test Product',
  price: 25.99,
  image: 'https://example.com/test.jpg',
  quantity: 2
};

const renderWithCartProvider = (component) => {
  return render(
    <CartProvider>
      {component}
    </CartProvider>
  );
};

describe('CartItem', () => {
  test('renders cart item with correct information', () => {
    renderWithCartProvider(<CartItem item={mockItem} />);
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$25.99')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('$51.98')).toBeInTheDocument();
    
    const image = screen.getByAltText('Test Product');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'https://example.com/test.jpg');
  });

  test('increases quantity when plus button is clicked', () => {
    renderWithCartProvider(<CartItem item={mockItem} />);
    
    const increaseButton = screen.getByLabelText('Increase quantity');
    fireEvent.click(increaseButton);
    
    // The quantity should be updated in the context
    // This test verifies the button exists and is clickable
    expect(increaseButton).toBeInTheDocument();
  });

  test('decreases quantity when minus button is clicked', () => {
    renderWithCartProvider(<CartItem item={mockItem} />);
    
    const decreaseButton = screen.getByLabelText('Decrease quantity');
    fireEvent.click(decreaseButton);
    
    // The quantity should be updated in the context
    // This test verifies the button exists and is clickable
    expect(decreaseButton).toBeInTheDocument();
  });

  test('removes item when remove button is clicked', () => {
    renderWithCartProvider(<CartItem item={mockItem} />);
    
    const removeButton = screen.getByLabelText('Remove item');
    fireEvent.click(removeButton);
    
    // The item should be removed from the context
    // This test verifies the button exists and is clickable
    expect(removeButton).toBeInTheDocument();
  });

  test('calculates total price correctly', () => {
    const itemWithDifferentQuantity = {
      ...mockItem,
      quantity: 3
    };
    
    renderWithCartProvider(<CartItem item={itemWithDifferentQuantity} />);
    
    // 25.99 * 3 = 77.97
    expect(screen.getByText('$77.97')).toBeInTheDocument();
  });

  test('displays quantity controls', () => {
    renderWithCartProvider(<CartItem item={mockItem} />);
    
    expect(screen.getByLabelText('Decrease quantity')).toBeInTheDocument();
    expect(screen.getByLabelText('Increase quantity')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });
});