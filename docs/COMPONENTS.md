# Component Documentation

## Overview

This React shopping cart application is built with a modular component architecture using React Context for state management and Tailwind CSS for styling.

## Component Hierarchy

```
App
├── Header
│   └── Cart Badge
├── ProductGrid
│   └── ProductCard (multiple)
└── ShoppingCart
    ├── CartItem (multiple)
    └── EmptyCart
```

## Core Components

### App.js
Main application component that manages view state and provides routing between product grid and cart views.

**Props:** None

**State:**
- `currentView`: String ('products' | 'cart')

**Key Features:**
- View switching between products and cart
- Gradient background with glassmorphism effects
- Responsive layout

### Header.js
Navigation header with cart badge and view switching functionality.

**Props:**
- `currentView`: String - Current active view
- `onViewChange`: Function - Callback for view changes

**Features:**
- Animated cart badge with item count
- Smooth view transitions
- Responsive design
- Glassmorphism styling

**Usage:**
```jsx
<Header 
  currentView={currentView} 
  onViewChange={setCurrentView} 
/>
```

### ProductGrid.js
Container component that displays all available products in a responsive grid layout.

**Props:** None

**Features:**
- Responsive grid (1-4 columns based on screen size)
- Imports products from data/products.js
- Maps over products to render ProductCard components

### ProductCard.js
Individual product display card with add to cart functionality.

**Props:**
- `product`: Object - Product data (id, name, price, image, description)

**Features:**
- Product image with hover effects
- Price formatting
- Add to cart button with loading states
- Glassmorphism card design
- Responsive layout

**Usage:**
```jsx
<ProductCard product={productData} />
```

### ShoppingCart.js
Main cart interface displaying cart items, totals, and action buttons.

**Props:** None

**Features:**
- Cart items list rendering
- Subtotal calculation and display
- Continue Shopping button
- Clear Cart functionality
- Checkout button (placeholder)
- Empty cart state handling
- Responsive design

**State Management:**
Uses CartContext for all cart operations.

### CartItem.js
Individual cart item component with quantity controls and remove functionality.

**Props:**
- `item`: Object - Cart item with quantity

**Features:**
- Product information display
- Quantity increment/decrement buttons
- Remove item button
- Price calculations (item total)
- Smooth animations
- Input validation for quantity changes

**Usage:**
```jsx
<CartItem item={cartItemData} />
```

### EmptyCart.js
Empty state component displayed when cart has no items.

**Props:**
- `onContinueShopping`: Function - Callback to switch to products view

**Features:**
- Empty state illustration
- Continue Shopping call-to-action
- Encouraging messaging
- Consistent styling with app theme

**Usage:**
```jsx
<EmptyCart onContinueShopping={() => setCurrentView('products')} />
```

## Custom Hooks

### useLocalStorage.js
Custom hook for localStorage persistence with error handling.

**Parameters:**
- `key`: String - localStorage key
- `initialValue`: Any - Default value if no stored value exists

**Returns:**
- `[storedValue, setValue]`: Array - Current value and setter function

**Features:**
- Automatic JSON serialization/deserialization
- Error handling for localStorage unavailability
- SSR compatibility
- Type preservation

**Usage:**
```jsx
const [cartItems, setCartItems] = useLocalStorage('shopping-cart', []);
```

## Context Providers

### CartContext.js
Global state management for cart functionality using React Context and useReducer.

**Provides:**
- `cartItems`: Array - Current cart items
- `addItem(item)`: Function - Add item to cart
- `removeItem(id)`: Function - Remove item from cart
- `updateQuantity(id, quantity)`: Function - Update item quantity
- `clearCart()`: Function - Clear all items
- `getCartTotal()`: Function - Calculate total price
- `getCartItemsCount()`: Function - Get total item count

**Usage:**
```jsx
// Wrap app with provider
<CartProvider>
  <App />
</CartProvider>

// Use in components
const { cartItems, addItem } = useCart();
```

## Styling System

### Tailwind CSS Classes
The application uses a consistent design system with:

**Colors:**
- Primary: Blue gradients (`from-blue-600 to-purple-600`)
- Secondary: Gray scales (`gray-100` to `gray-900`)
- Accent: Green for success states (`green-600`)
- Danger: Red for remove actions (`red-600`)

**Effects:**
- Glassmorphism: `backdrop-blur-sm bg-white/10`
- Shadows: `shadow-lg`, `shadow-xl`
- Gradients: `bg-gradient-to-r`
- Transitions: `transition-all duration-300`

**Responsive Breakpoints:**
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up

### Custom CSS Classes
Additional styles defined in `src/index.css`:

```css
.glass-card {
  @apply backdrop-blur-sm bg-white/10 border border-white/20;
}

.btn-primary {
  @apply bg-gradient-to-r from-blue-600 to-purple-600 text-white;
}

.btn-secondary {
  @apply bg-white/20 backdrop-blur-sm border border-white/30;
}
```

## Component Props Interface

### Product Object
```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}
```

### Cart Item Object
```typescript
interface CartItem extends Product {
  quantity: number;
}
```

## Testing Components

All components include comprehensive unit tests covering:
- Rendering with different props
- User interactions (clicks, input changes)
- State changes and side effects
- Error handling
- Accessibility features

**Test Files:**
- `__tests__/CartContext.test.js`
- `__tests__/CartItem.test.js`
- `__tests__/ShoppingCart.test.js`
- `__tests__/useLocalStorage.test.js`

## Performance Considerations

### Optimization Techniques Used:
1. **React.memo**: Prevent unnecessary re-renders
2. **useCallback**: Memoize event handlers
3. **Efficient state updates**: Using useReducer for complex state
4. **Lazy loading**: Images load on demand
5. **Minimal re-renders**: Optimized context structure

### Bundle Size Optimizations:
- Tree-shaking with ES6 modules
- Tailwind CSS purging unused styles
- Optimized images from Unsplash
- Minimal external dependencies

## Accessibility Features

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance
- Focus management