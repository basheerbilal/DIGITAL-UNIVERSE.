import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { 
  User, 
  onAuthStateChanged,
  signOut as firebaseSignOut
} from 'firebase/auth';
import { auth, signInWithGoogle as firebaseSignInWithGoogle } from '../lib/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isSigningIn: boolean;
  signInWithGoogle: () => Promise<void>;
  signInAsLocalAdmin: () => Promise<void>;
  signOut: () => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('local_dev_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser({
          ...parsed,
          getIdToken: async () => 'mock-id-token',
        } as any);
        setLoading(false);
        return;
      } catch (e) {
        console.error('Error loading dev user:', e);
      }
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    if (isSigningIn) return;
    setError(null);
    setIsSigningIn(true);
    try {
      await firebaseSignInWithGoogle();
    } catch (err: any) {
      if (err.code === 'auth/popup-closed-by-user') {
        setError('Sign-in popup was closed before completion. Please try again.');
      } else if (err.code === 'auth/cancelled-by-user') {
        setError('Sign-in was cancelled. Please try again.');
      } else if (err.code === 'auth/popup-blocked') {
        setError('Sign-in popup was blocked by your browser. Please allow popups for this site.');
      } else {
        setError('An error occurred during sign-in. Please try again later.');
      }
      console.error('Auth error:', err);
    } finally {
      setIsSigningIn(false);
    }
  };

  const signInAsLocalAdmin = async () => {
    if (isSigningIn) return;
    setError(null);
    setIsSigningIn(true);
    try {
      const mockAdmin = {
        uid: 'basheerbilal36-local-uid',
        displayName: 'Basheer Bilal',
        email: 'basheerbilal36@gmail.com',
        photoURL: 'https://images.unsplash.com/photo-1595152764051-56c89166f9a4?auto=format&fit=crop&q=80&w=200',
      };
      localStorage.setItem('local_dev_user', JSON.stringify(mockAdmin));
      setUser({
        ...mockAdmin,
        getIdToken: async () => 'mock-id-token',
      } as any);
    } catch (err: any) {
      setError('Failed to initiate bypass credentials. Please try again.');
    } finally {
      setIsSigningIn(false);
    }
  };

  const signOut = async () => {
    try {
      localStorage.removeItem('local_dev_user');
      await firebaseSignOut(auth);
      setUser(null);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, isSigningIn, signInWithGoogle, signInAsLocalAdmin, signOut, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
