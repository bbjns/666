import React from 'react';
import styled from 'styled-components';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const SwitchContainer = styled.div<{ disabled: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.disabled ? 0.6 : 1};
`;

const SwitchWrapper = styled.div<{ checked: boolean; size: string; disabled: boolean }>`
  position: relative;
  display: inline-block;
  transition: all 0.2s ease;
  
  ${props => {
    switch (props.size) {
      case 'small':
        return `
          width: 2rem;
          height: 1.25rem;
        `;
      case 'large':
        return `
          width: 3.5rem;
          height: 2rem;
        `;
      default:
        return `
          width: 2.75rem;
          height: 1.5rem;
        `;
    }
  }}
`;

const SwitchTrack = styled.div<{ checked: boolean; size: string }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${props => props.checked ? props.theme.colors.primary : props.theme.colors.border};
  border-radius: ${props => props.size === 'small' ? '0.625rem' : props.size === 'large' ? '1rem' : '0.75rem'};
  transition: all 0.2s ease;
`;

const SwitchThumb = styled.div<{ checked: boolean; size: string }>`
  position: absolute;
  top: 2px;
  left: ${props => props.checked ? 'calc(100% - 1.25rem + 2px)' : '2px'};
  width: ${props => props.size === 'small' ? '1rem' : props.size === 'large' ? '1.75rem' : '1.25rem'};
  height: ${props => props.size === 'small' ? '1rem' : props.size === 'large' ? '1.75rem' : '1.25rem'};
  background: white;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  transition: all 0.2s ease;
`;

const Label = styled.label<{ disabled: boolean }>`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${props => props.theme.colors.text};
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  user-select: none;
`;

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  label,
  disabled = false,
  size = 'medium',
  className
}) => {
  const handleClick = () => {
    if (!disabled) {
      onChange(!checked);
    }
  };

  return (
    <SwitchContainer disabled={disabled} className={className} onClick={handleClick}>
      <SwitchWrapper checked={checked} size={size} disabled={disabled}>
        <SwitchTrack checked={checked} size={size} />
        <SwitchThumb checked={checked} size={size} />
      </SwitchWrapper>
      {label && <Label disabled={disabled}>{label}</Label>}
    </SwitchContainer>
  );
};