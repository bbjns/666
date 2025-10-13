// 投机计算器核心计算逻辑
export interface CalculatorInputs {
  totalFunds: number;           // 账户总资金
  leverage: number;             // 杠杆
  direction: 'long' | 'short';  // 做多/做空
  openPrice: number;            // 开仓价
  riskRatio: number;            // 风险占比 (%)
  feeRate: number;              // 手续费率 (%)
  stopLossPrice?: number;       // 止损价
  profitLossRatio?: number;     // 盈亏比
  profitAddPositionEnabled: boolean; // 是否启用浮盈加仓
  profitAddPositionTrigger: number;  // 浮盈加仓触发百分比
  profitAddPositionRatio: number;    // 浮盈加仓比例
  compoundInterestEnabled: boolean;  // 是否启用复利计算
  compoundRounds: number;       // 复利计算轮数
}

export interface BasicCalculationResult {
  stopLossPrice: number;
  takeProfitPrice: number;
  positionMargin: number;
  tradingFee: number;
  profitLoss: number;
  riskPercentage: number;
  nominalPositionValue: number;
}

export interface ProfitAddPositionResult {
  addPositionTriggerPrice: number;
  newCostPrice: number;
  addPositionValue: number;
  addPositionMargin: number;
  newStopLossPrice: number;
  newTakeProfitPrice: number;
  newRiskPercentage: number;
  totalPositionValue: number;
}

export interface CompoundInterestResult {
  round: number;
  totalFunds: number;
  profit: number;
  cumulativeProfit: number;
}

export class SpeculationCalculator {
  private static readonly PRECISION = 6; // 小数点后6位精度

  /**
   * 基础计算
   */
  static calculateBasic(inputs: CalculatorInputs): BasicCalculationResult {
    const { totalFunds, leverage, direction, openPrice, riskRatio, feeRate, stopLossPrice, profitLossRatio } = inputs;
    
    // 计算开仓占用资金
    const positionMargin = this.roundToPrecision((totalFunds * riskRatio) / 100);
    
    // 计算名义仓位价值
    const nominalPositionValue = this.roundToPrecision(positionMargin * leverage);
    
    // 计算手续费
    const tradingFee = this.roundToPrecision(nominalPositionValue * feeRate / 100);
    
    // 计算止损价和止盈价
    let calculatedStopLossPrice: number;
    let takeProfitPrice: number;
    
    if (stopLossPrice !== undefined) {
      calculatedStopLossPrice = stopLossPrice;
      // 根据止损价计算止盈价（假设盈亏比为1:2）
      const stopLossDistance = Math.abs(openPrice - calculatedStopLossPrice);
      takeProfitPrice = direction === 'long' 
        ? this.roundToPrecision(openPrice + stopLossDistance * 2)
        : this.roundToPrecision(openPrice - stopLossDistance * 2);
    } else if (profitLossRatio !== undefined) {
      // 根据盈亏比计算止损价和止盈价
      const riskAmount = positionMargin;
      const stopLossDistance = riskAmount / (nominalPositionValue / openPrice);
      calculatedStopLossPrice = direction === 'long'
        ? this.roundToPrecision(openPrice - stopLossDistance)
        : this.roundToPrecision(openPrice + stopLossDistance);
      takeProfitPrice = direction === 'long'
        ? this.roundToPrecision(openPrice + stopLossDistance * profitLossRatio)
        : this.roundToPrecision(openPrice - stopLossDistance * profitLossRatio);
    } else {
      throw new Error('必须提供止损价或盈亏比');
    }
    
    // 计算平仓盈亏
    const priceDifference = direction === 'long' 
      ? takeProfitPrice - openPrice 
      : openPrice - takeProfitPrice;
    const profitLoss = this.roundToPrecision((nominalPositionValue / openPrice) * priceDifference);
    
    // 计算实际风险占比
    const actualRiskPercentage = this.roundToPrecision((positionMargin / totalFunds) * 100);
    
    return {
      stopLossPrice: calculatedStopLossPrice,
      takeProfitPrice,
      positionMargin,
      tradingFee,
      profitLoss,
      riskPercentage: actualRiskPercentage,
      nominalPositionValue
    };
  }

