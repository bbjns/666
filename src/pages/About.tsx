import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { TrendingUp, Shield, Calculator, Target, BarChart3, Users } from 'lucide-react';
import { Card } from '../components/ui/Card';

const AboutContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const HeroSection = styled.div`
  text-align: center;
  padding: 3rem 0;
  
  h1 {
    font-size: 3rem;
    font-weight: 700;
    color: ${props => props.theme.colors.text};
    margin: 0 0 1rem 0;
    background: ${props => props.theme.colors.gradient};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  p {
    font-size: 1.25rem;
    color: ${props => props.theme.colors.textSecondary};
    margin: 0 0 2rem 0;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
`;

const FeatureCard = styled(motion.div)`
  padding: 2rem;
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.large};
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: ${props => props.theme.shadows.large};
  }
`;

const FeatureIcon = styled.div`
  width: 4rem;
  height: 4rem;
  margin: 0 auto 1.5rem;
  background: ${props => props.theme.colors.gradient};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const FeatureTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  margin: 0 0 1rem 0;
`;

const FeatureDescription = styled.p`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
  line-height: 1.6;
`;

const StatsSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
`;

const StatCard = styled.div`
  text-align: center;
  padding: 2rem;
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.large};
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  margin: 0 0 0.5rem 0;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.textSecondary};
  font-weight: 500;
`;

const TeamSection = styled.div`
  text-align: center;
  padding: 3rem 0;
  
  h2 {
    font-size: 2rem;
    font-weight: 700;
    color: ${props => props.theme.colors.text};
    margin: 0 0 1rem 0;
  }
  
  p {
    font-size: 1rem;
    color: ${props => props.theme.colors.textSecondary};
    margin: 0 0 2rem 0;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }
`;

const TeamCard = styled.div`
  display: inline-block;
  padding: 2rem;
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.large};
  margin: 1rem;
  max-width: 300px;
`;

const TeamIcon = styled.div`
  width: 4rem;
  height: 4rem;
  margin: 0 auto 1rem;
  background: ${props => props.theme.colors.gradient};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const TeamName = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  margin: 0 0 0.5rem 0;
`;

const TeamRole = styled.p`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
`;

const ContactSection = styled.div`
  text-align: center;
  padding: 3rem 0;
  background: ${props => props.theme.colors.surface};
  border-radius: ${props => props.theme.borderRadius.large};
  border: 1px solid ${props => props.theme.colors.border};
  
  h2 {
    font-size: 2rem;
    font-weight: 700;
    color: ${props => props.theme.colors.text};
    margin: 0 0 1rem 0;
  }
  
  p {
    font-size: 1rem;
    color: ${props => props.theme.colors.textSecondary};
    margin: 0 0 2rem 0;
  }
`;

export const About: React.FC = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Calculator,
      title: '精确计算',
      description: '采用最科学的计算逻辑，确保计算结果精确到小数点后6位，为您的交易决策提供可靠依据。'
    },
    {
      icon: Shield,
      title: '风险管理',
      description: '专业的风险控制工具，帮助您合理设置止损止盈，有效控制交易风险。'
    },
    {
      icon: TrendingUp,
      title: '收益优化',
      description: '支持浮盈加仓和复利计算，帮助您最大化交易收益，实现资金增值。'
    },
    {
      icon: Target,
      title: '策略支持',
      description: '支持多种交易策略计算，包括做多做空、杠杆交易等，满足不同交易需求。'
    },
    {
      icon: BarChart3,
      title: '数据分析',
      description: '详细的计算结果分析，包括仓位价值、风险占比等关键指标。'
    },
    {
      icon: Users,
      title: '团队专业',
      description: '北辰团队专注量化交易和风险管理，为您提供专业的技术支持。'
    }
  ];

  const stats = [
    { number: '10,000+', label: '用户数量' },
    { number: '99.9%', label: '计算精度' },
    { number: '24/7', label: '技术支持' },
    { number: '3', label: '语言支持' }
  ];

  return (
    <AboutContainer>
      <HeroSection>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t('appName')}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t('signature')}
        </motion.p>
      </HeroSection>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', fontWeight: '700' }}>
          核心功能
        </h2>
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
            >
              <FeatureIcon>
                <feature.icon size={24} />
              </FeatureIcon>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', fontWeight: '700' }}>
          数据统计
        </h2>
        <StatsSection>
          {stats.map((stat, index) => (
            <StatCard key={index}>
              <StatNumber>{stat.number}</StatNumber>
              <StatLabel>{stat.label}</StatLabel>
            </StatCard>
          ))}
        </StatsSection>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <TeamSection>
          <h2>专业团队</h2>
          <p>北辰团队由一群专业的量化交易专家组成，致力于为交易者提供最专业、最可靠的计算工具。</p>
          <TeamCard>
            <TeamIcon>
              <Users size={24} />
            </TeamIcon>
            <TeamName>北辰团队</TeamName>
            <TeamRole>量化交易专家</TeamRole>
          </TeamCard>
        </TeamSection>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
      >
        <ContactSection>
          <h2>联系我们</h2>
          <p>如果您有任何问题或建议，欢迎随时联系我们。</p>
          <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
            邮箱: support@beichen-team.com<br />
            官网: www.beichen-team.com
          </p>
        </ContactSection>
      </motion.div>
    </AboutContainer>
  );
};