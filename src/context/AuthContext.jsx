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

function decodeGoogleJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

function getStoredGoogleProfile() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('google_profile');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function mergeUserWithGoogleProfile(userData) {
  const gp = getStoredGoogleProfile();
  if (!userData && !gp) return null;

  const base = userData || {};
  const customer = base.customer || {};

  const fullName =
    gp?.name ||
    customer?.name ||
    base?.name ||
    base?.username ||
    '';
  const email =
    gp?.email ||
    customer?.email ||
    base?.email ||
    '';
  const picture =
    gp?.picture ||
    customer?.profile_image ||
    base?.picture ||
    '';

  return {
    ...base,
    username: base.username || fullName || (email ? email.split('@')[0] : 'User'),
    name: fullName,
    email: email,
    picture: picture,
    customer: {
      ...customer,
      name: fullName || customer.name || '',
      email: email || customer.email || '',
      profile_image: picture || customer.profile_image || '',
      phone: (customer.phone || gp?.phone || '').trim(),
      shipping_address: customer.shipping_address || gp?.shipping_address || '',
      gender: customer.gender || '',
    },
  };
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('access_token') || localStorage.getItem('access');
    const gp = getStoredGoogleProfile();

    if (gp && !user) {
      setUser(mergeUserWithGoogleProfile(null));
    }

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
          setUser(mergeUserWithGoogleProfile(userData));
        } else if (!gp) {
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

      localStorage.removeItem('google_profile');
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
      const decoded = decodeGoogleJwt(idToken);
      if (!decoded || !decoded.sub) {
        throw new Error('Invalid Google credential');
      }

      const sub = String(decoded.sub);
      const email = decoded.email || '';
      const fullName =
        decoded.name ||
        [decoded.given_name, decoded.family_name].filter(Boolean).join(' ') ||
        (email ? email.split('@')[0] : 'Google User');
      const picture = decoded.picture || '';

      // Save Google profile (name, email, picture) and set user state IMMEDIATELY
      const googleProfile = { sub, name: fullName, email, picture };
      localStorage.setItem('google_profile', JSON.stringify(googleProfile));

      const immediateUser = mergeUserWithGoogleProfile({
        username: fullName,
        name: fullName,
        email,
        picture,
        customer: {
          name: fullName,
          email,
          profile_image: picture,
          phone: '',
          shipping_address: '',
        },
      });
      setUser(immediateUser);
      setLoading(false);

      // Immediately redirect to /dashboard so there is zero delay
      toast.success(`Welcome, ${fullName}!`);
      router.push('/dashboard');

      // Sync with backend in the background to obtain JWT access & refresh tokens
      (async () => {
        try {
          const response = await fetch(`${API_BASE_URL}/api/v1.0/customers/google-login/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_token: idToken }),
          });

          const json = await response.json().catch(() => ({}));
          if (response.ok && json.success !== false) {
            const payload = json?.data || json;
            const { access, refresh } = payload;
            if (access) {
              localStorage.setItem('access_token', access);
              localStorage.setItem('access', access);
            }
            if (refresh) {
              localStorage.setItem('refresh_token', refresh);
              localStorage.setItem('refresh', refresh);
            }
            await checkAuth();
            return;
          }

          // Fallback token creation via customer register + JWT create
          const safeName = fullName.slice(0, 20);
          const derivedPassword = `Ggl_${sub.slice(-10)}_Sb!2026`;
          const candidateUsernames = [`google_${sub}`, `google_u_${sub.slice(-12)}`];

          let access = null;
          let refresh = null;

          for (const candidateUsername of candidateUsernames) {
            const jwtRes = await fetch(`${API_BASE_URL}/auth/jwt/create/`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ username: candidateUsername, password: derivedPassword }),
            });

            if (jwtRes.ok) {
              const jwtData = await jwtRes.json().catch(() => ({}));
              access = jwtData?.data?.access ?? jwtData?.access;
              refresh = jwtData?.data?.refresh ?? jwtData?.refresh;
              if (access) break;
            }

            const regRes = await fetch(`${API_BASE_URL}/api/v1.0/customers/register/`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                username: candidateUsername,
                password: derivedPassword,
                name: safeName,
                email: email,
                phone: ' ',
                shipping_address: '',
              }),
            });

            if (regRes.ok) {
              const jwtResAfterReg = await fetch(`${API_BASE_URL}/auth/jwt/create/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: candidateUsername, password: derivedPassword }),
              });
              if (jwtResAfterReg.ok) {
                const jwtData = await jwtResAfterReg.json().catch(() => ({}));
                access = jwtData?.data?.access ?? jwtData?.access;
                refresh = jwtData?.data?.refresh ?? jwtData?.refresh;
                if (access) break;
              }
            }
          }

          if (access) {
            localStorage.setItem('access_token', access);
            localStorage.setItem('access', access);
            if (refresh) {
              localStorage.setItem('refresh_token', refresh);
              localStorage.setItem('refresh', refresh);
            }
            await checkAuth();
          }
        } catch (bgErr) {
          console.error('Background Google token sync error:', bgErr);
        }
      })();

      return { success: true, data: immediateUser };
    } catch (error) {
      toast.error(error.message || 'Google login failed');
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
    localStorage.removeItem('google_profile');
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
      const gp = getStoredGoogleProfile();
      if (gp && profileData?.customer) {
        const updatedGp = {
          ...gp,
          name: profileData.customer.name || gp.name,
          email: profileData.customer.email || gp.email,
          phone: profileData.customer.phone || gp.phone || '',
          shipping_address: profileData.customer.shipping_address || gp.shipping_address || '',
        };
        localStorage.setItem('google_profile', JSON.stringify(updatedGp));
      }

      const sanitizedPayload = profileData?.customer
        ? {
            ...profileData,
            customer: {
              ...profileData.customer,
              name: (profileData.customer.name || '').trim().slice(0, 20),
            },
          }
        : profileData;

      const response = await fetch(`${API_BASE_URL}/auth/users/me/`, {
        method: 'PATCH',
        headers: {
          'Authorization': `JWT ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sanitizedPayload),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const data = await response.json();
      setUser(mergeUserWithGoogleProfile(data.data ? data.data : data));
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
      checkAuth,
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
