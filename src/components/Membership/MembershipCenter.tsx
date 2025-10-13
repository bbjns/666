import React, { useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { Crown, Check, CreditCard, Zap, Star, Shield, Download } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Container = styled.div<{ theme: any }>`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.large};
  padding: 2rem;
  box-shadow: ${({ theme }) => theme.shadows.medium};
  margin-bottom: 2rem;
`;

const Title = styled.h2<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 2rem;
  font-size: 1.5rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const CurrentPlan = styled.div<{ theme: any }>`
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const PlanHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const PlanName = styled.h3<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.25rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const PlanBadge = styled.span<{ theme: any; type: 'free' | 'premium' }>`
  background: ${({ theme, type }) => type === 'premium' ? theme.colors.gradient : theme.colors.textSecondary};
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: ${({ theme }) => theme.borderRadius.small};
  font-size: 0.75rem;
  font-weight: 600;
`;

const PlanExpiry = styled.p<{ theme: any }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.875rem;
  margin: 0;
`;

const UpgradeSection = styled.div`
  margin-top: 2rem;
`;

const SectionTitle = styled.h3<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1.5rem;
  font-size: 1.125rem;
  font-weight: 600;
`;

const PlanGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const PlanCard = styled.div<{ theme: any; featured?: boolean }>`
  background: ${({ theme, featured }) => featured ? theme.colors.primary : theme.colors.background};
  color: ${({ theme, featured }) => featured ? 'white' : theme.colors.text};
  border: 1px solid ${({ theme, featured }) => featured ? theme.colors.primary : theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  padding: 1.5rem;
  position: relative;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.large};
  }
`;

const FeaturedBadge = styled.div<{ theme: any }>`
  position: absolute;
  top: -0.5rem;
  right: 1rem;
  background: ${({ theme }) => theme.colors.warning};
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: ${({ theme }) => theme.borderRadius.small};
  font-size: 0.75rem;
  font-weight: 600;
`;

const PlanTitle = styled.h4<{ theme: any }>`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const PlanPrice = styled.div<{ theme: any }>`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const PlanDuration = styled.span<{ theme: any }>`
  font-size: 1rem;
  font-weight: 400;
  opacity: 0.8;
`;

const PlanFeatures = styled.ul<{ theme: any }>`
  list-style: none;
  padding: 0;
  margin: 1rem 0;
`;

const FeatureItem = styled.li<{ theme: any }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
`;

const UpgradeButton = styled.button<{ theme: any; variant?: 'primary' | 'secondary' }>`
  width: 100%;
  padding: 0.75rem;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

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

const PaymentMethods = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const PaymentMethod = styled.button<{ theme: any; selected?: boolean }>`
  flex: 1;
  padding: 0.75rem;
  border: 1px solid ${({ theme, selected }) => selected ? theme.colors.primary : theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  background: ${({ theme, selected }) => selected ? `${theme.colors.primary}10` : theme.colors.background};
  color: ${({ theme, selected }) => selected ? theme.colors.primary : theme.colors.text};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => `${theme.colors.primary}10`};
  }
