'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { metaosClient, ApiError } from '@/lib/metaos-client';

interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
  /** True for admins: owners (ADMIN_EMAILS on the backend) and members given the admin role. */
  isAdmin?: boolean;
  /** True for owners listed in ADMIN_EMAILS. */
  isOwner?: boolean;
  role?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const initAuth = async () => {
      try {
        if (metaosClient.getToken()) {
          const currentUser = await metaosClient.getCurrentUser();
          setUser(currentUser);
        }
      } catch (error) {
        console.error('Failed to load user:', error);
        // Only forget the session when the server says it is invalid,
        // not when the server is briefly unreachable.
        if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
          metaosClient.setToken(null);
        }
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await metaosClient.login(email, password);
    setUser(response.user);
  };

  const signup = async (email: string, password: string, name?: string) => {
    const response = await metaosClient.signup(email, password, name);
    setUser(response.user);
  };

  const logout = async () => {
    await metaosClient.logout();
    setUser(null);
    // Redirect to home page after logout
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

/**
 * For pages that need an account: waits until the saved session has been checked,
 * then sends signed-out visitors to /login (and back here after they sign in).
 */
export function useRequireAuth() {
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!auth.loading && !auth.isAuthenticated) {
      const here = window.location.pathname + window.location.search;
      router.replace(`/login?next=${encodeURIComponent(here)}`);
    }
  }, [auth.loading, auth.isAuthenticated, router]);

  return auth;
}

/** The page to return to after signing in, from ?next=; only same-site paths are accepted. */
export function getNextPath(fallback = '/dashboard'): string {
  if (typeof window === 'undefined') return fallback;
  const next = new URLSearchParams(window.location.search).get('next');
  return next && next.startsWith('/') && !next.startsWith('//') ? next : fallback;
}
