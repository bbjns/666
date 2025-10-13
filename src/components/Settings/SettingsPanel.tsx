import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { Settings, Palette, Globe, Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const Container = styled.div<{ theme: any }>`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.large};
  padding: 2rem;
  box-shadow: ${({ theme }) => theme.shadows.medium};
  margin-bottom: 2rem;
`;

const Title = styled.h2<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 2rem;
  font-size: 1.5rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Section = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1rem;
  font-size: 1.125rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const OptionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const OptionButton = styled.button<{ theme: any; selected?: boolean }>`
  padding: 1rem;
  border: 1px solid ${({ theme, selected }) => selected ? theme.colors.primary : theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  background: ${({ theme, selected }) => selected ? `${theme.colors.primary}10` : theme.colors.background};
  color: ${({ theme, selected }) => selected ? theme.colors.primary : theme.colors.text};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
  font-weight: 500;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => `${theme.colors.primary}10`};
  }
`;

const OptionIcon = styled.div<{ theme: any }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary}20;
  color: ${({ theme }) => theme.colors.primary};
`;

const OptionLabel = styled.span<{ theme: any }>`
  font-size: 0.875rem;
  font-weight: 600;
`;

const LanguageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 0.75rem;
`;

const LanguageButton = styled.button<{ theme: any; selected?: boolean }>`
  padding: 0.75rem;
  border: 1px solid ${({ theme, selected }) => selected ? theme.colors.primary : theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  background: ${({ theme, selected }) => selected ? theme.colors.primary : theme.colors.background};
  color: ${({ theme, selected }) => selected ? 'white' : theme.colors.text};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
  font-weight: 500;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme, selected }) => selected ? theme.colors.primary : `${theme.colors.primary}10`};
  }
`;

interface SettingsPanelProps {
  theme: any;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ theme }) => {
  const { t, i18n } = useTranslation();
  const { theme: currentTheme, setTheme, availableThemes } = useTheme();

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
    localStorage.setItem('language', language);
  };

  const getThemeIcon = (themeName: string) => {
    switch (themeName) {
      case 'classic':
        return <Monitor size={20} />;
      case 'modern':
        return <Sun size={20} />;
      case 'dark':
        return <Moon size={20} />;
      default:
        return <Palette size={20} />;
    }
  };

  const getThemeName = (themeName: string) => {
    return t(`themes.${themeName}`);
  };

  return (
    <Container theme={theme}>
      <Title theme={theme}>
        <Settings size={20} />
        设置
      </Title>

      <Section>
        <SectionTitle theme={theme}>
          <Palette size={16} />
          主题设置
        </SectionTitle>
        <OptionGrid>
          {availableThemes.map((themeName) => (
            <OptionButton
              key={themeName}
              theme={theme}
              selected={currentTheme.name === themeName}
              onClick={() => setTheme(themeName)}
            >
              <OptionIcon theme={theme}>
                {getThemeIcon(themeName)}
              </OptionIcon>
              <OptionLabel theme={theme}>
                {getThemeName(themeName)}
              </OptionLabel>
            </OptionButton>
          ))}
        </OptionGrid>
      </Section>

      <Section>
        <SectionTitle theme={theme}>
          <Globe size={16} />
          语言设置
        </SectionTitle>
        <LanguageGrid>
          <LanguageButton
            theme={theme}
            selected={i18n.language === 'zh'}
            onClick={() => handleLanguageChange('zh')}
          >
            中文
          </LanguageButton>
          <LanguageButton
            theme={theme}
            selected={i18n.language === 'en'}
            onClick={() => handleLanguageChange('en')}
          >
            English
          </LanguageButton>
          <LanguageButton
            theme={theme}
            selected={i18n.language === 'ko'}
            onClick={() => handleLanguageChange('ko')}
          >
            한국어
          </LanguageButton>
        </LanguageGrid>
      </Section>
    </Container>
  );
};