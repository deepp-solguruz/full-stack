import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import { AuthProvider, useAuth } from '../AuthContext';
import { authService } from '../../services/authService';

// Mock the authService
jest.mock('../../services/authService');

// Test component to access auth context
const TestComponent = () => {
  const { user, loading, isAuthenticated, login, register, logout } = useAuth();
  
  return (
    <div>
      <div data-testid="loading">{loading.toString()}</div>
      <div data-testid="authenticated">{isAuthenticated.toString()}</div>
      <div data-testid="user">{user ? JSON.stringify(user) : 'null'}</div>
      <button onClick={() => login('test@example.com', 'password')}>Login</button>
      <button onClick={() => register({ email: 'test@example.com', password: 'password' })}>Register</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Clear localStorage
    localStorage.clear();
  });

  describe('useAuth hook', () => {
    it('should throw error when used outside AuthProvider', () => {
      // Suppress console.error for this test
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      
      expect(() => {
        render(<TestComponent />);
      }).toThrow('useAuth must be used within an AuthProvider');
      
      consoleSpy.mockRestore();
    });
  });

  describe('AuthProvider', () => {
    it('should initialize with loading state', () => {
      authService.getToken.mockReturnValue(null);
      
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      expect(screen.getByTestId('loading')).toHaveTextContent('true');
      expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
      expect(screen.getByTestId('user')).toHaveTextContent('null');
    });

    it('should initialize with existing token and user data', async () => {
      const mockUser = { id: 1, email: 'test@example.com', name: 'Test User' };
      authService.getToken.mockReturnValue('mock-token');
      authService.getCurrentUser.mockResolvedValue(mockUser);

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('false');
      });

      expect(screen.getByTestId('authenticated')).toHaveTextContent('true');
      expect(screen.getByTestId('user')).toHaveTextContent(JSON.stringify(mockUser));
    });

    it('should handle auth initialization error', async () => {
      authService.getToken.mockReturnValue('invalid-token');
      authService.getCurrentUser.mockRejectedValue(new Error('Invalid token'));
      authService.removeToken.mockImplementation(() => {});

      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('false');
      });

      expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
      expect(screen.getByTestId('user')).toHaveTextContent('null');
      expect(authService.removeToken).toHaveBeenCalled();
      expect(consoleSpy).toHaveBeenCalledWith('Auth initialization error:', expect.any(Error));

      consoleSpy.mockRestore();
    });

    it('should handle successful login', async () => {
      const mockUser = { id: 1, email: 'test@example.com', name: 'Test User' };
      const mockResponse = { user: mockUser, token: 'new-token' };
      
      authService.getToken.mockReturnValue(null);
      authService.login.mockResolvedValue(mockResponse);

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Wait for initial loading to complete
      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('false');
      });

      // Perform login
      await act(async () => {
        screen.getByText('Login').click();
      });

      await waitFor(() => {
        expect(screen.getByTestId('authenticated')).toHaveTextContent('true');
      });

      expect(screen.getByTestId('user')).toHaveTextContent(JSON.stringify(mockUser));
      expect(authService.login).toHaveBeenCalledWith('test@example.com', 'password');
    });

    it('should handle login error', async () => {
      authService.getToken.mockReturnValue(null);
      authService.login.mockRejectedValue(new Error('Login failed'));

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Wait for initial loading to complete
      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('false');
      });

      // Attempt login and expect error to be thrown
      await expect(async () => {
        await act(async () => {
          screen.getByText('Login').click();
        });
      }).rejects.toThrow('Login failed');

      expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
      expect(screen.getByTestId('user')).toHaveTextContent('null');
    });

    it('should handle successful registration', async () => {
      const mockUser = { id: 1, email: 'test@example.com', name: 'Test User' };
      const mockResponse = { user: mockUser, token: 'new-token' };
      
      authService.getToken.mockReturnValue(null);
      authService.register.mockResolvedValue(mockResponse);

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Wait for initial loading to complete
      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('false');
      });

      // Perform registration
      await act(async () => {
        screen.getByText('Register').click();
      });

      await waitFor(() => {
        expect(screen.getByTestId('authenticated')).toHaveTextContent('true');
      });

      expect(screen.getByTestId('user')).toHaveTextContent(JSON.stringify(mockUser));
      expect(authService.register).toHaveBeenCalledWith({ email: 'test@example.com', password: 'password' });
    });

    it('should handle registration error', async () => {
      authService.getToken.mockReturnValue(null);
      authService.register.mockRejectedValue(new Error('Registration failed'));

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Wait for initial loading to complete
      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('false');
      });

      // Attempt registration and expect error to be thrown
      await expect(async () => {
        await act(async () => {
          screen.getByText('Register').click();
        });
      }).rejects.toThrow('Registration failed');

      expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
      expect(screen.getByTestId('user')).toHaveTextContent('null');
    });

    it('should handle logout', async () => {
      const mockUser = { id: 1, email: 'test@example.com', name: 'Test User' };
      authService.getToken.mockReturnValue('mock-token');
      authService.getCurrentUser.mockResolvedValue(mockUser);
      authService.logout.mockImplementation(() => {});

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Wait for initialization
      await waitFor(() => {
        expect(screen.getByTestId('authenticated')).toHaveTextContent('true');
      });

      // Perform logout
      act(() => {
        screen.getByText('Logout').click();
      });

      expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
      expect(screen.getByTestId('user')).toHaveTextContent('null');
      expect(authService.logout).toHaveBeenCalled();
    });
  });
});