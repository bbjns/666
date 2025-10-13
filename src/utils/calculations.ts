import Decimal from 'decimal.js';

// 设置Decimal.js精度为6位小数
Decimal.set({ precision: 6, rounding: Decimal.ROUND_HALF_UP });

export interface CalculatorInputs {
  accountFunds: number;
  leverage: number;
  direction: 'long' | 'short';
  entryPrice: number;
  riskRatio: number;
  feeEstimate: number;
  profitTrigger?: number;
  reinvestmentRatio?: number;
  stopLossPrice?: number;
  profitLossRatio?: number;
  compoundRounds?: number;
}

export interface BasicCalculationResult {
  stopLossPrice: number;
  takeProfitPrice: number;
  marginUsed: number;
  fee: number;
  pnl: number;
  riskRatio: number;
  notionalValue: number;
}

export interface ProfitReinvestmentResult {
  triggerPrice: number;
  newCostPrice: number;
  additionalNotionalValue: number;
  additionalMargin: number;
  newStopLoss: number;
  newTakeProfit: number;
  newRiskRatio: number;
  totalPositionValue: number;
}

export interface CompoundInterestResult {
  rounds: Array<{
    round: number;
    totalFunds: number;
  }>;
}

export class CalculatorEngine {
  /**
   * 基础计算
   */
  static calculateBasic(inputs: CalculatorInputs): BasicCalculationResult {
    const {
      accountFunds,
      leverage,
      direction,
      entryPrice,
      riskRatio,
      feeEstimate,
      stopLossPrice,
      profitLossRatio
    } = inputs;

    const accountFundsDecimal = new Decimal(accountFunds);
    const leverageDecimal = new Decimal(leverage);
    const entryPriceDecimal = new Decimal(entryPrice);
    const riskRatioDecimal = new Decimal(riskRatio).div(100);
    const feeEstimateDecimal = new Decimal(feeEstimate).div(100);

    // 计算风险资金
    const riskAmount = accountFundsDecimal.mul(riskRatioDecimal);

    // 计算止损价
    let stopLossPriceDecimal: Decimal;
    if (stopLossPrice) {
      stopLossPriceDecimal = new Decimal(stopLossPrice);
    } else if (profitLossRatio) {
      const profitLossRatioDecimal = new Decimal(profitLossRatio);
      if (direction === 'long') {
        stopLossPriceDecimal = entryPriceDecimal.mul(
          new Decimal(1).sub(riskRatioDecimal.div(profitLossRatioDecimal))
        );
      } else {
        stopLossPriceDecimal = entryPriceDecimal.mul(
          new Decimal(1).add(riskRatioDecimal.div(profitLossRatioDecimal))
        );
      }
    } else {
      throw new Error('必须提供止损价或盈亏比');
    }

    // 计算止盈价
    let takeProfitPriceDecimal: Decimal;
    if (profitLossRatio && !stopLossPrice) {
      const profitLossRatioDecimal = new Decimal(profitLossRatio);
      if (direction === 'long') {
        takeProfitPriceDecimal = entryPriceDecimal.mul(
          new Decimal(1).add(riskRatioDecimal.mul(profitLossRatioDecimal))
        );
      } else {
        takeProfitPriceDecimal = entryPriceDecimal.mul(
          new Decimal(1).sub(riskRatioDecimal.mul(profitLossRatioDecimal))
        );
      }
    } else {
      // 如果没有盈亏比，使用1:2的默认比例
      const defaultRatio = new Decimal(2);
      if (direction === 'long') {
        takeProfitPriceDecimal = entryPriceDecimal.mul(
          new Decimal(1).add(riskRatioDecimal.mul(defaultRatio))
        );
      } else {
        takeProfitPriceDecimal = entryPriceDecimal.mul(
          new Decimal(1).sub(riskRatioDecimal.mul(defaultRatio))
        );
      }
    }

    // 计算开仓数量
    const priceDifference = entryPriceDecimal.sub(stopLossPriceDecimal).abs();
    const quantity = riskAmount.div(priceDifference);

    // 计算名义仓位价值
    const notionalValue = quantity.mul(entryPriceDecimal);

    // 计算开仓占用资金（保证金）
    const marginUsed = notionalValue.div(leverageDecimal);

    // 计算手续费
    const fee = notionalValue.mul(feeEstimateDecimal);

    // 计算平仓盈亏
    const pnl = quantity.mul(takeProfitPriceDecimal.sub(entryPriceDecimal));

    return {
      stopLossPrice: stopLossPriceDecimal.toNumber(),
      takeProfitPrice: takeProfitPriceDecimal.toNumber(),
      marginUsed: marginUsed.toNumber(),
      fee: fee.toNumber(),
      pnl: pnl.toNumber(),
      riskRatio: riskRatio,
      notionalValue: notionalValue.toNumber()
    };
  }

