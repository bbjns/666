import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  zh: {
    translation: {
      appName: '投机计算器',
      signature: '北辰团队专注量化·风险管理',
      menu: {
        calculator: '计算器',
        account: '账户',
        settings: '设置',
        about: '关于'
      },
      calculator: {
        totalFunds: '账户总资金',
        leverage: '杠杆',
        direction: '做多/做空',
        openPrice: '开仓价',
        riskRatio: '风险占比',
        feeEstimate: '手续费估算',
        profitAddPosition: '浮赢加仓',
        compoundInterest: '复利计算',
        stopLoss: '止损价',
        profitLossRatio: '盈亏比',
        calculate: '计算',
        clear: '清空',
        long: '做多',
        short: '做空'
      },
      results: {
        basicCalculation: '基础计算',
        stopLossPrice: '止损价',
        takeProfitPrice: '止盈价',
        positionMargin: '开仓占用资金',
        tradingFee: '手续费',
        profitLoss: '平仓盈亏',
        riskPercentage: '风险占比',
        nominalPositionValue: '名义仓位价值',
        profitAddPosition: '浮盈加仓计算',
        addPositionTriggerPrice: '加仓触发价',
        newCostPrice: '加仓后成本价',
        addPositionValue: '名义加仓价值',
        addPositionMargin: '加仓保证金',
        newStopLossPrice: '加仓后止损价',
        newTakeProfitPrice: '加仓后止盈价',
        newRiskPercentage: '加仓后风险占比',
        totalPositionValue: '加仓后总仓位价值',
        compoundCalculation: '复利计算',
        round: '第{{round}}轮',
        totalFunds: '总资金'
      },
      theme: {
        dark: '深色',
        light: '浅色',
        gold: '金色'
      },
      auth: {
        login: '登录',
        register: '注册',
        email: '邮箱',
        password: '密码',
        confirmPassword: '确认密码',
        forgotPassword: '忘记密码',
        memberUpgrade: '会员升级',
        usdtPayment: 'USDT支付',
        alipayPayment: '支付宝支付'
      },
      common: {
        save: '保存',
        cancel: '取消',
        confirm: '确认',
        back: '返回',
        next: '下一步',
        loading: '加载中...',
        error: '错误',
        success: '成功',
        warning: '警告'
      }
    }
  },
  en: {
    translation: {
      appName: 'Speculation Calculator',
      signature: 'Beichen Team - Professional Quantitative Risk Management',
      menu: {
        calculator: 'Calculator',
        account: 'Account',
        settings: 'Settings',
        about: 'About'
      },
      calculator: {
        totalFunds: 'Total Funds',
        leverage: 'Leverage',
        direction: 'Long/Short',
        openPrice: 'Open Price',
        riskRatio: 'Risk Ratio',
        feeEstimate: 'Fee Estimate',
        profitAddPosition: 'Profit Add Position',
        compoundInterest: 'Compound Interest',
        stopLoss: 'Stop Loss',
        profitLossRatio: 'P/L Ratio',
        calculate: 'Calculate',
        clear: 'Clear',
        long: 'Long',
        short: 'Short'
      },
      results: {
        basicCalculation: 'Basic Calculation',
        stopLossPrice: 'Stop Loss Price',
        takeProfitPrice: 'Take Profit Price',
        positionMargin: 'Position Margin',
        tradingFee: 'Trading Fee',
        profitLoss: 'P&L',
        riskPercentage: 'Risk Percentage',
        nominalPositionValue: 'Nominal Position Value',
        profitAddPosition: 'Profit Add Position',
        addPositionTriggerPrice: 'Add Position Trigger Price',
        newCostPrice: 'New Cost Price',
        addPositionValue: 'Add Position Value',
        addPositionMargin: 'Add Position Margin',
        newStopLossPrice: 'New Stop Loss Price',
        newTakeProfitPrice: 'New Take Profit Price',
        newRiskPercentage: 'New Risk Percentage',
        totalPositionValue: 'Total Position Value',
        compoundCalculation: 'Compound Calculation',
        round: 'Round {{round}}',
        totalFunds: 'Total Funds'
      },
      theme: {
        dark: 'Dark',
        light: 'Light',
        gold: 'Gold'
      },
      auth: {
        login: 'Login',
        register: 'Register',
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        forgotPassword: 'Forgot Password',
        memberUpgrade: 'Member Upgrade',
        usdtPayment: 'USDT Payment',
        alipayPayment: 'Alipay Payment'
      },
      common: {
        save: 'Save',
        cancel: 'Cancel',
        confirm: 'Confirm',
        back: 'Back',
        next: 'Next',
        loading: 'Loading...',
        error: 'Error',
        success: 'Success',
        warning: 'Warning'
      }
    }
  },
  ko: {
    translation: {
      appName: '투기 계산기',
      signature: '북진팀 - 전문적 정량적 리스크 관리',
      menu: {
        calculator: '계산기',
        account: '계정',
        settings: '설정',
        about: '소개'
      },
      calculator: {
        totalFunds: '총 자금',
        leverage: '레버리지',
        direction: '롱/숏',
        openPrice: '진입가',
        riskRatio: '위험 비율',
        feeEstimate: '수수료 추정',
        profitAddPosition: '수익 추가 포지션',
        compoundInterest: '복리 계산',
        stopLoss: '손절가',
        profitLossRatio: '손익비',
        calculate: '계산',
        clear: '초기화',
        long: '롱',
        short: '숏'
      },
      results: {
        basicCalculation: '기본 계산',
        stopLossPrice: '손절가',
        takeProfitPrice: '익절가',
        positionMargin: '포지션 마진',
        tradingFee: '거래 수수료',
        profitLoss: '손익',
        riskPercentage: '위험 비율',
        nominalPositionValue: '명목 포지션 가치',
        profitAddPosition: '수익 추가 포지션',
        addPositionTriggerPrice: '추가 포지션 트리거 가격',
        newCostPrice: '새로운 평균가',
        addPositionValue: '추가 포지션 가치',
        addPositionMargin: '추가 포지션 마진',
        newStopLossPrice: '새로운 손절가',
        newTakeProfitPrice: '새로운 익절가',
        newRiskPercentage: '새로운 위험 비율',
        totalPositionValue: '총 포지션 가치',
        compoundCalculation: '복리 계산',
        round: '{{round}}라운드',
        totalFunds: '총 자금'
      },
      theme: {
        dark: '다크',
        light: '라이트',
        gold: '골드'
      },
      auth: {
        login: '로그인',
        register: '회원가입',
        email: '이메일',
        password: '비밀번호',
        confirmPassword: '비밀번호 확인',
        forgotPassword: '비밀번호 찾기',
        memberUpgrade: '멤버십 업그레이드',
        usdtPayment: 'USDT 결제',
        alipayPayment: '알리페이 결제'
      },
      common: {
        save: '저장',
        cancel: '취소',
        confirm: '확인',
        back: '뒤로',
        next: '다음',
        loading: '로딩중...',
        error: '오류',
        success: '성공',
        warning: '경고'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'zh',
    fallbackLng: 'zh',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;