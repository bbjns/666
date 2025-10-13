import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  padding?: 'small' | 'medium' | 'large';
  hover?: boolean;
  className?: string;
  onClick?: () => void;
}

const StyledCard = styled(motion.div)<{
  padding: string;
  hover: boolean;
  clickable: boolean;
}>`
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.large};
  box-shadow: ${props => props.theme.shadows.medium};
  overflow: hidden;
  cursor: ${props => props.clickable ? 'pointer' : 'default'};
  transition: all 0.2s ease;
  
  ${props => {
    switch (props.padding) {
      case 'small':
        return 'padding: 1rem;';
      case 'large':
        return 'padding: 2rem;';
      default:
        return 'padding: 1.5rem;';
    }
  }}
  
  ${props => props.hover && `
    &:hover {
      transform: translateY(-4px);
      box-shadow: ${props.theme.shadows.large};
      border-color: ${props.theme.colors.primary};
    }
  `}
`;

const CardHeader = styled.div`
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${props => props.theme.colors.border};
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin: 0;
`;

const CardSubtitle = styled.p`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.textSecondary};
  margin: 0.25rem 0 0 0;
`;

const CardContent = styled.div`
  color: ${props => props.theme.colors.text};
`;

export const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  padding = 'medium',
  hover = false,
  className,
  onClick
}) => {
  return (
    <StyledCard
      padding={padding}
      hover={hover}
      clickable={!!onClick}
      className={className}
      onClick={onClick}
      whileHover={hover ? { scale: 1.02 } : undefined}
      whileTap={onClick ? { scale: 0.98 } : undefined}
    >
      {(title || subtitle) && (
        <CardHeader>
          {title && <CardTitle>{title}</CardTitle>}
          {subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
        </CardHeader>
      )}
      <CardContent>
        {children}
      </CardContent>
    </StyledCard>
  );
};