`;

interface MembershipCenterProps {
  theme: any;
}

export const MembershipCenter: React.FC<MembershipCenterProps> = ({ theme }) => {
  const { t } = useTranslation();
  const { user, upgradeMembership, isLoading } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'usdt' | 'alipay'>('usdt');
  const [isUpgrading, setIsUpgrading] = useState(false);

  const handleUpgrade = async (plan: 'monthly' | 'yearly') => {
    setIsUpgrading(true);
    try {
      const success = await upgradeMembership(selectedPaymentMethod, plan);
      if (success) {
        // 显示成功消息
        console.log('Membership upgraded successfully');
      }
    } catch (error) {
      console.error('Upgrade failed:', error);
    } finally {
      setIsUpgrading(false);
    }
  };

  const isPremium = user?.membershipType === 'premium';

  return (
    <Container theme={theme}>
      <Title theme={theme}>
        <Crown size={20} />
        {t('membership.title')}
      </Title>

      <CurrentPlan theme={theme}>
        <PlanHeader>
          <PlanName theme={theme}>
            {isPremium ? <Crown size={20} /> : <Shield size={20} />}
            {isPremium ? t('membership.premium') : t('membership.free')}
          </PlanName>
          <PlanBadge theme={theme} type={isPremium ? 'premium' : 'free'}>
            {isPremium ? 'PREMIUM' : 'FREE'}
          </PlanBadge>
        </PlanHeader>
        {isPremium && user?.membershipExpiry && (
          <PlanExpiry theme={theme}>
            到期时间: {user.membershipExpiry.toLocaleDateString()}
          </PlanExpiry>
        )}
      </CurrentPlan>

      {!isPremium && (
        <UpgradeSection>
          <SectionTitle theme={theme}>升级到高级版</SectionTitle>
          
          <PlanGrid>
            <PlanCard theme={theme}>
              <PlanTitle theme={theme}>
                <Zap size={20} />
                月度会员
              </PlanTitle>
              <PlanPrice theme={theme}>
                $9.99
                <PlanDuration theme={theme}>/月</PlanDuration>
              </PlanPrice>
              <PlanFeatures theme={theme}>
                <FeatureItem theme={theme}>
                  <Check size={16} />
                  {t('membership.features.unlimitedCalculations')}
                </FeatureItem>
                <FeatureItem theme={theme}>
                  <Check size={16} />
                  {t('membership.features.advancedFeatures')}
                </FeatureItem>
                <FeatureItem theme={theme}>
                  <Check size={16} />
                  {t('membership.features.prioritySupport')}
                </FeatureItem>
                <FeatureItem theme={theme}>
                  <Check size={16} />
                  {t('membership.features.exportData')}
                </FeatureItem>
              </PlanFeatures>
              <UpgradeButton
                theme={theme}
                variant="primary"
                onClick={() => handleUpgrade('monthly')}
                disabled={isUpgrading}
              >
                <CreditCard size={16} />
                {isUpgrading ? t('common.loading') : '立即升级'}
              </UpgradeButton>
            </PlanCard>

            <PlanCard theme={theme} featured>
              <FeaturedBadge theme={theme}>推荐</FeaturedBadge>
              <PlanTitle theme={theme}>
                <Star size={20} />
                年度会员
              </PlanTitle>
              <PlanPrice theme={theme}>
                $99.99
                <PlanDuration theme={theme}>/年</PlanDuration>
              </PlanPrice>
              <PlanFeatures theme={theme}>
                <FeatureItem theme={theme}>
                  <Check size={16} />
                  {t('membership.features.unlimitedCalculations')}
                </FeatureItem>
                <FeatureItem theme={theme}>
                  <Check size={16} />
                  {t('membership.features.advancedFeatures')}
                </FeatureItem>
                <FeatureItem theme={theme}>
                  <Check size={16} />
                  {t('membership.features.prioritySupport')}
                </FeatureItem>
                <FeatureItem theme={theme}>
                  <Check size={16} />
                  {t('membership.features.exportData')}
                </FeatureItem>
                <FeatureItem theme={theme}>
                  <Check size={16} />
                  节省 17% 费用
                </FeatureItem>
              </PlanFeatures>
              <UpgradeButton
                theme={theme}
                variant="primary"
                onClick={() => handleUpgrade('yearly')}
                disabled={isUpgrading}
              >
                <CreditCard size={16} />
                {isUpgrading ? t('common.loading') : '立即升级'}
              </UpgradeButton>
            </PlanCard>
          </PlanGrid>

          <SectionTitle theme={theme}>支付方式</SectionTitle>
          <PaymentMethods>
            <PaymentMethod
              theme={theme}
              selected={selectedPaymentMethod === 'usdt'}
              onClick={() => setSelectedPaymentMethod('usdt')}
            >
              <CreditCard size={16} />
              USDT
            </PaymentMethod>
            <PaymentMethod
              theme={theme}
              selected={selectedPaymentMethod === 'alipay'}
              onClick={() => setSelectedPaymentMethod('alipay')}
            >
              <CreditCard size={16} />
              {t('membership.alipay')}
            </PaymentMethod>
          </PaymentMethods>
        </UpgradeSection>
      )}
    </Container>
  );
};