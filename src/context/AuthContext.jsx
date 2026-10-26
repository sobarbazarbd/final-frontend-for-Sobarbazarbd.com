"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const AuthContext = createContext();

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_AUTH_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'https://api.hetdcl.com'
).replace(/\/api\/v1\.0\/?$/, '');

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('access_token') || localStorage.getItem('access');
    if (token) {
      if (!localStorage.getItem('access_token')) {
        localStorage.setItem('access_token', token);
      }
      try {
        const response = await fetch(`${API_BASE_URL}/auth/users/me/`, {
          headers: {
            'Authorization': `JWT ${token}`,
          },
        });
        if (response.ok) {
          const resJson = await response.json();
          const userData = resJson?.data ?? resJson;
          setUser(userData);
        } else {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          localStorage.removeItem('access');
          localStorage.removeItem('refresh');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      }
    }
    setLoading(false);
  };

  const login = async (username, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/jwt/create/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Login failed');
      }

      const data = await response.json();
      const access = data?.data?.access ?? data?.access;
      const refresh = data?.data?.refresh ?? data?.refresh;

      if (access) {
        localStorage.setItem('access_token', access);
        localStorage.setItem('access', access);
      }
      if (refresh) {
        localStorage.setItem('refresh_token', refresh);
        localStorage.setItem('refresh', refresh);
      }

      await checkAuth();
      toast.success('Login successful!');
      router.push('/dashboard');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  const googleLogin = async (idToken) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1.0/customers/google-login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id_token: idToken }),
      });

      const json = await response.json().catch(() => ({}));
      if (!response.ok || json.success === false) {
        throw new Error(json?.error || json?.message || json?.detail || 'Google login failed');
      }

      const payload = json?.data || json;
      const { access, refresh, customer, is_new_user, user: googleUser } = payload;

      if (access) {
        localStorage.setItem('access_token', access);
        localStorage.setItem('access', access);
      }
      if (refresh) {
        localStorage.setItem('refresh_token', refresh);
        localStorage.setItem('refresh', refresh);
      }

      if (googleUser) {
        setUser(googleUser);
      }
      await checkAuth();

      if (customer && !customer.phone) {
        toast.success('Logged in with Google! Please add your phone number in Profile.');
        router.push('/dashboard?tab=profile');
      } else {
        toast.success('Login successful!');
        router.push('/dashboard');
      }

      return { success: true, data: payload, is_new_user };
    } catch (error) {
      toast.error(error.message || 'Network error. Please try again.');
      return { success: false, error: error.message };
    }
  };

  const register = async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const error = await response.json();
        const errorMessage = Object.values(error).flat().join(', ');
        throw new Error(errorMessage || 'Registration failed');
      }

      toast.success('Registration successful! Please login.');
      router.push('/login');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    setUser(null);
    toast.success('Logged out successfully');
    router.push('/login');
  };

  const resetPassword = async (email) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users/reset_password/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error('Failed to send reset email');
      }

      toast.success('Password reset email sent!');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  const resetPasswordConfirm = async (uid, token, new_password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users/reset_password_confirm/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ uid, token, new_password, re_new_password: new_password }),
      });

      if (!response.ok) {
        throw new Error('Failed to reset password');
      }

      toast.success('Password reset successful! Please login.');
      router.push('/login');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  const updateProfile = async (profileData) => {
    const token = localStorage.getItem('access_token') || localStorage.getItem('access');
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users/me/`, {
        method: 'PATCH',
        headers: {
          'Authorization': `JWT ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const data = await response.json();
      setUser(data.data ? data.data : data);
      toast.success('Profile updated successfully!');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      googleLogin,
      register,
      logout,
      resetPassword,
      resetPasswordConfirm,
      updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
