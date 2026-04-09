import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { authService } from '../services';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  error: string | null;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Get initial session
    const fetchSession = async () => {
      try {
        setIsLoading(true);
        const session = await authService.getSession();
        setSession(session);
        if (session) {
          setUser(session.user);
        }
      } catch (error) {
        console.error('Error fetching session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Auth state change:', event, session);
      setSession(session);
      setUser(session?.user || null);
      setError(null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    try {
      setIsLoading(true);
      setError(null);
      await authService.signUp(email, password, name);
    } catch (error: any) {
      let errorMessage = '注册失败，请重试';
      if (error.message) {
        const errorMap: Record<string, string> = {
          'User already registered': '该邮箱已被注册',
          'Invalid email': '邮箱格式不正确',
          'Password should be at least 6 characters': '密码长度至少为 6 位',
          'Invalid password': '密码格式不正确',
        };
        errorMessage = errorMap[error.message] || errorMessage;
      }
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      setError(null);
      await authService.signIn(email, password);
    } catch (error: any) {
      let errorMessage = '登录失败，请检查邮箱和密码';
      if (error?.code === 'email_not_confirmed' || error?.message === 'Email not confirmed') {
        errorMessage =
          '请先完成邮箱验证：查收注册邮件中的确认链接（含垃圾箱），或在 Supabase 控制台手动将该用户标记为已验证。';
      } else if (error.message) {
        const errorMap: Record<string, string> = {
          'Invalid login credentials': '邮箱或密码错误',
          'User not found': '用户不存在，请先注册',
          'Invalid email': '邮箱格式不正确',
          'Invalid password': '密码格式不正确',
          'Email not confirmed': '请先完成邮箱验证后再登录。',
        };
        errorMessage = errorMap[error.message] || errorMessage;
      }
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    // 不要用 setIsLoading：会触发 Root 全屏 Loading，挡住跳转且像「没反应」
    setError(null);
    try {
      await authService.signOut();
    } catch (error: any) {
      setError(error.message || '退出失败，请重试');
    } finally {
      setSession(null);
      setUser(null);
    }
  };

  const resetPassword = async (email: string) => {
    try {
      setIsLoading(true);
      setError(null);
      await authService.resetPassword(email);
    } catch (error: any) {
      let errorMessage = '重置密码失败，请重试';
      if (error.message) {
        const errorMap: Record<string, string> = {
          'User not found': '用户不存在',
          'Invalid email': '邮箱格式不正确',
        };
        errorMessage = errorMap[error.message] || errorMessage;
      }
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    session,
    isLoading,
    error,
    signUp,
    signIn,
    signOut,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
