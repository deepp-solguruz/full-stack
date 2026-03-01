# Shopping Cart API Documentation

## Cart Context API

The shopping cart functionality is managed through React Context API with the following methods:

### Cart State Management

#### `addItem(item)`
Adds an item to the cart or increments quantity if item already exists.

**Parameters:**
- `item` (Object): Product object with id, name, price, image, description

**Example:**
```javascript
const { addItem } = useCart();

const product = {
  id: 1,
  name: "Wireless Bluetooth Headphones",
  price: 79.99,
  image: "https://example.com/image.jpg",
  description: "Premium wireless headphones..."
};

addItem(product);
```

#### `removeItem(id)`
Removes an item completely from the cart.

**Parameters:**
- `id` (Number): Product ID to remove

**Example:**
```javascript
const { removeItem } = useCart();
removeItem(1);
```

#### `updateQuantity(id, quantity)`
Updates the quantity of a specific item in the cart.

**Parameters:**
- `id` (Number): Product ID
- `quantity` (Number): New quantity (must be > 0, otherwise item is removed)

**Example:**
```javascript
const { updateQuantity } = useCart();
updateQuantity(1, 3); // Set quantity to 3
```

#### `clearCart()`
Removes all items from the cart.

**Example:**
```javascript
const { clearCart } = useCart();
clearCart();
```

### Cart Data Access

#### `cartItems`
Array of cart items with quantities.

**Returns:**
```javascript
[
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    image: "https://example.com/image.jpg",
    description: "Premium wireless headphones...",
    quantity: 2
  }
]
```

#### `getCartTotal()`
Calculates the total price of all items in the cart.

**Returns:** Number (total price)

**Example:**
```javascript
const { getCartTotal } = useCart();
const total = getCartTotal(); // 159.98
```

#### `getCartItemsCount()`
Gets the total number of items in the cart (sum of all quantities).

**Returns:** Number (total item count)

**Example:**
```javascript
const { getCartItemsCount } = useCart();
const itemCount = getCartItemsCount(); // 2
```

## LocalStorage Integration

The cart automatically persists to localStorage with the key `'shopping-cart'`.

### Storage Format
```javascript
[
  {
    "id": 1,
    "name": "Wireless Bluetooth Headphones",
    "price": 79.99,
    "image": "https://example.com/image.jpg",
    "description": "Premium wireless headphones...",
    "quantity": 2
  }
]
```

### Error Handling
- Gracefully handles localStorage unavailability
- Falls back to in-memory storage if localStorage fails
- Validates data integrity on load

## Product Data Schema

### Product Object Structure
```javascript
{
  id: Number,           // Unique identifier
  name: String,         // Product name
  price: Number,        // Price in USD
  image: String,        // Image URL
  description: String   // Product description
}
```

### Sample Products
The application includes 8 sample products:
1. Wireless Bluetooth Headphones ($79.99)
2. Smart Fitness Watch ($199.99)
3. Portable Phone Charger ($29.99)
4. Wireless Mouse ($39.99)
5. USB-C Hub ($49.99)
6. Bluetooth Speaker ($59.99)
7. Laptop Stand ($34.99)
8. Wireless Keyboard ($69.99)

## Usage Examples

### Complete Cart Implementation
```javascript
import { useCart } from '../context/CartContext';

function ShoppingComponent() {
  const {
    cartItems,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount
  } = useCart();

  const handleAddToCart = (product) => {
    addItem(product);
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity === 0) {
      removeItem(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  return (
    <div>
      <p>Items in cart: {getCartItemsCount()}</p>
      <p>Total: ${getCartTotal().toFixed(2)}</p>
      
      {cartItems.map(item => (
        <div key={item.id}>
          <span>{item.name} - Qty: {item.quantity}</span>
          <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>
            +
          </button>
          <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>
            -
          </button>
          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}
      
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}
```

## Error Handling

### Context Usage Error
```javascript
// This will throw an error if used outside CartProvider
const { addItem } = useCart(); // Error: useCart must be used within a CartProvider
```

### LocalStorage Errors
- Automatically handled by useLocalStorage hook
- Falls back to default values if storage is unavailable
- Logs warnings for debugging purposes