  /**
   * 浮盈加仓计算
   */
  static calculateProfitAddPosition(inputs: CalculatorInputs, basicResult: BasicCalculationResult): ProfitAddPositionResult {
    const { totalFunds, leverage, direction, openPrice, profitAddPositionTrigger, profitAddPositionRatio } = inputs;
    
    // 计算加仓触发价
    const profitPercentage = profitAddPositionTrigger / 100;
    const addPositionTriggerPrice = direction === 'long'
      ? this.roundToPrecision(openPrice * (1 + profitPercentage))
      : this.roundToPrecision(openPrice * (1 - profitPercentage));
    
    // 计算加仓金额（基于总资金的百分比）
    const addPositionAmount = this.roundToPrecision(totalFunds * profitAddPositionRatio / 100);
    
    // 计算加仓后的成本价
    const originalPositionSize = basicResult.nominalPositionValue / openPrice;
    const addPositionSize = (addPositionAmount * leverage) / addPositionTriggerPrice;
    const totalPositionSize = originalPositionSize + addPositionSize;
    const totalCost = (originalPositionSize * openPrice) + (addPositionSize * addPositionTriggerPrice);
    const newCostPrice = this.roundToPrecision(totalCost / totalPositionSize);
    
    // 计算加仓后的名义价值
    const addPositionValue = this.roundToPrecision(addPositionSize * addPositionTriggerPrice);
    const addPositionMargin = this.roundToPrecision(addPositionAmount);
    
    // 计算加仓后的止损止盈价
    const stopLossDistance = Math.abs(newCostPrice - basicResult.stopLossPrice);
    const newStopLossPrice = basicResult.stopLossPrice;
    const newTakeProfitPrice = direction === 'long'
      ? this.roundToPrecision(newCostPrice + stopLossDistance * 2)
      : this.roundToPrecision(newCostPrice - stopLossDistance * 2);
    
    // 计算加仓后的风险占比
    const totalMargin = basicResult.positionMargin + addPositionMargin;
    const newRiskPercentage = this.roundToPrecision((totalMargin / totalFunds) * 100);
    
    // 计算加仓后总仓位价值
    const totalPositionValue = this.roundToPrecision(totalPositionSize * newCostPrice);
    
    return {
      addPositionTriggerPrice,
      newCostPrice,
      addPositionValue,
      addPositionMargin,
      newStopLossPrice,
      newTakeProfitPrice,
      newRiskPercentage,
      totalPositionValue
    };
  }

  /**
   * 复利计算
   */
  static calculateCompoundInterest(inputs: CalculatorInputs, basicResult: BasicCalculationResult): CompoundInterestResult[] {
    const { totalFunds, compoundRounds } = inputs;
    const results: CompoundInterestResult[] = [];
    
    let currentFunds = totalFunds;
    let cumulativeProfit = 0;
    
    for (let round = 1; round <= compoundRounds; round++) {
      // 假设每轮复利收益率为基础计算的盈亏比
      const profitRate = basicResult.profitLoss / basicResult.positionMargin;
      const profit = this.roundToPrecision(currentFunds * profitRate);
      currentFunds = this.roundToPrecision(currentFunds + profit);
      cumulativeProfit = this.roundToPrecision(cumulativeProfit + profit);
      
      results.push({
        round,
        totalFunds: currentFunds,
        profit,
        cumulativeProfit
      });
    }
    
    return results;
  }

  /**
   * 综合计算
   */
  static calculateAll(inputs: CalculatorInputs) {
    const basicResult = this.calculateBasic(inputs);
    
    let profitAddPositionResult: ProfitAddPositionResult | null = null;
    if (inputs.profitAddPositionEnabled) {
      profitAddPositionResult = this.calculateProfitAddPosition(inputs, basicResult);
    }
    
    let compoundInterestResults: CompoundInterestResult[] = [];
    if (inputs.compoundInterestEnabled) {
      compoundInterestResults = this.calculateCompoundInterest(inputs, basicResult);
    }
    
    return {
      basic: basicResult,
      profitAddPosition: profitAddPositionResult,
      compoundInterest: compoundInterestResults
    };
  }

  /**
   * 四舍五入到指定精度
   */
  private static roundToPrecision(value: number): number {
    return Math.round(value * Math.pow(10, this.PRECISION)) / Math.pow(10, this.PRECISION);
  }

  /**
   * 验证输入参数
   */
  static validateInputs(inputs: CalculatorInputs): string[] {
    const errors: string[] = [];
    
    if (inputs.totalFunds <= 0) {
      errors.push('账户总资金必须大于0');
    }
    
    if (inputs.leverage <= 0) {
      errors.push('杠杆必须大于0');
    }
    
    if (inputs.openPrice <= 0) {
      errors.push('开仓价必须大于0');
    }
    
    if (inputs.riskRatio <= 0 || inputs.riskRatio > 100) {
      errors.push('风险占比必须在0-100之间');
    }
    
    if (inputs.feeRate < 0) {
      errors.push('手续费率不能为负数');
    }
    
    if (inputs.stopLossPrice === undefined && inputs.profitLossRatio === undefined) {
      errors.push('必须提供止损价或盈亏比');
    }
    
    if (inputs.stopLossPrice !== undefined && inputs.profitLossRatio !== undefined) {
      errors.push('止损价和盈亏比只能选择其中一个');
    }
    
    if (inputs.profitAddPositionEnabled) {
      if (inputs.profitAddPositionTrigger <= 0) {
        errors.push('浮盈加仓触发百分比必须大于0');
      }
      if (inputs.profitAddPositionRatio <= 0 || inputs.profitAddPositionRatio > 100) {
        errors.push('浮盈加仓比例必须在0-100之间');
      }
    }
    
    if (inputs.compoundInterestEnabled) {
      if (inputs.compoundRounds <= 0) {
        errors.push('复利计算轮数必须大于0');
      }
    }
    
    return errors;
  }
}