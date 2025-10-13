// Internationalization Module
const translations = {
    zh: {
        // App
        appTitle: '投机计算器',
        appSubtitle: '北辰团队专注量化.风险管理',
        
        // Navigation
        navCalculator: '计算器',
        navMember: '会员中心',
        navSettings: '设置',
        
        // Calculator
        inputParameters: '输入参数',
        calculationResults: '计算结果',
        totalFunds: '账户总资金',
        leverage: '杠杆',
        direction: '做多/做空',
        long: '做多',
        short: '做空',
        entryPrice: '开仓价',
        riskRatio: '风险占比 (%)',
        feeRate: '手续费率 (%)',
        stopLossMode: '止损模式',
        stopLossPrice: '止损价',
        riskRewardRatio: '盈亏比',
        takeProfitPrice: '止盈价',
        
        // Floating Profit Addition
        floatingProfitAddition: '浮盈加仓',
        enableFloatingAddition: '启用浮盈加仓',
        profitPercentTrigger: '盈利百分比触发 (%)',
        additionPercent: '加仓百分比 (%)',
        
        // Compound Interest
        compoundInterest: '复利计算',
        enableCompound: '启用复利计算',
        compoundRounds: '复利轮数',
        profitPerRound: '每轮盈利率 (%)',
        
        // Actions
        calculate: '计算',
        clickCalculate: '点击计算按钮查看结果',
        
        // Results
        basicCalculation: '基础计算',
        floatingAdditionCalc: '浮盈加仓计算',
        compoundCalc: '复利计算',
        
        stopLoss: '止损价',
        takeProfit: '止盈价',
        positionMargin: '开仓占用资金',
        fees: '手续费',
        profitLoss: '平仓盈亏',
        riskPercent: '风险占比',
        notionalValue: '名义仓位价值',
        
        additionTriggerPrice: '加仓触发价',
        newCostPrice: '加仓后的成本价',
        additionNotionalValue: '名义加仓价值',
        additionMargin: '加仓保证金',
        newStopLoss: '加仓后止损价',
        newTakeProfit: '加仓后止盈价',
        totalPositionValue: '加仓后总仓位价值',
        
        round: '第 {round} 轮',
        totalFundsAfter: '总资金',
        profit: '盈利',
        
        // Member
        memberLogin: '会员登录',
        memberCenter: '会员中心',
        login: '登录',
        register: '注册',
        email: '邮箱',
        password: '密码',
        confirmPassword: '确认密码',
        notLoggedIn: '未登录',
        logout: '退出登录',
        
        membershipStatus: '会员状态',
        freeMember: '免费会员',
        premiumMember: '高级会员',
        expiryDate: '到期时间',
        
        upgradeMembership: '升级会员',
        monthlyPlan: '月度会员',
        yearlyPlan: '年度会员',
        lifetimePlan: '终身会员',
        perMonth: '/月',
        perYear: '/年',
        lifetime: '/终身',
        recommended: '推荐',
        selectPlan: '选择',
        
        selectPaymentMethod: '选择支付方式',
        alipay: '支付宝',
        alipayInstructions: '请使用支付宝扫描二维码完成支付',
        usdtInstructions: '请转账到以下USDT地址',
        copy: '复制',
        
        // Settings
        settings: '设置',
        theme: '主题',
        darkBlue: '深蓝金融',
        darkGreen: '墨绿专业',
        darkPurple: '紫色尊贵',
        language: '语言',
        about: '关于',
        version: '版本: 1.0.0',
        
        // Messages
        loginSuccess: '登录成功',
        registerSuccess: '注册成功',
        logoutSuccess: '已退出登录',
        copySuccess: '复制成功',
        invalidEmail: '请输入有效的邮箱地址',
        passwordMismatch: '两次输入的密码不一致',
        fillAllFields: '请填写所有字段',
    },
    
    en: {
        // App
        appTitle: 'Speculation Calculator',
        appSubtitle: 'Beichen Team - Quant & Risk Management',
        
        // Navigation
        navCalculator: 'Calculator',
        navMember: 'Member Center',
        navSettings: 'Settings',
        
        // Calculator
        inputParameters: 'Input Parameters',
        calculationResults: 'Calculation Results',
        totalFunds: 'Total Account Funds',
        leverage: 'Leverage',
        direction: 'Long/Short',
        long: 'Long',
        short: 'Short',
        entryPrice: 'Entry Price',
        riskRatio: 'Risk Ratio (%)',
        feeRate: 'Fee Rate (%)',
        stopLossMode: 'Stop Loss Mode',
        stopLossPrice: 'Stop Loss Price',
        riskRewardRatio: 'Risk/Reward Ratio',
        takeProfitPrice: 'Take Profit Price',
        
        // Floating Profit Addition
        floatingProfitAddition: 'Floating Profit Addition',
        enableFloatingAddition: 'Enable Floating Profit Addition',
        profitPercentTrigger: 'Profit Trigger (%)',
        additionPercent: 'Addition Percent (%)',
        
        // Compound Interest
        compoundInterest: 'Compound Interest',
        enableCompound: 'Enable Compound Interest',
        compoundRounds: 'Compound Rounds',
        profitPerRound: 'Profit Per Round (%)',
        
        // Actions
        calculate: 'Calculate',
        clickCalculate: 'Click calculate button to view results',
        
        // Results
        basicCalculation: 'Basic Calculation',
        floatingAdditionCalc: 'Floating Profit Addition',
        compoundCalc: 'Compound Interest',
        
        stopLoss: 'Stop Loss',
        takeProfit: 'Take Profit',
        positionMargin: 'Position Margin',
        fees: 'Fees',
        profitLoss: 'Profit/Loss',
        riskPercent: 'Risk Percent',
        notionalValue: 'Notional Position Value',
        
        additionTriggerPrice: 'Addition Trigger Price',
        newCostPrice: 'New Cost Price',
        additionNotionalValue: 'Addition Notional Value',
        additionMargin: 'Addition Margin',
        newStopLoss: 'New Stop Loss',
        newTakeProfit: 'New Take Profit',
        totalPositionValue: 'Total Position Value',
        
        round: 'Round {round}',
        totalFundsAfter: 'Total Funds',
        profit: 'Profit',
        
        // Member
        memberLogin: 'Member Login',
        memberCenter: 'Member Center',
        login: 'Login',
        register: 'Register',
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        notLoggedIn: 'Not Logged In',
        logout: 'Logout',
        
        membershipStatus: 'Membership Status',
        freeMember: 'Free Member',
        premiumMember: 'Premium Member',
        expiryDate: 'Expiry Date',
        
        upgradeMembership: 'Upgrade Membership',
        monthlyPlan: 'Monthly Plan',
        yearlyPlan: 'Yearly Plan',
        lifetimePlan: 'Lifetime Plan',
        perMonth: '/month',
        perYear: '/year',
        lifetime: '/lifetime',
        recommended: 'Recommended',
        selectPlan: 'Select',
        
        selectPaymentMethod: 'Select Payment Method',
        alipay: 'Alipay',
        alipayInstructions: 'Please scan QR code with Alipay to complete payment',
        usdtInstructions: 'Please transfer to the following USDT address',
        copy: 'Copy',
        
        // Settings
        settings: 'Settings',
        theme: 'Theme',
        darkBlue: 'Dark Blue Finance',
        darkGreen: 'Dark Green Professional',
        darkPurple: 'Purple Premium',
        language: 'Language',
        about: 'About',
        version: 'Version: 1.0.0',
        
        // Messages
        loginSuccess: 'Login successful',
        registerSuccess: 'Registration successful',
        logoutSuccess: 'Logged out',
        copySuccess: 'Copied successfully',
        invalidEmail: 'Please enter a valid email address',
        passwordMismatch: 'Passwords do not match',
        fillAllFields: 'Please fill all fields',
    },
    
    ko: {
        // App
        appTitle: '투기 계산기',
        appSubtitle: '베이천 팀 - 퀀트 및 리스크 관리',
        
        // Navigation
        navCalculator: '계산기',
        navMember: '회원 센터',
        navSettings: '설정',
        
        // Calculator
        inputParameters: '입력 매개변수',
        calculationResults: '계산 결과',
        totalFunds: '총 계좌 자금',
        leverage: '레버리지',
        direction: '롱/숏',
        long: '롱',
        short: '숏',
        entryPrice: '진입 가격',
        riskRatio: '리스크 비율 (%)',
        feeRate: '수수료율 (%)',
        stopLossMode: '손절 모드',
        stopLossPrice: '손절 가격',
        riskRewardRatio: '손익비',
        takeProfitPrice: '이익실현 가격',
        
        // Floating Profit Addition
        floatingProfitAddition: '부동 이익 추가',
        enableFloatingAddition: '부동 이익 추가 활성화',
        profitPercentTrigger: '이익 트리거 (%)',
        additionPercent: '추가 비율 (%)',
        
        // Compound Interest
        compoundInterest: '복리',
        enableCompound: '복리 활성화',
        compoundRounds: '복리 라운드',
        profitPerRound: '라운드당 이익 (%)',
        
        // Actions
        calculate: '계산',
        clickCalculate: '결과를 보려면 계산 버튼을 클릭하세요',
        
        // Results
        basicCalculation: '기본 계산',
        floatingAdditionCalc: '부동 이익 추가',
        compoundCalc: '복리',
        
        stopLoss: '손절',
        takeProfit: '이익실현',
        positionMargin: '포지션 마진',
        fees: '수수료',
        profitLoss: '손익',
        riskPercent: '리스크 퍼센트',
        notionalValue: '명목 포지션 가치',
        
        additionTriggerPrice: '추가 트리거 가격',
        newCostPrice: '새로운 비용 가격',
        additionNotionalValue: '추가 명목 가치',
        additionMargin: '추가 마진',
        newStopLoss: '새로운 손절',
        newTakeProfit: '새로운 이익실현',
        totalPositionValue: '총 포지션 가치',
        
        round: '라운드 {round}',
        totalFundsAfter: '총 자금',
        profit: '이익',
        
        // Member
        memberLogin: '회원 로그인',
        memberCenter: '회원 센터',
        login: '로그인',
        register: '등록',
        email: '이메일',
        password: '비밀번호',
        confirmPassword: '비밀번호 확인',
        notLoggedIn: '로그인하지 않음',
        logout: '로그아웃',
        
        membershipStatus: '회원 상태',
        freeMember: '무료 회원',
        premiumMember: '프리미엄 회원',
        expiryDate: '만료일',
        
        upgradeMembership: '회원 업그레이드',
        monthlyPlan: '월간 플랜',
        yearlyPlan: '연간 플랜',
        lifetimePlan: '평생 플랜',
        perMonth: '/월',
        perYear: '/년',
        lifetime: '/평생',
        recommended: '추천',
        selectPlan: '선택',
        
        selectPaymentMethod: '결제 방법 선택',
        alipay: '알리페이',
        alipayInstructions: 'QR 코드를 스캔하여 결제를 완료하세요',
        usdtInstructions: '다음 USDT 주소로 전송하세요',
        copy: '복사',
        
        // Settings
        settings: '설정',
        theme: '테마',
        darkBlue: '다크 블루 파이낸스',
        darkGreen: '다크 그린 전문가',
        darkPurple: '퍼플 프리미엄',
        language: '언어',
        about: '정보',
        version: '버전: 1.0.0',
        
        // Messages
        loginSuccess: '로그인 성공',
        registerSuccess: '등록 성공',
        logoutSuccess: '로그아웃됨',
        copySuccess: '복사 성공',
        invalidEmail: '유효한 이메일 주소를 입력하세요',
        passwordMismatch: '비밀번호가 일치하지 않습니다',
        fillAllFields: '모든 필드를 채워주세요',
    }
};

class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'zh';
        this.init();
    }
    
    init() {
        this.updatePageLanguage();
    }
    
    setLanguage(lang) {
        if (translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('language', lang);
            this.updatePageLanguage();
            document.documentElement.lang = lang;
        }
    }
    
    translate(key, params = {}) {
        let text = translations[this.currentLang][key] || translations['zh'][key] || key;
        
        // Replace parameters
        Object.keys(params).forEach(param => {
            text = text.replace(`{${param}}`, params[param]);
        });
        
        return text;
    }
    
    updatePageLanguage() {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = this.translate(key);
        });
    }
}

// Global instance
const i18n = new I18n();
