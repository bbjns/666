import React, { useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { Menu, X, User, Settings, LogOut } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';

const HeaderContainer = styled.header<{ theme: any }>`
  background: ${({ theme }) => theme.colors.gradient};
  color: white;
  padding: 1rem 1.5rem;
  box-shadow: ${({ theme }) => theme.shadows.medium};
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
`;

const Logo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const AppTitle = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  line-height: 1.2;
`;

const AppSubtitle = styled.p`
  font-size: 0.75rem;
  opacity: 0.9;
  margin: 0;
  font-weight: 300;
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const MenuButton = styled.button<{ theme: any }>`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.5rem;
  border-radius: ${({ theme }) => theme.borderRadius.small};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  @media (min-width: 769px) {
    display: none;
  }
`;

const UserButton = styled.button<{ theme: any }>`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.5rem;
  border-radius: ${({ theme }) => theme.borderRadius.small};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const MobileMenu = styled.div<{ isOpen: boolean; theme: any }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${({ theme }) => theme.colors.surface};
  z-index: 2000;
  transform: ${({ isOpen }) => isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  transition: transform 0.3s ease;
  padding: 1rem;
  display: flex;
  flex-direction: column;

  @media (min-width: 769px) {
    display: none;
  }
`;

const MobileMenuHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const MobileMenuContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const MenuItem = styled.button<{ theme: any }>`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  padding: 1rem;
  text-align: left;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1rem;
  transition: background-color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.background};
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  padding: 0.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`;

interface HeaderProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle, isMenuOpen }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <>
      <HeaderContainer theme={theme}>
        <HeaderContent>
          <Logo>
            <AppTitle>{t('app.title')}</AppTitle>
            <AppSubtitle>{t('app.subtitle')}</AppSubtitle>
          </Logo>
          
          <HeaderActions>
            <UserButton theme={theme} onClick={() => setShowUserMenu(!showUserMenu)}>
              <User size={20} />
            </UserButton>
            <MenuButton theme={theme} onClick={onMenuToggle}>
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </MenuButton>
          </HeaderActions>
        </HeaderContent>
      </HeaderContainer>

      <MobileMenu isOpen={isMenuOpen} theme={theme}>
        <MobileMenuHeader>
          <div>
            <AppTitle style={{ color: theme.colors.text }}>{t('app.title')}</AppTitle>
            <AppSubtitle style={{ color: theme.colors.textSecondary }}>{t('app.subtitle')}</AppSubtitle>
          </div>
          <CloseButton onClick={onMenuToggle}>
            <X size={24} />
          </CloseButton>
        </MobileMenuHeader>
        
        <MobileMenuContent>
          <MenuItem theme={theme} onClick={() => window.location.href = '/settings'}>
            <Settings size={20} />
            {t('navigation.settings')}
          </MenuItem>
          {user ? (
            <>
              <MenuItem theme={theme} onClick={() => window.location.href = '/profile'}>
                <User size={20} />
                {t('navigation.profile')}
              </MenuItem>
              <MenuItem theme={theme} onClick={handleLogout}>
                <LogOut size={20} />
                {t('navigation.logout')}
              </MenuItem>
            </>
          ) : (
            <MenuItem theme={theme} onClick={() => window.location.href = '/auth'}>
              <User size={20} />
              {t('navigation.profile')}
            </MenuItem>
          )}
        </MobileMenuContent>
      </MobileMenu>
    </>
  );
};