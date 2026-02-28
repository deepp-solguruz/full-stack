# Component Documentation

## Authentication Components

### AuthContext
**Location:** `src/contexts/AuthContext.js`

React Context provider that manages authentication state throughout the application.

#### Props
None (Provider component)

#### Context Value
```javascript
{
  user: Object | null,           // Current user data
  isAuthenticated: boolean,      // Authentication status
  loading: boolean,              // Loading state
  login: (email, password) => Promise,     // Login function
  register: (userData) => Promise,         // Register function
  logout: () => void,            // Logout function
}
```

#### Usage
```jsx
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }
  
  return (
    <div>
      <h1>Welcome, {user.firstName}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### LoginForm
**Location:** `src/components/auth/LoginForm.js`

Complete login form with validation and error handling.

#### Props
None

#### Features
- Email and password validation
- Loading states during submission
- Error message display
- Responsive design
- Accessibility support

#### Usage
```jsx
import LoginForm from '../components/auth/LoginForm';

function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoginForm />
    </div>
  );
}
```

### RegisterForm
**Location:** `src/components/auth/RegisterForm.js`

User registration form with comprehensive validation.

#### Props
None

#### Features
- Multi-field validation (firstName, lastName, email, password, confirmPassword)
- Real-time validation feedback
- Password strength requirements
- Loading states
- Error handling

#### Validation Rules
- First Name: Required, 2+ characters
- Last Name: Required, 2+ characters  
- Email: Valid email format, required
- Password: 6+ characters, required
- Confirm Password: Must match password

#### Usage
```jsx
import RegisterForm from '../components/auth/RegisterForm';

function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <RegisterForm />
    </div>
  );
}
```

### ProtectedRoute
**Location:** `src/components/auth/ProtectedRoute.js`

Wrapper component that protects routes requiring authentication.

#### Props
```javascript
{
  children: ReactNode,    // Components to render if authenticated
}
```

#### Behavior
- Shows loading spinner while checking authentication
- Redirects to `/login` if not authenticated
- Preserves intended destination URL
- Renders children if authenticated

#### Usage
```jsx
import ProtectedRoute from '../components/auth/ProtectedRoute';
import Dashboard from '../pages/Dashboard';

function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
    </Routes>
  );
}
```

## Common Components

### LoadingSpinner
**Location:** `src/components/common/LoadingSpinner.js`

Reusable loading spinner component.

#### Props
```javascript
{
  size?: 'sm' | 'md' | 'lg',    // Size variant (default: 'md')
  className?: string,           // Additional CSS classes
}
```

#### Usage
```jsx
import LoadingSpinner from '../components/common/LoadingSpinner';

function MyComponent() {
  const [loading, setLoading] = useState(true);
  
  if (loading) {
    return <LoadingSpinner size="lg" />;
  }
  
  return <div>Content loaded!</div>;
}
```

## Layout Components

### Header
**Location:** `src/components/layout/Header.js`

Navigation header with user authentication controls.

#### Props
None

#### Features
- Responsive navigation menu
- User dropdown with profile info
- Logout functionality
- Mobile hamburger menu
- Authentication-aware rendering

#### Usage
```jsx
import Header from '../components/layout/Header';

function Layout({ children }) {
  return (
    <div>
      <Header />
      <main>{children}</main>
    </div>
  );
}
```

## Styling System

### CSS Classes
All components use Tailwind CSS with custom utility classes defined in `src/index.css`:

#### Button Classes
```css
.btn-primary    /* Primary blue button */
.btn-secondary  /* Secondary gray button */
.btn-outline    /* Outlined button variant */
```

#### Form Classes
```css
.form-input     /* Standard input styling */
.form-label     /* Form label styling */
.form-error     /* Error message styling */
```

#### Card Classes
```css
.card          /* Standard card container */
.card-header   /* Card header section */
.card-body     /* Card body content */
```

### Color Palette
- **Primary**: Blue shades (blue-600, blue-700, blue-800)
- **Secondary**: Gray shades (gray-100 to gray-900)
- **Success**: Green-600
- **Error**: Red-600
- **Warning**: Yellow-600

### Responsive Breakpoints
- **sm**: 640px and up
- **md**: 768px and up  
- **lg**: 1024px and up
- **xl**: 1280px and up

## Testing

### AuthContext Tests
**Location:** `src/contexts/__tests__/AuthContext.test.js`

Comprehensive test suite covering:
- Authentication state management
- Login/register functionality
- Token storage and retrieval
- Error handling
- Loading states

#### Running Tests
```bash
npm test
```

#### Test Coverage
- ✅ Initial state
- ✅ Successful login
- ✅ Failed login
- ✅ User registration
- ✅ Token persistence
- ✅ Logout functionality
- ✅ Auto-login on app start