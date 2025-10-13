import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calculator, User, Settings, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/Button';
import { Select } from './ui/Select';

interface MobileMenuProps {
  onNavigate: (path: string) => void;
  currentPath: string;
}

const MenuButton = styled(motion.button)`
  position: fixed;
  top: 1rem;
  left: 1rem;
  z-index: 1001;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${props => props.theme.shadows.large};
  cursor: pointer;
  
  @media (min-width: 769px) {
    display: none;
  }
`;

const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  backdrop-filter: blur(4px);
`;

const MenuPanel = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 280px;
  background: ${props => props.theme.colors.surface};
  border-right: 1px solid ${props => props.theme.colors.border};
  z-index: 1001;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  
  @media (min-width: 769px) {
    display: none;
  }
`;

const MenuHeader = styled.div`
  padding: 1rem;
  border-bottom: 1px solid ${props => props.theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const AppTitle = styled.div`
  h1 {
    font-size: 1.25rem;
    font-weight: 700;
    color: ${props => props.theme.colors.text};
    margin: 0;
  }
  
  p {
    font-size: 0.75rem;
    color: ${props => props.theme.colors.textSecondary};
    margin: 0.25rem 0 0 0;
  }
`;

const CloseButton = styled.button`
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.theme.colors.border};
  }
`;

const MenuContent = styled.div`
  flex: 1;
  padding: 1rem;
`;

const MenuSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${props => props.theme.colors.textSecondary};
  margin: 0 0 1rem 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const MenuItem = styled(motion.button)<{ active: boolean }>`
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  border: none;
  border-radius: ${props => props.theme.borderRadius.medium};
  background: ${props => props.active ? props.theme.colors.primary : 'transparent'};
  color: ${props => props.active ? 'white' : props.theme.colors.text};
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  
  &:hover {
    background: ${props => props.active ? props.theme.colors.primary : props.theme.colors.background};
  }
`;

const MenuIcon = styled.div`
  width: 1.25rem;
  height: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MenuLabel = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
`;

const SettingsGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const UserInfo = styled.div`
  padding: 1rem;
  background: ${props => props.theme.colors.background};
  border-radius: ${props => props.theme.borderRadius.medium};
  margin-bottom: 1rem;
`;

const UserEmail = styled.div`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.text};
  margin-bottom: 0.5rem;
`;

const UserStatus = styled.div<{ isMember: boolean }>`
  font-size: 0.75rem;
  color: ${props => props.isMember ? props.theme.colors.success : props.theme.colors.warning};
  font-weight: 600;
`;

export const MobileMenu: React.FC<MobileMenuProps> = ({ onNavigate, currentPath }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  const { theme, setTheme, availableThemes } = useTheme();
  const { currentLanguage, setLanguage, availableLanguages } = useLanguage();
  const { user, logout } = useAuth();

  const menuItems = [
    { path: '/calculator', label: t('menu.calculator'), icon: Calculator },
    { path: '/account', label: t('menu.account'), icon: User },
    { path: '/settings', label: t('menu.settings'), icon: Settings },
    { path: '/about', label: t('menu.about'), icon: Info }
  ];

  const handleMenuItemClick = (path: string) => {
    onNavigate(path);
    setIsOpen(false);
  };

  const themeOptions = availableThemes.map(themeName => ({
    value: themeName,
    label: t(`theme.${themeName}`)
  }));

  const languageOptions = availableLanguages.map(lang => ({
    value: lang.code,
    label: lang.name
  }));

  return (
    <>
      <MenuButton
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Menu size={20} />
      </MenuButton>

      <AnimatePresence>
        {isOpen && (
          <>
            <Overlay
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <MenuPanel
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <MenuHeader>
                <AppTitle>
                  <h1>{t('appName')}</h1>
                  <p>{t('signature')}</p>
                </AppTitle>
                <CloseButton onClick={() => setIsOpen(false)}>
                  <X size={16} />
                </CloseButton>
              </MenuHeader>

              <MenuContent>
                {user && (
                  <UserInfo>
                    <UserEmail>{user.email}</UserEmail>
                    <UserStatus isMember={user.isMember}>
                      {user.isMember ? '会员用户' : '普通用户'}
                    </UserStatus>
                  </UserInfo>
                )}

                <MenuSection>
                  <SectionTitle>导航</SectionTitle>
                  {menuItems.map((item) => (
                    <MenuItem
                      key={item.path}
                      active={currentPath === item.path}
                      onClick={() => handleMenuItemClick(item.path)}
                      whileHover={{ x: 4 }}
                    >
                      <MenuIcon>
                        <item.icon size={16} />
                      </MenuIcon>
                      <MenuLabel>{item.label}</MenuLabel>
                    </MenuItem>
                  ))}
                </MenuSection>

                <MenuSection>
                  <SectionTitle>设置</SectionTitle>
                  <SettingsGroup>
                    <Select
                      options={themeOptions}
                      value={theme.name}
                      onChange={setTheme}
                      label="主题"
                      fullWidth
                    />
                    <Select
                      options={languageOptions}
                      value={currentLanguage}
                      onChange={setLanguage}
                      label="语言"
                      fullWidth
                    />
                  </SettingsGroup>
                </MenuSection>

                {user && (
                  <MenuSection>
                    <Button
                      variant="outline"
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      fullWidth
                    >
                      退出登录
                    </Button>
                  </MenuSection>
                )}
              </MenuContent>
            </MenuPanel>
          </>
        )}
      </AnimatePresence>
    </>
  );
};