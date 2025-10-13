import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Mail, Lock, User, CreditCard, Smartphone } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Switch } from '../components/ui/Switch';

const AuthContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: ${props => props.theme.colors.gradient};
`;

const AuthCard = styled(Card)`
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
`;

const AuthHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    font-size: 2rem;
    font-weight: 700;
    color: ${props => props.theme.colors.text};
    margin: 0 0 0.5rem 0;
  }
  
  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.textSecondary};
    margin: 0;
  }
`;

const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const AuthToggle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const ToggleButton = styled.button<{ active: boolean }>`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: ${props => props.theme.borderRadius.medium};
  background: ${props => props.active ? props.theme.colors.primary : 'transparent'};
  color: ${props => props.active ? 'white' : props.theme.colors.textSecondary};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.active ? props.theme.colors.primary : props.theme.colors.background};
  }
`;

const PaymentSection = styled.div`
  margin-top: 1rem;
  padding: 1rem;
  background: ${props => props.theme.colors.background};
  border-radius: ${props => props.theme.borderRadius.medium};
  border: 1px solid ${props => props.theme.colors.border};
`;

const PaymentTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  margin: 0 0 1rem 0;
  text-align: center;
`;

const PaymentOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const PaymentOption = styled.button<{ selected: boolean }>`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 2px solid ${props => props.selected ? props.theme.colors.primary : props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.medium};
    background: ${props => props.selected ? `${props.theme.colors.primary}20` : 'transparent'};
  color: ${props => props.theme.colors.text};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${props => props.theme.colors.primary};
    background: ${props => props.theme.colors.primary}20;
  }
`;

const PaymentIcon = styled.div`
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.theme.colors.primary};
  color: white;
  border-radius: 50%;
`;

const PaymentInfo = styled.div`
  flex: 1;
  text-align: left;
  
  h4 {
    font-size: 0.875rem;
    font-weight: 600;
    margin: 0 0 0.25rem 0;
  }
  
  p {
    font-size: 0.75rem;
    color: ${props => props.theme.colors.textSecondary};
    margin: 0;
  }
`;

const ErrorMessage = styled.div`
  padding: 0.75rem;
  background: ${props => props.theme.colors.error}20;
  border: 1px solid ${props => props.theme.colors.error};
  border-radius: ${props => props.theme.borderRadius.medium};
  color: ${props => props.theme.colors.error};
  font-size: 0.875rem;
  text-align: center;
`;

const SuccessMessage = styled.div`
  padding: 0.75rem;
  background: ${props => props.theme.colors.success}20;
  border: 1px solid ${props => props.theme.colors.success};
  border-radius: ${props => props.theme.borderRadius.medium};
  color: ${props => props.theme.colors.success};
  font-size: 0.875rem;
  text-align: center;
`;

const LoadingOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${props => props.theme.borderRadius.large};
  color: white;
  font-weight: 600;
`;

export const Auth: React.FC = () => {
  const { t } = useTranslation();
  const { user, login, register, upgradeToMember, isLoading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [isUpgrade, setIsUpgrade] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<'usdt' | 'alipay' | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isUpgrade) {
      if (!selectedPayment) {
        setError('请选择支付方式');
        return;
      }
      
      const success = await upgradeToMember(selectedPayment);
      if (success) {
        setSuccess('会员升级成功！');
        setIsUpgrade(false);
      } else {
        setError('会员升级失败，请重试');
      }
      return;
    }

    if (!email || !password) {
      setError('请填写所有必填字段');
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError('密码确认不匹配');
      return;
    }

    const success = isLogin 
      ? await login(email, password)
      : await register(email, password);

    if (success) {
      setSuccess(isLogin ? '登录成功！' : '注册成功！');
    } else {
      setError(isLogin ? '登录失败，请检查邮箱和密码' : '注册失败，请重试');
    }
  };

  if (user && !isUpgrade) {
    return (
      <AuthContainer>
        <AuthCard>
          <AuthHeader>
            <h1>欢迎回来</h1>
            <p>{user.email}</p>
          </AuthHeader>
          
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <p style={{ color: user.isMember ? '#10b981' : '#f59e0b', fontWeight: '600' }}>
              {user.isMember ? '会员用户' : '普通用户'}
            </p>
          </div>

          {!user.isMember && (
            <Button
              variant="primary"
              onClick={() => setIsUpgrade(true)}
              fullWidth
              size="large"
            >
              <CreditCard size={20} />
              升级会员
            </Button>
          )}
        </AuthCard>
      </AuthContainer>
    );
  }

  return (
    <AuthContainer>
      <AuthCard style={{ position: 'relative' }}>
        {isLoading && (
          <LoadingOverlay>
            <div>处理中...</div>
          </LoadingOverlay>
        )}

        <AuthHeader>
          <h1>{isUpgrade ? '会员升级' : isLogin ? t('auth.login') : t('auth.register')}</h1>
          <p>{isUpgrade ? '选择支付方式升级会员' : '投机计算器 - 北辰团队'}</p>
        </AuthHeader>

        {!isUpgrade && (
          <AuthToggle>
            <ToggleButton
              active={isLogin}
              onClick={() => setIsLogin(true)}
            >
              {t('auth.login')}
            </ToggleButton>
            <ToggleButton
              active={!isLogin}
              onClick={() => setIsLogin(false)}
            >
              {t('auth.register')}
            </ToggleButton>
          </AuthToggle>
        )}

        {error && <ErrorMessage>{error}</ErrorMessage>}
        {success && <SuccessMessage>{success}</SuccessMessage>}

        {isUpgrade ? (
          <PaymentSection>
            <PaymentTitle>选择支付方式</PaymentTitle>
            <PaymentOptions>
              <PaymentOption
                selected={selectedPayment === 'usdt'}
                onClick={() => setSelectedPayment('usdt')}
              >
                <PaymentIcon>
                  <CreditCard size={16} />
                </PaymentIcon>
                <PaymentInfo>
                  <h4>USDT支付</h4>
                  <p>使用USDT进行支付</p>
                </PaymentInfo>
              </PaymentOption>
              <PaymentOption
                selected={selectedPayment === 'alipay'}
                onClick={() => setSelectedPayment('alipay')}
              >
                <PaymentIcon>
                  <Smartphone size={16} />
                </PaymentIcon>
                <PaymentInfo>
                  <h4>支付宝支付</h4>
                  <p>使用支付宝进行支付</p>
                </PaymentInfo>
              </PaymentOption>
            </PaymentOptions>
          </PaymentSection>
        ) : (
          <AuthForm onSubmit={handleSubmit}>
            <Input
              type="email"
              label={t('auth.email')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail size={16} />}
              fullWidth
              required
            />
            <Input
              type="password"
              label={t('auth.password')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock size={16} />}
              fullWidth
              required
            />
            {!isLogin && (
              <Input
                type="password"
                label={t('auth.confirmPassword')}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                leftIcon={<Lock size={16} />}
                fullWidth
                required
              />
            )}
            <Button
              type="submit"
              variant="primary"
              fullWidth
              size="large"
              loading={isLoading}
            >
              {isLogin ? t('auth.login') : t('auth.register')}
            </Button>
          </AuthForm>
        )}

        {isUpgrade && (
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <Button
              variant="outline"
              onClick={() => setIsUpgrade(false)}
              fullWidth
            >
              取消
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmit}
              fullWidth
              loading={isLoading}
            >
              确认支付
            </Button>
          </div>
        )}
      </AuthCard>
    </AuthContainer>
  );
};