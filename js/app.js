// Main Application Module
class App {
    constructor() {
        this.currentPage = 'calculator';
        this.init();
    }
    
    init() {
        this.setupNavigation();
        this.setupMobileMenu();
        this.setupCalculator();
        this.setupLanguageToggle();
        this.loadInitialState();
    }
    
    loadInitialState() {
        // Navigate to calculator page by default
        this.navigateToPage('calculator');
    }
    
    setupNavigation() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                const page = item.getAttribute('data-page');
                this.navigateToPage(page);
                
                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    this.closeMobileMenu();
                }
            });
        });
    }
    
    navigateToPage(page) {
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-page') === page) {
                item.classList.add('active');
            }
        });
        
        // Show corresponding page
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });
        
        const targetPage = document.getElementById(`${page}Page`);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = page;
        }
    }
    
    setupMobileMenu() {
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        const menuOverlay = document.getElementById('menuOverlay');
        
        menuToggle.addEventListener('click', () => {
            this.toggleMobileMenu();
        });
        
        menuOverlay.addEventListener('click', () => {
            this.closeMobileMenu();
        });
    }
    
    toggleMobileMenu() {
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        const menuOverlay = document.getElementById('menuOverlay');
        
        menuToggle.classList.toggle('active');
        sidebar.classList.toggle('active');
        menuOverlay.classList.toggle('active');
    }
    
    closeMobileMenu() {
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        const menuOverlay = document.getElementById('menuOverlay');
        
        menuToggle.classList.remove('active');
        sidebar.classList.remove('active');
        menuOverlay.classList.remove('active');
    }
    
    setupCalculator() {
        // Direction buttons
        const btnLong = document.getElementById('btnLong');
        const btnShort = document.getElementById('btnShort');
        
        btnLong.addEventListener('click', () => {
            btnLong.classList.add('active');
            btnShort.classList.remove('active');
        });
        
        btnShort.addEventListener('click', () => {
            btnShort.classList.add('active');
            btnLong.classList.remove('active');
        });
        
        // Stop loss mode buttons
        const btnPriceMode = document.getElementById('btnPriceMode');
        const btnRatioMode = document.getElementById('btnRatioMode');
        const stopLossPriceGroup = document.getElementById('stopLossPriceGroup');
        const riskRewardGroup = document.getElementById('riskRewardGroup');
        
        btnPriceMode.addEventListener('click', () => {
            btnPriceMode.classList.add('active');
            btnRatioMode.classList.remove('active');
            stopLossPriceGroup.classList.remove('hidden');
            riskRewardGroup.classList.add('hidden');
        });
        
        btnRatioMode.addEventListener('click', () => {
            btnRatioMode.classList.add('active');
            btnPriceMode.classList.remove('active');
            stopLossPriceGroup.classList.add('hidden');
            riskRewardGroup.classList.remove('hidden');
        });
        
        // Floating addition checkbox
        const enableFloatingAddition = document.getElementById('enableFloatingAddition');
        const floatingAdditionInputs = document.getElementById('floatingAdditionInputs');
        
        enableFloatingAddition.addEventListener('change', () => {
            if (enableFloatingAddition.checked) {
                floatingAdditionInputs.classList.remove('hidden');
            } else {
                floatingAdditionInputs.classList.add('hidden');
            }
        });
        
        // Compound interest checkbox
        const enableCompound = document.getElementById('enableCompound');
        const compoundInputs = document.getElementById('compoundInputs');
        
        enableCompound.addEventListener('change', () => {
            if (enableCompound.checked) {
                compoundInputs.classList.remove('hidden');
            } else {
                compoundInputs.classList.add('hidden');
            }
        });
        
        // Calculate button
        const calculateBtn = document.getElementById('calculateBtn');
        calculateBtn.addEventListener('click', () => {
            this.performCalculation();
        });
    }
    
    setupLanguageToggle() {
        const langBtn = document.getElementById('langBtn');
        langBtn.addEventListener('click', () => {
            this.cycleLang();
        });
        
        // Language buttons in settings
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                i18n.setLanguage(lang);
                this.updateLangButtons(lang);
            });
        });
        
        // Initialize active language button
        this.updateLangButtons(i18n.currentLang);
    }
    
    cycleLang() {
        const langs = ['zh', 'en', 'ko'];
        const currentIndex = langs.indexOf(i18n.currentLang);
        const nextIndex = (currentIndex + 1) % langs.length;
        i18n.setLanguage(langs[nextIndex]);
        this.updateLangButtons(langs[nextIndex]);
    }
    
    updateLangButtons(lang) {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            }
        });
    }
    
    getInputValues() {
        return {
            totalFunds: document.getElementById('totalFunds').value,
            leverage: document.getElementById('leverage').value,
            direction: document.querySelector('.btn-option.active[data-value]')?.getAttribute('data-value') || 'long',
            entryPrice: document.getElementById('entryPrice').value,
            riskRatio: document.getElementById('riskRatio').value,
            feeRate: document.getElementById('feeRate').value,
            stopLossMode: document.querySelector('#btnPriceMode').classList.contains('active') ? 'price' : 'ratio',
            stopLossPrice: document.getElementById('stopLossPrice').value,
            riskRewardRatio: document.getElementById('riskRewardRatioInput').value,
            takeProfitPrice: document.getElementById('takeProfitPrice').value,
            enableFloatingAddition: document.getElementById('enableFloatingAddition').checked,
            profitPercentTrigger: document.getElementById('profitPercentTrigger').value,
            additionPercent: document.getElementById('additionPercent').value,
            enableCompound: document.getElementById('enableCompound').checked,
            compoundRounds: document.getElementById('compoundRounds').value,
            profitPerRound: document.getElementById('profitPerRound').value
        };
    }
    
    performCalculation() {
        const inputs = this.getInputValues();
        const results = calculator.calculate(inputs);
        
        if (!results) {
            this.showError('Please enter valid input values.');
            return;
        }
        
        this.displayResults(results);
    }
    
    displayResults(results) {
        const resultsContent = document.getElementById('resultsContent');
        resultsContent.innerHTML = '';
        
        // Basic Calculation Results
        if (results.basic) {
            const basicSection = this.createResultSection(
                i18n.translate('basicCalculation'),
                [
                    { label: i18n.translate('stopLoss'), value: calculator.formatNumber(results.basic.stopLoss) },
                    { label: i18n.translate('takeProfit'), value: calculator.formatNumber(results.basic.takeProfit) },
                    { label: i18n.translate('positionMargin'), value: calculator.formatNumber(results.basic.positionMargin) },
                    { label: i18n.translate('fees'), value: calculator.formatNumber(results.basic.totalFees) },
                    { 
                        label: i18n.translate('profitLoss') + ' (' + i18n.translate('stopLoss') + ')', 
                        value: calculator.formatNumber(results.basic.stopLossPnL),
                        className: results.basic.stopLossPnL >= 0 ? 'positive' : 'negative'
                    },
                    { 
                        label: i18n.translate('profitLoss') + ' (' + i18n.translate('takeProfit') + ')', 
                        value: calculator.formatNumber(results.basic.takeProfitPnL),
                        className: results.basic.takeProfitPnL >= 0 ? 'positive' : 'negative'
                    },
                    { label: i18n.translate('riskPercent'), value: results.basic.riskPercent + '%' },
                    { label: i18n.translate('riskRewardRatio'), value: '1:' + results.basic.riskRewardRatio },
                    { label: i18n.translate('notionalValue'), value: calculator.formatNumber(results.basic.positionValue) }
                ]
            );
            resultsContent.appendChild(basicSection);
        }
        
        // Floating Addition Results
        if (results.floatingAddition) {
            const floatingSection = this.createResultSection(
                i18n.translate('floatingAdditionCalc'),
                [
                    { label: i18n.translate('additionTriggerPrice'), value: calculator.formatNumber(results.floatingAddition.additionTriggerPrice) },
                    { label: i18n.translate('newCostPrice'), value: calculator.formatNumber(results.floatingAddition.newCostPrice) },
                    { label: i18n.translate('additionNotionalValue'), value: calculator.formatNumber(results.floatingAddition.additionValue) },
                    { label: i18n.translate('additionMargin'), value: calculator.formatNumber(results.floatingAddition.additionMargin) },
                    { label: i18n.translate('newStopLoss'), value: calculator.formatNumber(results.floatingAddition.newStopLoss) },
                    { label: i18n.translate('newTakeProfit'), value: calculator.formatNumber(results.floatingAddition.newTakeProfit) },
                    { label: i18n.translate('riskPercent'), value: results.floatingAddition.newRiskPercent + '%' },
                    { label: i18n.translate('totalPositionValue'), value: calculator.formatNumber(results.floatingAddition.totalPositionValue) }
                ]
            );
            resultsContent.appendChild(floatingSection);
        }
        
        // Compound Interest Results
        if (results.compound && results.compound.length > 0) {
            const compoundSection = document.createElement('div');
            compoundSection.className = 'result-section';
            compoundSection.innerHTML = `<h4>${i18n.translate('compoundCalc')}</h4>`;
            
            const compoundList = document.createElement('div');
            compoundList.className = 'compound-list result-grid';
            
            results.compound.forEach(round => {
                const roundItem = document.createElement('div');
                roundItem.className = 'result-item';
                roundItem.innerHTML = `
                    <div>
                        <div class="result-label">${i18n.translate('round', { round: round.round })}</div>
                        <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.25rem;">
                            ${i18n.translate('profit')}: ${calculator.formatNumber(round.profit)} 
                            (${round.cumulativeReturn}%)
                        </div>
                    </div>
                    <div class="result-value positive">${calculator.formatNumber(round.totalFunds)}</div>
                `;
                compoundList.appendChild(roundItem);
            });
            
            compoundSection.appendChild(compoundList);
            resultsContent.appendChild(compoundSection);
        }
    }
    
    createResultSection(title, items) {
        const section = document.createElement('div');
        section.className = 'result-section';
        
        const titleEl = document.createElement('h4');
        titleEl.textContent = title;
        section.appendChild(titleEl);
        
        const grid = document.createElement('div');
        grid.className = 'result-grid';
        
        items.forEach(item => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            
            const label = document.createElement('span');
            label.className = 'result-label';
            label.textContent = item.label;
            
            const value = document.createElement('span');
            value.className = 'result-value' + (item.className ? ' ' + item.className : '');
            value.textContent = item.value;
            
            resultItem.appendChild(label);
            resultItem.appendChild(value);
            grid.appendChild(resultItem);
        });
        
        section.appendChild(grid);
        return section;
    }
    
    showError(message) {
        memberManager.showMessage(message, 'error');
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
});
