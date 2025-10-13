import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { TrendingUp, TrendingDown, DollarSign, Shield, Target, BarChart3 } from 'lucide-react';

const ResultsContainer = styled.div<{ theme: any }>`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.large};
  padding: 2rem;
  box-shadow: ${({ theme }) => theme.shadows.medium};
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1.5rem;
  font-size: 1.25rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const ResultCard = styled.div<{ theme: any; type?: 'positive' | 'negative' | 'neutral' }>`
  background: ${({ theme, type }) => {
    if (type === 'positive') return `${theme.colors.success}10`;
    if (type === 'negative') return `${theme.colors.error}10`;
    return theme.colors.background;
  }};
  border: 1px solid ${({ theme, type }) => {
    if (type === 'positive') return `${theme.colors.success}30`;
    if (type === 'negative') return `${theme.colors.error}30`;
    return theme.colors.border;
  }};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ResultLabel = styled.span<{ theme: any }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.875rem;
  font-weight: 500;
`;

const ResultValue = styled.span<{ theme: any; type?: 'positive' | 'negative' | 'neutral' }>`
  color: ${({ theme, type }) => {
    if (type === 'positive') return theme.colors.success;
    if (type === 'negative') return theme.colors.error;
    return theme.colors.text;
  }};
  font-size: 1.25rem;
  font-weight: 700;
`;

const CompoundTable = styled.div<{ theme: any }>`
  background: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const TableHeader = styled.div<{ theme: any }>`
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  padding: 1rem;
  font-weight: 600;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

const TableRow = styled.div<{ theme: any; isEven?: boolean }>`
  padding: 1rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  background: ${({ theme, isEven }) => isEven ? theme.colors.surface : 'transparent'};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

const TableCell = styled.div<{ theme: any; align?: 'left' | 'right' }>`
  color: ${({ theme }) => theme.colors.text};
  text-align: ${({ align }) => align || 'left'};
  font-weight: ${({ align }) => align === 'right' ? '600' : '400'};
`;

interface CalculatorResultsProps {
  results: any;
  theme: any;
}

export const CalculatorResults: React.FC<CalculatorResultsProps> = ({ results, theme }) => {
  const { t } = useTranslation();

  if (!results) {
    return null;
  }

  const formatNumber = (num: number, decimals: number = 6) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num);
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(num);
  };

  const getValueType = (value: number, isPositive: boolean = true) => {
    if (value > 0) return isPositive ? 'positive' : 'negative';
    if (value < 0) return isPositive ? 'negative' : 'positive';
    return 'neutral';
  };

  return (
    <ResultsContainer theme={theme}>
      {/* 基础计算结果 */}
      {results.basic && (
        <>
          <SectionTitle theme={theme}>
            <BarChart3 size={20} />
            {t('results.basicCalculation')}
          </SectionTitle>
          
          <ResultsGrid>
            <ResultCard theme={theme} type="negative">
              <ResultLabel theme={theme}>{t('results.stopLossPrice')}</ResultLabel>
              <ResultValue theme={theme} type="negative">
                {formatNumber(results.basic.stopLossPrice)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme} type="positive">
              <ResultLabel theme={theme}>{t('results.takeProfitPrice')}</ResultLabel>
              <ResultValue theme={theme} type="positive">
                {formatNumber(results.basic.takeProfitPrice)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme}>
              <ResultLabel theme={theme}>{t('results.marginUsed')}</ResultLabel>
              <ResultValue theme={theme}>
                {formatCurrency(results.basic.marginUsed)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme}>
              <ResultLabel theme={theme}>{t('results.fee')}</ResultLabel>
              <ResultValue theme={theme}>
                {formatCurrency(results.basic.fee)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme} type={getValueType(results.basic.pnl)}>
              <ResultLabel theme={theme}>{t('results.pnl')}</ResultLabel>
              <ResultValue theme={theme} type={getValueType(results.basic.pnl)}>
                {formatCurrency(results.basic.pnl)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme}>
              <ResultLabel theme={theme}>{t('results.riskRatio')}</ResultLabel>
              <ResultValue theme={theme}>
                {formatNumber(results.basic.riskRatio, 2)}%
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme}>
              <ResultLabel theme={theme}>{t('results.notionalValue')}</ResultLabel>
              <ResultValue theme={theme}>
                {formatCurrency(results.basic.notionalValue)}
              </ResultValue>
            </ResultCard>
          </ResultsGrid>
        </>
      )}

      {/* 浮盈加仓计算结果 */}
      {results.profitReinvestment && (
        <>
          <SectionTitle theme={theme}>
            <TrendingUp size={20} />
            {t('results.profitReinvestment')}
          </SectionTitle>
          
          <ResultsGrid>
            <ResultCard theme={theme} type="positive">
              <ResultLabel theme={theme}>{t('results.triggerPrice')}</ResultLabel>
              <ResultValue theme={theme} type="positive">
                {formatNumber(results.profitReinvestment.triggerPrice)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme}>
              <ResultLabel theme={theme}>{t('results.newCostPrice')}</ResultLabel>
              <ResultValue theme={theme}>
                {formatNumber(results.profitReinvestment.newCostPrice)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme}>
              <ResultLabel theme={theme}>{t('results.additionalNotionalValue')}</ResultLabel>
              <ResultValue theme={theme}>
                {formatCurrency(results.profitReinvestment.additionalNotionalValue)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme}>
              <ResultLabel theme={theme}>{t('results.additionalMargin')}</ResultLabel>
              <ResultValue theme={theme}>
                {formatCurrency(results.profitReinvestment.additionalMargin)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme} type="negative">
              <ResultLabel theme={theme}>{t('results.newStopLoss')}</ResultLabel>
              <ResultValue theme={theme} type="negative">
                {formatNumber(results.profitReinvestment.newStopLoss)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme} type="positive">
              <ResultLabel theme={theme}>{t('results.newTakeProfit')}</ResultLabel>
              <ResultValue theme={theme} type="positive">
                {formatNumber(results.profitReinvestment.newTakeProfit)}
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme}>
              <ResultLabel theme={theme}>{t('results.newRiskRatio')}</ResultLabel>
              <ResultValue theme={theme}>
                {formatNumber(results.profitReinvestment.newRiskRatio, 2)}%
              </ResultValue>
            </ResultCard>

            <ResultCard theme={theme}>
              <ResultLabel theme={theme}>{t('results.totalPositionValue')}</ResultLabel>
              <ResultValue theme={theme}>
                {formatCurrency(results.profitReinvestment.totalPositionValue)}
              </ResultValue>
            </ResultCard>
          </ResultsGrid>
        </>
      )}

      {/* 复利计算结果 */}
      {results.compoundInterest && (
        <>
          <SectionTitle theme={theme}>
            <DollarSign size={20} />
            {t('results.compoundInterest')}
          </SectionTitle>
          
          <CompoundTable theme={theme}>
            <TableHeader theme={theme}>
              <TableCell theme={theme}>轮次</TableCell>
              <TableCell theme={theme} align="right">总资金</TableCell>
            </TableHeader>
            {results.compoundInterest.rounds.map((round: any, index: number) => (
              <TableRow key={round.round} theme={theme} isEven={index % 2 === 0}>
                <TableCell theme={theme}>
                  {t('results.round', { round: round.round })}
                </TableCell>
                <TableCell theme={theme} align="right">
                  {formatCurrency(round.totalFunds)}
                </TableCell>
              </TableRow>
            ))}
          </CompoundTable>
        </>
      )}
    </ResultsContainer>
  );
};