import React, { useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { CalculatorInputs } from '../../utils/calculations';

const FormContainer = styled.div<{ theme: any }>`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.large};
  padding: 2rem;
  box-shadow: ${({ theme }) => theme.shadows.medium};
  margin-bottom: 2rem;
`;

const FormTitle = styled.h2<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 2rem;
  font-size: 1.5rem;
  font-weight: 600;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  font-size: 0.875rem;
`;

const Input = styled.input<{ theme: any }>`
  padding: 0.75rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: 1rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}20;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const Select = styled.select<{ theme: any }>`
  padding: 0.75rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: 1rem;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}20;
  }
`;

const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const Checkbox = styled.input<{ theme: any }>`
  width: 1.25rem;
  height: 1.25rem;
  accent-color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
`;

const CheckboxLabel = styled.label<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.875rem;
  cursor: pointer;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const Button = styled.button<{ theme: any; variant?: 'primary' | 'secondary' }>`
  padding: 0.75rem 2rem;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 120px;

  ${({ theme, variant = 'primary' }) => {
    if (variant === 'primary') {
      return `
        background: ${theme.colors.gradient};
        color: white;
        box-shadow: ${theme.shadows.small};

        &:hover {
          transform: translateY(-2px);
          box-shadow: ${theme.shadows.medium};
        }

        &:active {
          transform: translateY(0);
        }
      `;
    } else {
      return `
        background: ${theme.colors.background};
        color: ${theme.colors.text};
        border: 1px solid ${theme.colors.border};

        &:hover {
          background: ${theme.colors.surface};
        }
      `;
    }
  }}
`;

const SectionTitle = styled.h3<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  margin: 2rem 0 1rem 0;
  font-size: 1.125rem;
  font-weight: 600;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid ${({ theme }) => theme.colors.border};
