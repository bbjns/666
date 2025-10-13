// Calculator Module - Advanced Contract Calculator Logic
class ContractCalculator {
    constructor() {
        this.precision = 6; // 6 decimal places
    }
    
    // Utility function to round to specified precision
    round(num, decimals = this.precision) {
        return Number(Math.round(num + 'e' + decimals) + 'e-' + decimals);
    }
    
    // Format number for display
    formatNumber(num, decimals = this.precision) {
        return this.round(num, decimals).toFixed(decimals);
    }
    
    // Calculate basic position metrics
    calculateBasicPosition(params) {
        const {
            totalFunds,
            leverage,
            direction, // 'long' or 'short'
            entryPrice,
            riskRatio, // percentage
            feeRate, // percentage
            stopLossPrice,
            takeProfitPrice,
            useRiskReward,
            riskRewardRatio
        } = params;
        
        // Calculate stop loss and take profit prices
        let finalStopLoss = stopLossPrice;
        let finalTakeProfit = takeProfitPrice;
        
        if (useRiskReward && riskRewardRatio) {
            // Calculate based on risk/reward ratio
            const stopLossDistance = Math.abs(entryPrice - stopLossPrice);
            const takeProfitDistance = stopLossDistance * riskRewardRatio;
            
            if (direction === 'long') {
                finalTakeProfit = entryPrice + takeProfitDistance;
            } else {
                finalTakeProfit = entryPrice - takeProfitDistance;
            }
        }
        
        // Calculate risk amount
        const riskAmount = totalFunds * (riskRatio / 100);
        
        // Calculate position size based on risk
        const stopLossDistance = Math.abs(entryPrice - finalStopLoss);
        const stopLossPercent = stopLossDistance / entryPrice;
        
        // Position size = Risk Amount / (Stop Loss % * Leverage)
        const positionValue = riskAmount / stopLossPercent;
        
        // Position margin (collateral required)
        const positionMargin = positionValue / leverage;
        
        // Ensure position margin doesn't exceed total funds
        const actualPositionMargin = Math.min(positionMargin, totalFunds);
        const actualPositionValue = actualPositionMargin * leverage;
        
        // Calculate quantity
        const quantity = actualPositionValue / entryPrice;
        
        // Calculate fees
        const openFee = actualPositionValue * (feeRate / 100);
        const closeFee = actualPositionValue * (feeRate / 100);
        const totalFees = openFee + closeFee;
        
        // Calculate P&L at stop loss
        let stopLossPnL;
        if (direction === 'long') {
            stopLossPnL = (finalStopLoss - entryPrice) * quantity;
        } else {
            stopLossPnL = (entryPrice - finalStopLoss) * quantity;
        }
        stopLossPnL -= totalFees;
        
        // Calculate P&L at take profit
        let takeProfitPnL;
        if (direction === 'long') {
            takeProfitPnL = (finalTakeProfit - entryPrice) * quantity;
        } else {
            takeProfitPnL = (entryPrice - finalTakeProfit) * quantity;
        }
        takeProfitPnL -= totalFees;
        
        // Calculate actual risk ratio
        const actualRiskRatio = Math.abs(stopLossPnL) / totalFunds * 100;
        
        // Calculate actual risk/reward ratio
        const actualRiskRewardRatio = Math.abs(takeProfitPnL / stopLossPnL);
        
        return {
            stopLoss: this.round(finalStopLoss),
            takeProfit: this.round(finalTakeProfit),
            positionMargin: this.round(actualPositionMargin),
            positionValue: this.round(actualPositionValue),
            quantity: this.round(quantity),
            openFee: this.round(openFee),
            closeFee: this.round(closeFee),
            totalFees: this.round(totalFees),
            stopLossPnL: this.round(stopLossPnL),
            takeProfitPnL: this.round(takeProfitPnL),
            riskPercent: this.round(actualRiskRatio, 2),
            riskRewardRatio: this.round(actualRiskRewardRatio, 2)
        };
    }
    
