import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Card } from '../components/ui/Card';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { Switch } from '../components/ui/Switch';

const SettingsContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const SettingsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin: 0;
`;

const SettingItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.medium};
`;

const SettingInfo = styled.div`
  flex: 1;
  
  h3 {
    font-size: 1rem;
    font-weight: 600;
    color: ${props => props.theme.colors.text};
    margin: 0 0 0.25rem 0;
  }
  
  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.textSecondary};
    margin: 0;
  }
`;

const SettingControl = styled.div`
  min-width: 200px;
`;

const UserInfo = styled.div`
  padding: 1rem;
  background: ${props => props.theme.colors.background};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.medium};
  
  h3 {
    font-size: 1rem;
    font-weight: 600;
    color: ${props => props.theme.colors.text};
    margin: 0 0 0.5rem 0;
  }
  
  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.textSecondary};
    margin: 0 0 0.25rem 0;
  }
  
  .status {
    font-weight: 600;
    color: ${props => props.theme.colors.success};
  }
`;

export const Settings: React.FC = () => {
  const { t } = useTranslation();
  const { theme, setTheme, availableThemes } = useTheme();
  const { currentLanguage, setLanguage, availableLanguages } = useLanguage();
  const { user, logout } = useAuth();

  const themeOptions = availableThemes.map(themeName => ({
    value: themeName,
    label: t(`theme.${themeName}`)
  }));

  const languageOptions = availableLanguages.map(lang => ({
    value: lang.code,
    label: lang.name
  }));

  return (
    <SettingsContainer>
      <SettingsSection>
        <SectionTitle>用户信息</SectionTitle>
        {user ? (
          <UserInfo>
            <h3>账户信息</h3>
            <p>邮箱: {user.email}</p>
            <p>注册时间: {user.createdAt.toLocaleDateString()}</p>
            <p className="status">
              状态: {user.isMember ? '会员用户' : '普通用户'}
            </p>
            {user.memberExpiry && (
              <p>会员到期: {user.memberExpiry.toLocaleDateString()}</p>
            )}
          </UserInfo>
        ) : (
          <Card>
            <p>请先登录以查看用户信息</p>
          </Card>
        )}
      </SettingsSection>

      <SettingsSection>
        <SectionTitle>外观设置</SectionTitle>
        
        <SettingItem>
          <SettingInfo>
            <h3>主题</h3>
            <p>选择您喜欢的主题颜色</p>
          </SettingInfo>
          <SettingControl>
            <Select
              options={themeOptions}
              value={theme.name}
              onChange={setTheme}
              fullWidth
            />
          </SettingControl>
        </SettingItem>

        <SettingItem>
          <SettingInfo>
            <h3>语言</h3>
            <p>选择界面显示语言</p>
          </SettingInfo>
          <SettingControl>
            <Select
              options={languageOptions}
              value={currentLanguage}
              onChange={setLanguage}
              fullWidth
            />
          </SettingControl>
        </SettingItem>
      </SettingsSection>

      <SettingsSection>
        <SectionTitle>计算器设置</SectionTitle>
        
        <SettingItem>
          <SettingInfo>
            <h3>默认杠杆</h3>
            <p>设置计算器的默认杠杆倍数</p>
          </SettingInfo>
          <SettingControl>
            <Select
              options={[
                { value: '5', label: '5x' },
                { value: '10', label: '10x' },
                { value: '20', label: '20x' },
                { value: '50', label: '50x' },
                { value: '100', label: '100x' }
              ]}
              value="10"
              onChange={() => {}}
              fullWidth
            />
          </SettingControl>
        </SettingItem>

        <SettingItem>
          <SettingInfo>
            <h3>默认风险占比</h3>
            <p>设置计算器的默认风险占比</p>
          </SettingInfo>
          <SettingControl>
            <Select
              options={[
                { value: '1', label: '1%' },
                { value: '2', label: '2%' },
                { value: '5', label: '5%' },
                { value: '10', label: '10%' },
                { value: '20', label: '20%' }
              ]}
              value="5"
              onChange={() => {}}
              fullWidth
            />
          </SettingControl>
        </SettingItem>

        <SettingItem>
          <SettingInfo>
            <h3>自动保存计算结果</h3>
            <p>自动保存最近的计算结果</p>
          </SettingInfo>
          <SettingControl>
            <Switch
              checked={true}
              onChange={() => {}}
            />
          </SettingControl>
        </SettingItem>
      </SettingsSection>

      <SettingsSection>
        <SectionTitle>数据管理</SectionTitle>
        
        <SettingItem>
          <SettingInfo>
            <h3>导出数据</h3>
            <p>导出您的计算历史记录</p>
          </SettingInfo>
          <SettingControl>
            <Button variant="outline" size="small">
              导出
            </Button>
          </SettingControl>
        </SettingItem>

        <SettingItem>
          <SettingInfo>
            <h3>清除数据</h3>
            <p>清除所有本地存储的数据</p>
          </SettingInfo>
          <SettingControl>
            <Button variant="outline" size="small">
              清除
            </Button>
          </SettingControl>
        </SettingItem>
      </SettingsSection>

      {user && (
        <SettingsSection>
          <SectionTitle>账户操作</SectionTitle>
          
          <SettingItem>
            <SettingInfo>
              <h3>退出登录</h3>
              <p>退出当前账户</p>
            </SettingInfo>
            <SettingControl>
              <Button variant="outline" onClick={logout}>
                退出登录
              </Button>
            </SettingControl>
          </SettingItem>
        </SettingsSection>
      )}

      <SettingsSection>
        <SectionTitle>关于</SectionTitle>
        
        <Card>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 1rem 0' }}>投机计算器</h3>
            <p style={{ margin: '0 0 0.5rem 0' }}>版本 1.0.0</p>
            <p style={{ margin: '0 0 1rem 0', color: '#6b7280' }}>
              北辰团队专注量化·风险管理
            </p>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              专业的量化交易计算工具，帮助您进行精确的风险管理和收益计算
            </p>
          </div>
        </Card>
      </SettingsSection>
    </SettingsContainer>
  );
};