import React, { useState, useEffect } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

import { GlobalStyles } from './styles/GlobalStyles';
import { ThemeProvider as CustomThemeProvider, useTheme } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/Layout/Header';
import { CalculatorForm } from './components/Calculator/CalculatorForm';
import { CalculatorResults } from './components/Calculator/CalculatorResults';
import { LoginForm } from './components/Auth/LoginForm';
import { RegisterForm } from './components/Auth/RegisterForm';
import { MembershipCenter } from './components/Membership/MembershipCenter';
import { SettingsPanel } from './components/Settings/SettingsPanel';
import { CalculatorInputs, CalculatorEngine } from './utils/calculations';

import './i18n';

const AppContainer = styled.div<{ theme: any }>`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  transition: background-color 0.3s ease, color 0.3s ease;
`;

const MainContent = styled.main`
  flex: 1;
  padding: 2rem 1rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
`;

const AuthContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 80px);
  padding: 2rem 1rem;
`;

const CalculatorPage: React.FC = () => {
  const { theme } = useTheme();
  const [inputs, setInputs] = useState<CalculatorInputs>({
    accountFunds: 10000,
    leverage: 10,
    direction: 'long',
    entryPrice: 50000,
    riskRatio: 2,
    feeEstimate: 0.1
  });
  const [results, setResults] = useState<any>(null);

  const handleInputChange = (field: keyof CalculatorInputs, value: any) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCalculate = () => {
    try {
      const calculationResults = CalculatorEngine.calculateAll(inputs);
      setResults(calculationResults);
    } catch (error) {
      console.error('Calculation error:', error);
      // 这里可以添加错误提示
    }
  };

  const handleReset = () => {
    setInputs({
      accountFunds: 10000,
      leverage: 10,
      direction: 'long',
      entryPrice: 50000,
      riskRatio: 2,
      feeEstimate: 0.1
    });
    setResults(null);
  };

  return (
    <>
      <CalculatorForm
        inputs={inputs}
        onInputChange={handleInputChange}
        onCalculate={handleCalculate}
        onReset={handleReset}
        theme={theme}
      />
      {results && <CalculatorResults results={results} theme={theme} />}
    </>
  );
};

const AuthPage: React.FC = () => {
  const { theme } = useTheme();
  const [isLogin, setIsLogin] = useState(true);

  return (
    <AuthContainer>
      {isLogin ? (
        <LoginForm onSwitchToRegister={() => setIsLogin(false)} theme={theme} />
      ) : (
        <RegisterForm onSwitchToLogin={() => setIsLogin(true)} theme={theme} />
      )}
    </AuthContainer>
  );
};

const ProfilePage: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <>
      <MembershipCenter theme={theme} />
    </>
  );
};

const SettingsPage: React.FC = () => {
  const { theme } = useTheme();

  return (
    <>
      <SettingsPanel theme={theme} />
    </>
  );
};

const AppContent: React.FC = () => {
  const { theme } = useTheme();
  const { user, isLoading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // 关闭移动端菜单当屏幕尺寸变化时
    const handleResize = () => {
      if (window.innerWidth >= 769) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isLoading) {
    return (
      <AppContainer theme={theme}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          fontSize: '1.2rem'
        }}>
          加载中...
        </div>
      </AppContainer>
    );
  }

  return (
    <AppContainer theme={theme}>
      <Header onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />
      <MainContent>
        <Routes>
          <Route path="/" element={<CalculatorPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainContent>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: theme.colors.surface,
            color: theme.colors.text,
            border: `1px solid ${theme.colors.border}`,
          },
        }}
      />
    </AppContainer>
  );
};

const App: React.FC = () => {
  return (
    <CustomThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </CustomThemeProvider>
  );
};

export default App;