    // Calculate floating profit position addition
    calculateFloatingAddition(params, basicResult) {
        const {
            totalFunds,
            leverage,
            direction,
            entryPrice,
            feeRate,
            profitPercentTrigger,
            additionPercent,
            stopLossPrice,
            takeProfitPrice
        } = params;
        
        // Calculate trigger price based on profit percentage
        const profitTriggerAmount = totalFunds * (profitPercentTrigger / 100);
        const priceMove = profitTriggerAmount / basicResult.quantity;
        
        let additionTriggerPrice;
        if (direction === 'long') {
            additionTriggerPrice = entryPrice + priceMove;
        } else {
            additionTriggerPrice = entryPrice - priceMove;
        }
        
        // Calculate addition position
        const additionFunds = totalFunds * (additionPercent / 100);
        const additionValue = additionFunds * leverage;
        const additionQuantity = additionValue / additionTriggerPrice;
        
        // Calculate addition fees
        const additionOpenFee = additionValue * (feeRate / 100);
        const additionCloseFee = additionValue * (feeRate / 100);
        const additionTotalFees = additionOpenFee + additionCloseFee;
        
        // Calculate new average entry price
        const totalQuantity = basicResult.quantity + additionQuantity;
        const totalCost = (entryPrice * basicResult.quantity) + (additionTriggerPrice * additionQuantity);
        const newCostPrice = totalCost / totalQuantity;
        
        // Calculate new stop loss and take profit
        const originalStopDistance = Math.abs(entryPrice - stopLossPrice);
        const originalTakeProfitDistance = Math.abs(entryPrice - takeProfitPrice);
        
        let newStopLoss, newTakeProfit;
        if (direction === 'long') {
            newStopLoss = newCostPrice - originalStopDistance;
            newTakeProfit = newCostPrice + originalTakeProfitDistance;
        } else {
            newStopLoss = newCostPrice + originalStopDistance;
            newTakeProfit = newCostPrice - originalTakeProfitDistance;
        }
        
        // Calculate new position value
        const totalPositionValue = basicResult.positionValue + additionValue;
        const totalMargin = basicResult.positionMargin + additionFunds;
        
        // Calculate new risk
        let newStopLossPnL;
        if (direction === 'long') {
            newStopLossPnL = (newStopLoss - newCostPrice) * totalQuantity;
        } else {
            newStopLossPnL = (newCostPrice - newStopLoss) * totalQuantity;
        }
        newStopLossPnL -= (basicResult.totalFees + additionTotalFees);
        
        const newRiskPercent = Math.abs(newStopLossPnL) / totalFunds * 100;
        
        return {
            additionTriggerPrice: this.round(additionTriggerPrice),
            additionValue: this.round(additionValue),
            additionQuantity: this.round(additionQuantity),
            additionMargin: this.round(additionFunds),
            additionFees: this.round(additionTotalFees),
            newCostPrice: this.round(newCostPrice),
            newStopLoss: this.round(newStopLoss),
            newTakeProfit: this.round(newTakeProfit),
            totalQuantity: this.round(totalQuantity),
            totalPositionValue: this.round(totalPositionValue),
            totalMargin: this.round(totalMargin),
            newRiskPercent: this.round(newRiskPercent, 2)
        };
    }
    
    // Calculate compound interest
    calculateCompoundInterest(params) {
        const {
            totalFunds,
            compoundRounds,
            profitPerRound // percentage
        } = params;
        
        const results = [];
        let currentFunds = totalFunds;
        
        for (let i = 1; i <= compoundRounds; i++) {
            const profit = currentFunds * (profitPerRound / 100);
            currentFunds += profit;
            
            results.push({
                round: i,
                profit: this.round(profit),
                totalFunds: this.round(currentFunds),
                cumulativeProfit: this.round(currentFunds - totalFunds),
                cumulativeReturn: this.round((currentFunds - totalFunds) / totalFunds * 100, 2)
            });
        }
        
        return results;
    }
    
    // Main calculation function
    calculate(inputs) {
        const params = {
            totalFunds: parseFloat(inputs.totalFunds) || 0,
            leverage: parseFloat(inputs.leverage) || 1,
            direction: inputs.direction || 'long',
            entryPrice: parseFloat(inputs.entryPrice) || 0,
            riskRatio: parseFloat(inputs.riskRatio) || 0,
            feeRate: parseFloat(inputs.feeRate) || 0,
            stopLossPrice: parseFloat(inputs.stopLossPrice) || 0,
            takeProfitPrice: parseFloat(inputs.takeProfitPrice) || 0,
            useRiskReward: inputs.stopLossMode === 'ratio',
            riskRewardRatio: parseFloat(inputs.riskRewardRatio) || 2
        };
        
        // Validate inputs
        if (params.totalFunds <= 0 || params.entryPrice <= 0) {
            return null;
        }
        
        // Basic calculation
        const basicResult = this.calculateBasicPosition(params);
        
        const results = {
            basic: basicResult
        };
        
        // Floating addition calculation
        if (inputs.enableFloatingAddition) {
            params.profitPercentTrigger = parseFloat(inputs.profitPercentTrigger) || 0;
            params.additionPercent = parseFloat(inputs.additionPercent) || 0;
            
            if (params.profitPercentTrigger > 0 && params.additionPercent > 0) {
                results.floatingAddition = this.calculateFloatingAddition(params, basicResult);
            }
        }
        
        // Compound interest calculation
        if (inputs.enableCompound) {
            params.compoundRounds = parseInt(inputs.compoundRounds) || 0;
            params.profitPerRound = parseFloat(inputs.profitPerRound) || 0;
            
            if (params.compoundRounds > 0 && params.profitPerRound > 0) {
                results.compound = this.calculateCompoundInterest(params);
            }
        }
        
        return results;
    }
}

// Global calculator instance
const calculator = new ContractCalculator();
