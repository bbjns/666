import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { GlobalStyles } from './styles/GlobalStyles';
import { MobileMenu } from './components/MobileMenu';
import { Calculator } from './pages/Calculator';
import { Auth } from './pages/Auth';
import { Settings } from './pages/Settings';
import { About } from './pages/About';

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
  padding-top: 4rem;
  
  @media (min-width: 769px) {
    padding-top: 0;
  }
`;

const DesktopHeader = styled.header`
  display: none;
  background: ${props => props.theme.colors.surface};
  border-bottom: 1px solid ${props => props.theme.colors.border};
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
  
  @media (min-width: 769px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
`;

const Logo = styled.div`
  h1 {
    font-size: 1.5rem;
    font-weight: 700;
    color: ${props => props.theme.colors.text};
    margin: 0;
    background: ${props => props.theme.colors.gradient};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  p {
    font-size: 0.75rem;
    color: ${props => props.theme.colors.textSecondary};
    margin: 0;
  }
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const NavLink = styled.a<{ active: boolean }>`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${props => props.active ? props.theme.colors.primary : props.theme.colors.textSecondary};
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: ${props => props.theme.borderRadius.medium};
  transition: all 0.2s ease;
  
  &:hover {
    color: ${props => props.theme.colors.primary};
    background: ${props => props.theme.colors.background};
  }
`;

const AppRoutes: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <DesktopHeader>
        <Logo>
          <h1>投机计算器</h1>
          <p>北辰团队专注量化·风险管理</p>
        </Logo>
        <DesktopNav>
          <NavLink
            href="#"
            active={location.pathname === '/calculator'}
            onClick={(e) => {
              e.preventDefault();
              navigate('/calculator');
            }}
          >
            计算器
          </NavLink>
          <NavLink
            href="#"
            active={location.pathname === '/settings'}
            onClick={(e) => {
              e.preventDefault();
              navigate('/settings');
            }}
          >
            设置
          </NavLink>
          <NavLink
            href="#"
            active={location.pathname === '/about'}
            onClick={(e) => {
              e.preventDefault();
              navigate('/about');
            }}
          >
            关于
          </NavLink>
        </DesktopNav>
      </DesktopHeader>

      <MobileMenu onNavigate={navigate} currentPath={location.pathname} />

      <MainContent>
        <Routes>
          <Route path="/" element={<Calculator />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </MainContent>
    </>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <GlobalStyles />
          <Router>
            <AppContainer>
              <AppRoutes />
              <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
              />
            </AppContainer>
          </Router>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;