  /**
   * 浮盈加仓计算
   */
  static calculateProfitReinvestment(
    inputs: CalculatorInputs,
    basicResult: BasicCalculationResult
  ): ProfitReinvestmentResult {
    const {
      accountFunds,
      leverage,
      direction,
      entryPrice,
      profitTrigger,
      reinvestmentRatio
    } = inputs;

    if (!profitTrigger || !reinvestmentRatio) {
      throw new Error('浮盈加仓需要提供盈利触发比例和加仓比例');
    }

    const accountFundsDecimal = new Decimal(accountFunds);
    const leverageDecimal = new Decimal(leverage);
    const entryPriceDecimal = new Decimal(entryPrice);
    const profitTriggerDecimal = new Decimal(profitTrigger).div(100);
    const reinvestmentRatioDecimal = new Decimal(reinvestmentRatio).div(100);

    // 计算加仓触发价
    let triggerPriceDecimal: Decimal;
    if (direction === 'long') {
      triggerPriceDecimal = entryPriceDecimal.mul(
        new Decimal(1).add(profitTriggerDecimal)
      );
    } else {
      triggerPriceDecimal = entryPriceDecimal.mul(
        new Decimal(1).sub(profitTriggerDecimal)
      );
    }

    // 计算加仓资金（基于总资金的百分比）
    const reinvestmentAmount = accountFundsDecimal.mul(reinvestmentRatioDecimal);

    // 计算加仓数量
    const additionalQuantity = reinvestmentAmount.div(triggerPriceDecimal);

    // 计算加仓后的平均成本价
    const originalQuantity = basicResult.notionalValue / basicResult.stopLossPrice;
    const totalQuantity = new Decimal(originalQuantity).add(additionalQuantity);
    const totalCost = new Decimal(originalQuantity).mul(entryPriceDecimal)
      .add(additionalQuantity.mul(triggerPriceDecimal));
    const newCostPrice = totalCost.div(totalQuantity);

    // 计算名义加仓价值
    const additionalNotionalValue = additionalQuantity.mul(triggerPriceDecimal);

    // 计算加仓保证金
    const additionalMargin = additionalNotionalValue.div(leverageDecimal);

    // 计算加仓后的止损止盈价（保持相同的风险比例）
    const riskRatioDecimal = new Decimal(inputs.riskRatio).div(100);
    const priceDifference = entryPriceDecimal.sub(basicResult.stopLossPrice).abs();
    const newStopLoss = newCostPrice.sub(priceDifference);
    const newTakeProfit = newCostPrice.add(priceDifference.mul(2)); // 1:2盈亏比

    // 计算加仓后总仓位价值
    const totalPositionValue = totalQuantity.mul(triggerPriceDecimal);

    // 计算新的风险占比
    const newRiskAmount = totalPositionValue.div(leverageDecimal);
    const newRiskRatio = newRiskAmount.div(accountFundsDecimal).mul(100);

    return {
      triggerPrice: triggerPriceDecimal.toNumber(),
      newCostPrice: newCostPrice.toNumber(),
      additionalNotionalValue: additionalNotionalValue.toNumber(),
      additionalMargin: additionalMargin.toNumber(),
      newStopLoss: newStopLoss.toNumber(),
      newTakeProfit: newTakeProfit.toNumber(),
      newRiskRatio: newRiskRatio.toNumber(),
      totalPositionValue: totalPositionValue.toNumber()
    };
  }

  /**
   * 复利计算
   */
  static calculateCompoundInterest(
    inputs: CalculatorInputs,
    basicResult: BasicCalculationResult
  ): CompoundInterestResult {
    const { accountFunds, compoundRounds = 10 } = inputs;
    
    if (!compoundRounds || compoundRounds <= 0) {
      throw new Error('复利轮数必须大于0');
    }

    const accountFundsDecimal = new Decimal(accountFunds);
    const profitRate = new Decimal(basicResult.pnl).div(accountFundsDecimal);
    
    const rounds = [];
    let currentFunds = accountFundsDecimal;

    for (let i = 1; i <= compoundRounds; i++) {
      const profit = currentFunds.mul(profitRate);
      currentFunds = currentFunds.add(profit);
      
      rounds.push({
        round: i,
        totalFunds: currentFunds.toNumber()
      });
    }

    return { rounds };
  }

  /**
   * 综合计算
   */
  static calculateAll(inputs: CalculatorInputs) {
    const basicResult = this.calculateBasic(inputs);
    
    let profitReinvestmentResult: ProfitReinvestmentResult | null = null;
    let compoundInterestResult: CompoundInterestResult | null = null;

    // 如果启用了浮盈加仓
    if (inputs.profitTrigger && inputs.reinvestmentRatio) {
      profitReinvestmentResult = this.calculateProfitReinvestment(inputs, basicResult);
    }

    // 如果启用了复利计算
    if (inputs.compoundRounds && inputs.compoundRounds > 0) {
      compoundInterestResult = this.calculateCompoundInterest(inputs, basicResult);
    }

    return {
      basic: basicResult,
      profitReinvestment: profitReinvestmentResult,
      compoundInterest: compoundInterestResult
    };
  }
}