`;

interface CalculatorFormProps {
  inputs: CalculatorInputs;
  onInputChange: (field: keyof CalculatorInputs, value: any) => void;
  onCalculate: () => void;
  onReset: () => void;
  theme: any;
}

export const CalculatorForm: React.FC<CalculatorFormProps> = ({
  inputs,
  onInputChange,
  onCalculate,
  onReset,
  theme
}) => {
  const { t } = useTranslation();
  const [enableProfitReinvestment, setEnableProfitReinvestment] = useState(false);
  const [enableCompoundInterest, setEnableCompoundInterest] = useState(false);
  const [useStopLoss, setUseStopLoss] = useState(true);

  const handleInputChange = (field: keyof CalculatorInputs) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value;
    onInputChange(field, value);
  };

  const handleCheckboxChange = (field: keyof CalculatorInputs) => (e: React.ChangeEvent<HTMLInputElement>) => {
    onInputChange(field, e.target.checked);
  };

  return (
    <FormContainer theme={theme}>
      <FormTitle theme={theme}>{t('calculator.title')}</FormTitle>
      
      <FormGrid>
        <FormGroup>
          <Label theme={theme}>{t('calculator.accountFunds')}</Label>
          <Input
            theme={theme}
            type="number"
            value={inputs.accountFunds || ''}
            onChange={handleInputChange('accountFunds')}
            placeholder="10000"
            step="0.01"
          />
        </FormGroup>

        <FormGroup>
          <Label theme={theme}>{t('calculator.leverage')}</Label>
          <Input
            theme={theme}
            type="number"
            value={inputs.leverage || ''}
            onChange={handleInputChange('leverage')}
            placeholder="10"
            step="0.1"
            min="1"
          />
        </FormGroup>

        <FormGroup>
          <Label theme={theme}>{t('calculator.direction')}</Label>
          <Select
            theme={theme}
            value={inputs.direction || 'long'}
            onChange={handleInputChange('direction')}
          >
            <option value="long">{t('calculator.long')}</option>
            <option value="short">{t('calculator.short')}</option>
          </Select>
        </FormGroup>

        <FormGroup>
          <Label theme={theme}>{t('calculator.entryPrice')}</Label>
          <Input
            theme={theme}
            type="number"
            value={inputs.entryPrice || ''}
            onChange={handleInputChange('entryPrice')}
            placeholder="50000"
            step="0.01"
          />
        </FormGroup>

        <FormGroup>
          <Label theme={theme}>{t('calculator.riskRatio')}</Label>
          <Input
            theme={theme}
            type="number"
            value={inputs.riskRatio || ''}
            onChange={handleInputChange('riskRatio')}
            placeholder="2"
            step="0.1"
            min="0.1"
            max="100"
          />
        </FormGroup>

        <FormGroup>
          <Label theme={theme}>{t('calculator.feeEstimate')}</Label>
          <Input
            theme={theme}
            type="number"
            value={inputs.feeEstimate || ''}
            onChange={handleInputChange('feeEstimate')}
            placeholder="0.1"
            step="0.01"
            min="0"
          />
        </FormGroup>
      </FormGrid>

      <SectionTitle theme={theme}>止损/止盈设置</SectionTitle>
      
      <FormGrid>
        <FormGroup>
          <CheckboxContainer>
            <Checkbox
              theme={theme}
              type="checkbox"
              checked={useStopLoss}
              onChange={(e) => setUseStopLoss(e.target.checked)}
            />
            <CheckboxLabel theme={theme}>使用止损价</CheckboxLabel>
          </CheckboxContainer>
          {useStopLoss && (
            <Input
              theme={theme}
              type="number"
              value={inputs.stopLossPrice || ''}
              onChange={handleInputChange('stopLossPrice')}
              placeholder="48000"
              step="0.01"
            />
          )}
        </FormGroup>

        <FormGroup>
          <CheckboxContainer>
            <Checkbox
              theme={theme}
              type="checkbox"
              checked={!useStopLoss}
              onChange={(e) => setUseStopLoss(!e.target.checked)}
            />
            <CheckboxLabel theme={theme}>使用盈亏比</CheckboxLabel>
          </CheckboxContainer>
          {!useStopLoss && (
            <Input
              theme={theme}
              type="number"
              value={inputs.profitLossRatio || ''}
              onChange={handleInputChange('profitLossRatio')}
              placeholder="2"
              step="0.1"
              min="0.1"
            />
          )}
        </FormGroup>
      </FormGrid>

      <SectionTitle theme={theme}>高级功能</SectionTitle>

      <FormGrid>
        <FormGroup>
          <CheckboxContainer>
            <Checkbox
              theme={theme}
              type="checkbox"
              checked={enableProfitReinvestment}
              onChange={(e) => setEnableProfitReinvestment(e.target.checked)}
            />
            <CheckboxLabel theme={theme}>{t('calculator.profitReinvestment')}</CheckboxLabel>
          </CheckboxContainer>
          {enableProfitReinvestment && (
            <>
              <Input
                theme={theme}
                type="number"
                value={inputs.profitTrigger || ''}
                onChange={handleInputChange('profitTrigger')}
                placeholder="10"
                step="0.1"
                min="0.1"
              />
              <Input
                theme={theme}
                type="number"
                value={inputs.reinvestmentRatio || ''}
                onChange={handleInputChange('reinvestmentRatio')}
                placeholder="50"
                step="0.1"
                min="0.1"
                max="100"
              />
            </>
          )}
        </FormGroup>

        <FormGroup>
          <CheckboxContainer>
            <Checkbox
              theme={theme}
              type="checkbox"
              checked={enableCompoundInterest}
              onChange={(e) => setEnableCompoundInterest(e.target.checked)}
            />
            <CheckboxLabel theme={theme}>{t('calculator.compoundInterest')}</CheckboxLabel>
          </CheckboxContainer>
          {enableCompoundInterest && (
            <Input
              theme={theme}
              type="number"
              value={inputs.compoundRounds || ''}
              onChange={handleInputChange('compoundRounds')}
              placeholder="10"
              step="1"
              min="1"
              max="100"
            />
          )}
        </FormGroup>
      </FormGrid>

      <ButtonGroup>
        <Button theme={theme} variant="secondary" onClick={onReset}>
          {t('calculator.reset')}
        </Button>
        <Button theme={theme} variant="primary" onClick={onCalculate}>
          {t('calculator.calculate')}
        </Button>
      </ButtonGroup>
    </FormContainer>
  );
};