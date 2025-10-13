import React, { useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { Mail, Lock, Eye, EyeOff, UserPlus } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const FormContainer = styled.div<{ theme: any }>`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.large};
  padding: 2rem;
  box-shadow: ${({ theme }) => theme.shadows.large};
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
`;

const FormTitle = styled.h2<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.5rem;
  font-weight: 600;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label<{ theme: any }>`
  display: block;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
`;

const InputContainer = styled.div`
  position: relative;
`;

const Input = styled.input<{ theme: any; hasError?: boolean }>`
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  border: 1px solid ${({ theme, hasError }) => hasError ? theme.colors.error : theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: 1rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme, hasError }) => hasError ? theme.colors.error : theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme, hasError }) => hasError ? `${theme.colors.error}20` : `${theme.colors.primary}20`};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const Icon = styled.div<{ theme: any }>`
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PasswordToggle = styled.button<{ theme: any }>`
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textSecondary};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;
  border-radius: ${({ theme }) => theme.borderRadius.small};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const ErrorMessage = styled.div<{ theme: any }>`
  color: ${({ theme }) => theme.colors.error};
  font-size: 0.75rem;
  margin-top: 0.25rem;
`;

const Button = styled.button<{ theme: any; disabled?: boolean }>`
  width: 100%;
  padding: 0.75rem;
  background: ${({ theme, disabled }) => disabled ? theme.colors.textSecondary : theme.colors.gradient};
  color: white;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  font-size: 1rem;
  font-weight: 600;
  cursor: ${({ disabled }) => disabled ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
  opacity: ${({ disabled }) => disabled ? 0.6 : 1};

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }
`;

const LinkText = styled.p<{ theme: any }>`
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 1.5rem;
  font-size: 0.875rem;
`;

const Link = styled.button<{ theme: any }>`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  text-decoration: underline;
  font-size: inherit;

  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

interface RegisterFormProps {
  onSwitchToLogin: () => void;
  theme: any;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitchToLogin, theme }) => {
  const { t } = useTranslation();
  const { register, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = '请输入邮箱地址';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }

    if (!formData.password) {
      newErrors.password = '请输入密码';
    } else if (formData.password.length < 6) {
      newErrors.password = '密码至少需要6个字符';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = '请确认密码';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const success = await register(formData.email, formData.password);
    if (!success) {
      setErrors({ general: '注册失败，请稍后重试' });
    }
  };

  return (
    <FormContainer theme={theme}>
      <FormTitle theme={theme}>{t('auth.register')}</FormTitle>
      
      <form onSubmit={handleSubmit}>
        <FormGroup>
          <Label theme={theme}>{t('auth.email')}</Label>
          <InputContainer>
            <Icon theme={theme}>
              <Mail size={16} />
            </Icon>
            <Input
              theme={theme}
              type="email"
              value={formData.email}
              onChange={handleInputChange('email')}
              placeholder="请输入邮箱地址"
              hasError={!!errors.email}
            />
          </InputContainer>
          {errors.email && <ErrorMessage theme={theme}>{errors.email}</ErrorMessage>}
        </FormGroup>

        <FormGroup>
          <Label theme={theme}>{t('auth.password')}</Label>
          <InputContainer>
            <Icon theme={theme}>
              <Lock size={16} />
            </Icon>
            <Input
              theme={theme}
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleInputChange('password')}
              placeholder="请输入密码"
              hasError={!!errors.password}
            />
            <PasswordToggle
              theme={theme}
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </PasswordToggle>
          </InputContainer>
          {errors.password && <ErrorMessage theme={theme}>{errors.password}</ErrorMessage>}
        </FormGroup>

        <FormGroup>
          <Label theme={theme}>{t('auth.confirmPassword')}</Label>
          <InputContainer>
            <Icon theme={theme}>
              <Lock size={16} />
            </Icon>
            <Input
              theme={theme}
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleInputChange('confirmPassword')}
              placeholder="请再次输入密码"
              hasError={!!errors.confirmPassword}
            />
            <PasswordToggle
              theme={theme}
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </PasswordToggle>
          </InputContainer>
          {errors.confirmPassword && <ErrorMessage theme={theme}>{errors.confirmPassword}</ErrorMessage>}
        </FormGroup>

        {errors.general && (
          <ErrorMessage theme={theme} style={{ marginBottom: '1rem', textAlign: 'center' }}>
            {errors.general}
          </ErrorMessage>
        )}

        <Button theme={theme} type="submit" disabled={isLoading}>
          <UserPlus size={16} />
          {isLoading ? t('common.loading') : t('auth.register')}
        </Button>
      </form>

      <LinkText theme={theme}>
        {t('auth.hasAccount')}{' '}
        <Link theme={theme} onClick={onSwitchToLogin}>
          {t('auth.login')}
        </Link>
      </LinkText>
    </FormContainer>
  );
};