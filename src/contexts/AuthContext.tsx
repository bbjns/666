import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  isMember: boolean;
  memberExpiry?: Date;
  createdAt: Date;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  upgradeToMember: (paymentMethod: 'usdt' | 'alipay') => Promise<boolean>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 从本地存储加载用户信息
    const savedUser = localStorage.getItem('speculation-calculator-user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        // 检查会员是否过期
        if (userData.memberExpiry && new Date(userData.memberExpiry) < new Date()) {
          userData.isMember = false;
          userData.memberExpiry = null;
        }
        setUser(userData);
      } catch (error) {
        console.error('Failed to parse saved user data:', error);
        localStorage.removeItem('speculation-calculator-user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 简单的模拟验证
      if (email && password) {
        const userData: User = {
          id: Date.now().toString(),
          email,
          isMember: false,
          createdAt: new Date()
        };
        
        setUser(userData);
        localStorage.setItem('speculation-calculator-user', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 简单的模拟注册
      if (email && password) {
        const userData: User = {
          id: Date.now().toString(),
          email,
          isMember: false,
          createdAt: new Date()
        };
        
        setUser(userData);
        localStorage.setItem('speculation-calculator-user', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('speculation-calculator-user');
  };

  const upgradeToMember = async (paymentMethod: 'usdt' | 'alipay'): Promise<boolean> => {
    if (!user) return false;
    
    setIsLoading(true);
    try {
      // 模拟支付处理
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const memberExpiry = new Date();
      memberExpiry.setFullYear(memberExpiry.getFullYear() + 1); // 1年会员
      
      const updatedUser: User = {
        ...user,
        isMember: true,
        memberExpiry
      };
      
      setUser(updatedUser);
      localStorage.setItem('speculation-calculator-user', JSON.stringify(updatedUser));
      return true;
    } catch (error) {
      console.error('Member upgrade error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    upgradeToMember,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};