# Database Schema Documentation

## Overview
This document outlines the expected database schema for the React e-commerce authentication system. The frontend expects specific data structures from the backend API.

## User Schema

### Users Table
The main user entity for authentication and profile management.

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  email_verified BOOLEAN DEFAULT false,
  last_login TIMESTAMP
);
```

#### Field Descriptions
- `id`: Unique identifier (auto-increment)
- `first_name`: User's first name (required, 2-50 characters)
- `last_name`: User's last name (required, 2-50 characters)
- `email`: Unique email address (required, valid email format)
- `password_hash`: Bcrypt hashed password (never store plain text)
- `created_at`: Account creation timestamp
- `updated_at`: Last profile update timestamp
- `is_active`: Account status (for soft deletion)
- `email_verified`: Email verification status
- `last_login`: Last successful login timestamp

#### Indexes
```sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_active ON users(is_active);
CREATE INDEX idx_users_created_at ON users(created_at);
```

## JWT Tokens Schema (Optional)

### Refresh Tokens Table
For managing JWT refresh tokens (if implementing refresh token rotation).

```sql
CREATE TABLE refresh_tokens (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  token_hash VARCHAR(255) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_revoked BOOLEAN DEFAULT false
);
```

#### Field Descriptions
- `id`: Unique identifier
- `user_id`: Foreign key to users table
- `token_hash`: Hashed refresh token
- `expires_at`: Token expiration time
- `created_at`: Token creation time
- `is_revoked`: Token revocation status

#### Indexes
```sql
CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_tokens_expires_at ON refresh_tokens(expires_at);
```

## Data Models

### User Model (Backend Response)
The frontend expects user data in this format:

```javascript
{
  id: number,
  firstName: string,
  lastName: string,
  email: string,
  createdAt?: string,    // ISO 8601 format
  lastLogin?: string,    // ISO 8601 format
  isActive?: boolean,
  emailVerified?: boolean
}
```

### Authentication Response
Login/Register API responses should follow this structure:

```javascript
{
  token: string,         // JWT access token
  user: {
    id: number,
    firstName: string,
    lastName: string,
    email: string
  },
  refreshToken?: string  // Optional refresh token
}
```

## Database Constraints

### Validation Rules
- **Email**: Must be unique, valid email format
- **Password**: Minimum 6 characters (enforced in frontend)
- **Names**: 2-50 characters, no special characters except hyphens/apostrophes
- **Timestamps**: UTC timezone recommended

### Security Considerations
- Always hash passwords using bcrypt (cost factor 12+)
- Use parameterized queries to prevent SQL injection
- Implement rate limiting on authentication endpoints
- Consider email verification for new accounts
- Log authentication attempts for security monitoring

## Sample Data

### Development Seed Data
```sql
INSERT INTO users (first_name, last_name, email, password_hash) VALUES
('John', 'Doe', 'john@example.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6uk6L7Q1NO'),
('Jane', 'Smith', 'jane@example.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6uk6L7Q1NO'),
('Admin', 'User', 'admin@example.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6uk6L7Q1NO');
```

*Note: These are example hashed passwords for "password123"*

## Migration Scripts

### Initial Migration
```sql
-- Create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  email_verified BOOLEAN DEFAULT false,
  last_login TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_active ON users(is_active);
CREATE INDEX idx_users_created_at ON users(created_at);

-- Create refresh tokens table (optional)
CREATE TABLE refresh_tokens (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  token_hash VARCHAR(255) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_revoked BOOLEAN DEFAULT false
);

-- Create refresh token indexes
CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_tokens_expires_at ON refresh_tokens(expires_at);
```

## Database Queries

### Common Queries Used by Backend

#### User Registration
```sql
INSERT INTO users (first_name, last_name, email, password_hash)
VALUES ($1, $2, $3, $4)
RETURNING id, first_name, last_name, email, created_at;
```

#### User Login
```sql
SELECT id, first_name, last_name, email, password_hash, is_active
FROM users
WHERE email = $1 AND is_active = true;
```

#### Get User by ID
```sql
SELECT id, first_name, last_name, email, created_at, last_login, email_verified
FROM users
WHERE id = $1 AND is_active = true;
```

#### Update Last Login
```sql
UPDATE users
SET last_login = CURRENT_TIMESTAMP
WHERE id = $1;
```

## Performance Considerations

- Index frequently queried columns (email, user_id)
- Use connection pooling for database connections
- Consider read replicas for high-traffic applications
- Implement proper pagination for user lists
- Monitor slow queries and optimize as needed

## Backup Strategy

- Daily automated backups
- Point-in-time recovery capability
- Test backup restoration regularly
- Encrypt backups containing user data
- Retain backups according to compliance requirements