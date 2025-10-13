import React, { forwardRef } from 'react';
import styled from 'styled-components';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const InputContainer = styled.div<{ fullWidth: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: ${props => props.fullWidth ? '100%' : 'auto'};
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
`;

const InputWrapper = styled.div<{ hasError: boolean; hasLeftIcon: boolean; hasRightIcon: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  
  input {
    width: 100%;
    padding: 0.75rem ${props => props.hasRightIcon ? '2.5rem' : '1rem'} 0.75rem ${props => props.hasLeftIcon ? '2.5rem' : '1rem'};
    border: 2px solid ${props => props.hasError ? props.theme.colors.error : props.theme.colors.border};
    border-radius: ${props => props.theme.borderRadius.medium};
    background: ${props => props.theme.colors.surface};
    color: ${props => props.theme.colors.text};
    font-size: 1rem;
    font-family: inherit;
    transition: all 0.2s ease;
    
    &:focus {
      outline: none;
      border-color: ${props => props.theme.colors.primary};
      box-shadow: 0 0 0 3px ${props => props.theme.colors.primary}20;
    }
    
    &::placeholder {
      color: ${props => props.theme.colors.textSecondary};
    }
    
    &:disabled {
      background: ${props => props.theme.colors.background};
      color: ${props => props.theme.colors.textSecondary};
      cursor: not-allowed;
    }
  }
`;

const IconWrapper = styled.div<{ position: 'left' | 'right' }>`
  position: absolute;
  ${props => props.position}: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.theme.colors.textSecondary};
  pointer-events: none;
`;

const ErrorText = styled.span`
  font-size: 0.75rem;
  color: ${props => props.theme.colors.error};
  font-weight: 500;
`;

const HelperText = styled.span`
  font-size: 0.75rem;
  color: ${props => props.theme.colors.textSecondary};
`;

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  ...props
}, ref) => {
  return (
    <InputContainer fullWidth={fullWidth} className={className}>
      {label && <Label>{label}</Label>}
      <InputWrapper
        hasError={!!error}
        hasLeftIcon={!!leftIcon}
        hasRightIcon={!!rightIcon}
      >
        {leftIcon && <IconWrapper position="left">{leftIcon}</IconWrapper>}
        <input ref={ref} {...props} />
        {rightIcon && <IconWrapper position="right">{rightIcon}</IconWrapper>}
      </InputWrapper>
      {error && <ErrorText>{error}</ErrorText>}
      {helperText && !error && <HelperText>{helperText}</HelperText>}
    </InputContainer>
  );
});