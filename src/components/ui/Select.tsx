import React from 'react';
import styled from 'styled-components';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  helperText?: string;
  placeholder?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
}

const SelectContainer = styled.div<{ fullWidth: boolean }>`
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

const SelectWrapper = styled.div<{ hasError: boolean; disabled: boolean }>`
  position: relative;
  
  select {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 2px solid ${props => props.hasError ? props.theme.colors.error : props.theme.colors.border};
    border-radius: ${props => props.theme.borderRadius.medium};
    background: ${props => props.disabled ? props.theme.colors.background : props.theme.colors.surface};
    color: ${props => props.theme.colors.text};
    font-size: 1rem;
    font-family: inherit;
    cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
    transition: all 0.2s ease;
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6,9 12,15 18,9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 0.75rem center;
    background-size: 1rem;
    padding-right: 2.5rem;
    
    &:focus {
      outline: none;
      border-color: ${props => props.theme.colors.primary};
      box-shadow: 0 0 0 3px ${props => props.theme.colors.primary}20;
    }
    
    &:disabled {
      opacity: 0.6;
    }
  }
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

export const Select: React.FC<SelectProps> = ({
  options,
  value,
  onChange,
  label,
  error,
  helperText,
  placeholder,
  fullWidth = false,
  disabled = false,
  className
}) => {
  return (
    <SelectContainer fullWidth={fullWidth} className={className}>
      {label && <Label>{label}</Label>}
      <SelectWrapper hasError={!!error} disabled={disabled}>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </SelectWrapper>
      {error && <ErrorText>{error}</ErrorText>}
      {helperText && !error && <HelperText>{helperText}</HelperText>}
    </SelectContainer>
  );
};