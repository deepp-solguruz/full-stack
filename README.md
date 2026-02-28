# React E-commerce App with Authentication

A modern React e-commerce application with complete user authentication system, built with React, React Router, and Tailwind CSS.

## Features

- **User Authentication**
  - User registration with form validation
  - User login with JWT token storage
  - Protected routes for authenticated users
  - Automatic token refresh handling
  - Logout functionality with token cleanup

- **UI/UX**
  - Responsive design with Tailwind CSS
  - Loading states and error handling
  - Modern design system with consistent styling
  - Mobile-friendly navigation

- **Security**
  - JWT token storage in localStorage
  - Automatic token expiration handling
  - Protected route components
  - Form validation and error handling

## Tech Stack

- **Frontend**: React 18, React Router DOM 6
- **Styling**: Tailwind CSS 3
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Authentication**: JWT tokens

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.js          # Login form component
│   │   ├── RegisterForm.js       # Registration form component
│   │   └── ProtectedRoute.js     # Route protection wrapper
│   ├── common/
│   │   └── LoadingSpinner.js     # Reusable loading component
│   └── layout/
│       └── Header.js             # Navigation header
├── contexts/
│   └── AuthContext.js            # Authentication context provider
├── pages/
│   ├── Home.js                   # Landing page
│   └── Dashboard.js              # User dashboard
├── services/
│   └── authService.js            # API service for authentication
├── App.js                        # Main app component with routing
├── index.js                      # App entry point
└── index.css                     # Global styles with Tailwind
```

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- Backend API server running on port 3001 (or configure different URL)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-ecommerce-auth
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:3001/api
   ```

4. **Start the development server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Run tests**
   ```bash
   npm test
   ```

## API Documentation

The frontend expects a REST API backend with the following endpoints:

### Authentication Endpoints

#### POST `/api/auth/login`
User login endpoint

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "user@example.com"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

#### POST `/api/auth/register`
User registration endpoint

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "user@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "user@example.com"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName":"John",
    "lastName":"Doe",
    "email":"user@example.com",
    "password":"password123",
    "confirmPassword":"password123"
  }'
```

#### GET `/api/auth/me`
Get current authenticated user data

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "user": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "user@example.com"
  }
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### Error Responses

All endpoints return errors in the following format:

**Response (400/401/500):**
```json
{
  "message": "Error description",
  "errors": ["Detailed error messages"]
}
```

## Authentication Flow

1. User submits login/register form
2. App sends credentials to API
3. API returns JWT token and user data
4. Token stored in localStorage
5. User data stored in React context
6. Protected routes check authentication status
7. Token automatically included in API requests
8. On logout, token is removed from localStorage

## Styling System

The app uses a custom Tailwind CSS design system with:

- **Primary colors**: Blue palette for main actions
- **Secondary colors**: Gray palette for text and backgrounds
- **Component classes**: Reusable button, input, and form styles
- **Responsive design**: Mobile-first approach

## Components

### AuthContext
Provides authentication state and methods throughout the app:
- `user`: Current user data
- `isAuthenticated`: Authentication status
- `loading`: Loading state
- `login()`: Login method
- `register()`: Registration method
- `logout()`: Logout method

### ProtectedRoute
Wrapper component that:
- Checks authentication status
- Shows loading spinner while checking
- Redirects to login if not authenticated
- Preserves intended destination URL

### Forms
Both login and register forms include:
- Real-time validation
- Error display
- Loading states
- Responsive design
- Accessibility features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License