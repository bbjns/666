import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Calculator as CalculatorIcon, TrendingUp, DollarSign, AlertTriangle } from 'lucide-react';
import { SpeculationCalculator, CalculatorInputs, BasicCalculationResult, ProfitAddPositionResult, CompoundInterestResult } from '../utils/calculator';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Switch } from '../components/ui/Switch';
import { Button } from '../components/ui/Button';

const CalculatorContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 0.5rem;
  }
`;

const InputSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ResultSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InputGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const FullWidthGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SwitchGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  background: ${props => props.theme.colors.background};
  border-radius: ${props => props.theme.borderRadius.medium};
  border: 1px solid ${props => props.theme.colors.border};
`;

const ResultCard = styled(Card)`
  .result-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 0;
    border-bottom: 1px solid ${props => props.theme.colors.border};
    
    &:last-child {
      border-bottom: none;
    }
  }
  
  .result-label {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.textSecondary};
    font-weight: 500;
  }
  
  .result-value {
    font-size: 1rem;
    color: ${props => props.theme.colors.text};
    font-weight: 600;
    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  }
  
  .result-value.positive {
    color: ${props => props.theme.colors.success};
  }
  
  .result-value.negative {
    color: ${props => props.theme.colors.error};
  }
`;

const CompoundTable = styled.div`
  .compound-header {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 1rem;
    padding: 0.75rem;
    background: ${props => props.theme.colors.background};
    border-radius: ${props => props.theme.borderRadius.medium} ${props => props.theme.borderRadius.medium} 0 0;
    font-weight: 600;
    font-size: 0.875rem;
    color: ${props => props.theme.colors.textSecondary};
  }
  
  .compound-row {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 1rem;
    padding: 0.75rem;
    border-bottom: 1px solid ${props => props.theme.colors.border};
    font-size: 0.875rem;
    
    &:last-child {
      border-bottom: none;
      border-radius: 0 0 ${props => props.theme.borderRadius.medium} ${props => props.theme.borderRadius.medium};
    }
    
    &:nth-child(even) {
      background: ${props => props.theme.colors.background};
    }
  }
  
  .compound-value {
    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
    font-weight: 500;
  }
  
  .compound-value.positive {
    color: ${props => props.theme.colors.success};
  }
`;

const ErrorMessage = styled.div`
  padding: 1rem;
  background: ${props => props.theme.colors.error}20;
  border: 1px solid ${props => props.theme.colors.error};
  border-radius: ${props => props.theme.borderRadius.medium};
  color: ${props => props.theme.colors.error};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
`;

