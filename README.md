# React Shopping Cart

A fully functional shopping cart application built with React and Tailwind CSS. Features include add/remove items, quantity controls, subtotal calculation, localStorage persistence, empty cart state, and comprehensive unit tests.

## Features

- ✅ Add/Remove items from cart
- ✅ Quantity controls (increase/decrease)
- ✅ Automatic subtotal calculation
- ✅ Persistent cart state with localStorage
- ✅ Empty cart state with "Continue Shopping" button
- ✅ Modern Tailwind CSS design system
- ✅ Comprehensive unit tests
- ✅ Responsive design
- ✅ Smooth animations and transitions
- ✅ Glassmorphism effects

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-shopping-cart
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner in interactive watch mode
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Testing

Run all tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm test -- --coverage --watchAll=false
```

Run specific test file:
```bash
npm test CartContext.test.js
```

### Test Coverage
The project includes comprehensive unit tests covering:
- Cart context functionality and state management
- Component rendering and user interactions
- LocalStorage persistence and error handling
- Edge cases and error scenarios
- Accessibility features

Test files:
- `src/__tests__/CartContext.test.js` - Cart state management
- `src/__tests__/CartItem.test.js` - Cart item component
- `src/__tests__/ShoppingCart.test.js` - Main cart component
- `src/__tests__/useLocalStorage.test.js` - LocalStorage hook

## Project Structure

```
src/
├── components/
│   ├── CartItem.js          # Individual cart item component
│   ├── EmptyCart.js         # Empty cart state component
│   ├── Header.js            # Navigation header
│   ├── ProductCard.js       # Product display card
│   ├── ProductGrid.js       # Products grid layout
│   └── ShoppingCart.js      # Main cart component
├── context/
│   └── CartContext.js       # Cart state management
├── data/
│   └── products.js          # Sample product data
├── hooks/
│   └── useLocalStorage.js   # localStorage custom hook
├── __tests__/
│   ├── CartContext.test.js
│   ├── CartItem.test.js
│   ├── ShoppingCart.test.js
│   └── useLocalStorage.test.js
├── App.js                   # Main app component
├── index.js                 # App entry point
└── index.css               # Global styles with Tailwind
```

## Key Components

### CartContext
Manages global cart state using React Context and useReducer. Provides:
- Add/remove items
- Update quantities
- Calculate totals
- Persist to localStorage

### ShoppingCart
Main cart interface with:
- Cart items list
- Subtotal calculation
- Action buttons (Continue Shopping, Clear Cart, Checkout)
- Empty state handling

### CartItem
Individual cart item with:
- Product information display
- Quantity controls
- Remove item functionality
- Price calculations

## Testing

Run the test suite:
```bash
npm test
```

The project includes comprehensive unit tests for:
- Cart context functionality
- Component rendering and interactions
- localStorage persistence
- Edge cases and error handling

## Design System

Built with Tailwind CSS featuring:
- Modern gradient backgrounds
- Glassmorphism effects
- Smooth animations and transitions
- Responsive design
- Accessible color contrasts
- Premium visual aesthetics

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License.