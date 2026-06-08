export interface BusinessScenario {
  id: string;
  name: string;
  category: string;
  icon: string;
  initialInvestment: number;
  monthlyRevenue: number;
  monthlyCosts: number;
  pros: string[];
  cons: string[];
  isCustom?: boolean;
}

export interface ROIResult {
  monthlyNetProfit: number;
  annualNetProfit: number;
  roiAnnualPercentage: number;
  paybackPeriodMonths: number;
  investmentMultiplier3Years: number;
  isProfitable: boolean;
}