export const Calculator: React.FC = () => {
  const { t } = useTranslation();
  const [inputs, setInputs] = useState<CalculatorInputs>({
    totalFunds: 10000,
    leverage: 10,
    direction: 'long',
    openPrice: 50000,
    riskRatio: 5,
    feeRate: 0.1,
    stopLossPrice: undefined,
    profitLossRatio: 2,
    profitAddPositionEnabled: false,
    profitAddPositionTrigger: 10,
    profitAddPositionRatio: 50,
    compoundInterestEnabled: false,
    compoundRounds: 5
  });

  const [results, setResults] = useState<{
    basic: BasicCalculationResult | null;
    profitAddPosition: ProfitAddPositionResult | null;
    compoundInterest: CompoundInterestResult[];
  }>({
    basic: null,
    profitAddPosition: null,
    compoundInterest: []
  });

  const [errors, setErrors] = useState<string[]>([]);

  const handleInputChange = (field: keyof CalculatorInputs, value: any) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCalculate = () => {
    const validationErrors = SpeculationCalculator.validateInputs(inputs);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const calculationResults = SpeculationCalculator.calculateAll(inputs);
      setResults(calculationResults);
      setErrors([]);
    } catch (error) {
      setErrors([error instanceof Error ? error.message : '计算错误']);
    }
  };

  const handleClear = () => {
    setInputs({
      totalFunds: 10000,
      leverage: 10,
      direction: 'long',
      openPrice: 50000,
      riskRatio: 5,
      feeRate: 0.1,
      stopLossPrice: undefined,
      profitLossRatio: 2,
      profitAddPositionEnabled: false,
      profitAddPositionTrigger: 10,
      profitAddPositionRatio: 50,
      compoundInterestEnabled: false,
      compoundRounds: 5
    });
    setResults({
      basic: null,
      profitAddPosition: null,
      compoundInterest: []
    });
    setErrors([]);
  };

  const directionOptions = [
    { value: 'long', label: t('calculator.long') },
    { value: 'short', label: t('calculator.short') }
  ];

  const formatNumber = (num: number) => {
    return num.toFixed(6);
  };

  return (
    <CalculatorContainer>
      <InputSection>
        <Card title={t('calculator.calculator')} padding="large">
          <FullWidthGroup>
            <InputGroup>
              <Input
                type="number"
                label={t('calculator.totalFunds')}
                value={inputs.totalFunds}
                onChange={(e) => handleInputChange('totalFunds', parseFloat(e.target.value) || 0)}
                fullWidth
              />
              <Input
                type="number"
                label={t('calculator.leverage')}
                value={inputs.leverage}
                onChange={(e) => handleInputChange('leverage', parseFloat(e.target.value) || 0)}
                fullWidth
              />
            </InputGroup>

            <InputGroup>
              <Select
                options={directionOptions}
                value={inputs.direction}
                onChange={(value) => handleInputChange('direction', value)}
                label={t('calculator.direction')}
                fullWidth
              />
              <Input
                type="number"
                label={t('calculator.openPrice')}
                value={inputs.openPrice}
                onChange={(e) => handleInputChange('openPrice', parseFloat(e.target.value) || 0)}
                fullWidth
              />
            </InputGroup>

            <InputGroup>
              <Input
                type="number"
                label={t('calculator.riskRatio')}
                value={inputs.riskRatio}
                onChange={(e) => handleInputChange('riskRatio', parseFloat(e.target.value) || 0)}
                fullWidth
                helperText="%"
              />
              <Input
                type="number"
                label={t('calculator.feeEstimate')}
                value={inputs.feeRate}
                onChange={(e) => handleInputChange('feeRate', parseFloat(e.target.value) || 0)}
                fullWidth
                helperText="%"
              />
            </InputGroup>

            <InputGroup>
              <Input
                type="number"
                label={t('calculator.stopLoss')}
                value={inputs.stopLossPrice || ''}
                onChange={(e) => handleInputChange('stopLossPrice', e.target.value ? parseFloat(e.target.value) : undefined)}
                fullWidth
                disabled={inputs.profitLossRatio !== undefined}
              />
              <Input
                type="number"
                label={t('calculator.profitLossRatio')}
                value={inputs.profitLossRatio || ''}
                onChange={(e) => handleInputChange('profitLossRatio', e.target.value ? parseFloat(e.target.value) : undefined)}
                fullWidth
                disabled={inputs.stopLossPrice !== undefined}
                helperText="1:x"
              />
            </InputGroup>

            <SwitchGroup>
              <Switch
                checked={inputs.profitAddPositionEnabled}
                onChange={(checked) => handleInputChange('profitAddPositionEnabled', checked)}
                label={t('calculator.profitAddPosition')}
              />
              {inputs.profitAddPositionEnabled && (
                <>
                  <Input
                    type="number"
                    label="触发百分比"
                    value={inputs.profitAddPositionTrigger}
                    onChange={(e) => handleInputChange('profitAddPositionTrigger', parseFloat(e.target.value) || 0)}
                    fullWidth
                    helperText="%"
                  />
                  <Input
                    type="number"
                    label="加仓比例"
                    value={inputs.profitAddPositionRatio}
                    onChange={(e) => handleInputChange('profitAddPositionRatio', parseFloat(e.target.value) || 0)}
                    fullWidth
                    helperText="%"
                  />
                </>
              )}
            </SwitchGroup>

            <SwitchGroup>
              <Switch
                checked={inputs.compoundInterestEnabled}
                onChange={(checked) => handleInputChange('compoundInterestEnabled', checked)}
                label={t('calculator.compoundInterest')}
              />
              {inputs.compoundInterestEnabled && (
                <Input
                  type="number"
                  label="复利轮数"
                  value={inputs.compoundRounds}
                  onChange={(e) => handleInputChange('compoundRounds', parseInt(e.target.value) || 0)}
                  fullWidth
                />
              )}
            </SwitchGroup>

            <InputGroup>
              <Button
                variant="primary"
                onClick={handleCalculate}
                fullWidth
                size="large"
              >
                <CalculatorIcon size={20} />
                {t('calculator.calculate')}
              </Button>
              <Button
                variant="outline"
                onClick={handleClear}
                fullWidth
                size="large"
              >
                {t('calculator.clear')}
              </Button>
            </InputGroup>
          </FullWidthGroup>
        </Card>
      </InputSection>

      <ResultSection>
        {errors.length > 0 && (
          <ErrorMessage>
            <AlertTriangle size={20} />
            <div>
              {errors.map((error, index) => (
                <div key={index}>{error}</div>
              ))}
            </div>
          </ErrorMessage>
        )}

        {results.basic && (
          <ResultCard title={t('results.basicCalculation')}>
            <div className="result-item">
              <span className="result-label">{t('results.stopLossPrice')}</span>
              <span className="result-value">{formatNumber(results.basic.stopLossPrice)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.takeProfitPrice')}</span>
              <span className="result-value">{formatNumber(results.basic.takeProfitPrice)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.positionMargin')}</span>
              <span className="result-value">{formatNumber(results.basic.positionMargin)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.tradingFee')}</span>
              <span className="result-value">{formatNumber(results.basic.tradingFee)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.profitLoss')}</span>
              <span className={`result-value ${results.basic.profitLoss >= 0 ? 'positive' : 'negative'}`}>
                {formatNumber(results.basic.profitLoss)}
              </span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.riskPercentage')}</span>
              <span className="result-value">{formatNumber(results.basic.riskPercentage)}%</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.nominalPositionValue')}</span>
              <span className="result-value">{formatNumber(results.basic.nominalPositionValue)}</span>
            </div>
          </ResultCard>
        )}

        {results.profitAddPosition && (
          <ResultCard title={t('results.profitAddPosition')}>
            <div className="result-item">
              <span className="result-label">{t('results.addPositionTriggerPrice')}</span>
              <span className="result-value">{formatNumber(results.profitAddPosition.addPositionTriggerPrice)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.newCostPrice')}</span>
              <span className="result-value">{formatNumber(results.profitAddPosition.newCostPrice)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.addPositionValue')}</span>
              <span className="result-value">{formatNumber(results.profitAddPosition.addPositionValue)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.addPositionMargin')}</span>
              <span className="result-value">{formatNumber(results.profitAddPosition.addPositionMargin)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.newStopLossPrice')}</span>
              <span className="result-value">{formatNumber(results.profitAddPosition.newStopLossPrice)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.newTakeProfitPrice')}</span>
              <span className="result-value">{formatNumber(results.profitAddPosition.newTakeProfitPrice)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.newRiskPercentage')}</span>
              <span className="result-value">{formatNumber(results.profitAddPosition.newRiskPercentage)}%</span>
            </div>
            <div className="result-item">
              <span className="result-label">{t('results.totalPositionValue')}</span>
              <span className="result-value">{formatNumber(results.profitAddPosition.totalPositionValue)}</span>
            </div>
          </ResultCard>
        )}

        {results.compoundInterest.length > 0 && (
          <ResultCard title={t('results.compoundCalculation')}>
            <CompoundTable>
              <div className="compound-header">
                <div>轮次</div>
                <div>总资金</div>
                <div>本轮收益</div>
                <div>累计收益</div>
              </div>
              {results.compoundInterest.map((item) => (
                <div key={item.round} className="compound-row">
                  <div>{t('results.round', { round: item.round })}</div>
                  <div className="compound-value">{formatNumber(item.totalFunds)}</div>
                  <div className={`compound-value ${item.profit >= 0 ? 'positive' : 'negative'}`}>
                    {formatNumber(item.profit)}
                  </div>
                  <div className={`compound-value ${item.cumulativeProfit >= 0 ? 'positive' : 'negative'}`}>
                    {formatNumber(item.cumulativeProfit)}
                  </div>
                </div>
              ))}
            </CompoundTable>
          </ResultCard>
        )}
      </ResultSection>
    </CalculatorContainer>
  );
};