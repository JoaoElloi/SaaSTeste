import {
  CalculatorInput,
  CalculatorOutput,
  ExperienceLevel,
  ProjectComplexity,
  Urgency,
} from './types';

const WORKING_WEEKS_PER_MONTH = 4.33;

const EXPERIENCE_MULTIPLIERS: Record<ExperienceLevel, number> = {
  beginner: 1.0,
  intermediate: 1.35,
  expert: 1.75,
};

const COMPLEXITY_MULTIPLIERS: Record<ProjectComplexity, number> = {
  simple: 1.0,
  medium: 1.25,
  complex: 1.6,
};

const URGENCY_MULTIPLIERS: Record<Urgency, number> = {
  normal: 1.0,
  fast: 1.2,
  rush: 1.5,
};

export function calculatePrice(input: CalculatorInput): CalculatorOutput {
  const {
    monthlyGoal,
    weeklyHours,
    experienceLevel,
    projectComplexity,
    urgency,
    monthlyExpenses,
    estimatedProjectHours = 40,
  } = input;

  // Step 1: base hourly rate
  const totalMonthlyHours = weeklyHours * WORKING_WEEKS_PER_MONTH;
  const baseHourlyRate = (monthlyGoal + monthlyExpenses) / totalMonthlyHours;

  // Step 2: multipliers
  const expMult = EXPERIENCE_MULTIPLIERS[experienceLevel];
  const compMult = COMPLEXITY_MULTIPLIERS[projectComplexity];
  const urgMult = URGENCY_MULTIPLIERS[urgency];

  // Step 3: adjusted hourly rate
  const adjustedHourlyRate = baseHourlyRate * expMult * compMult * urgMult;

  // Step 4: suggested project price
  const suggestedProjectPrice = adjustedHourlyRate * estimatedProjectHours;

  // Step 5: profit margin
  const profitMargin =
    adjustedHourlyRate > 0
      ? ((adjustedHourlyRate - baseHourlyRate) / adjustedHourlyRate) * 100
      : 0;

  // Step 6: breakdown percentages
  const totalRate = adjustedHourlyRate;
  const goalContribution = monthlyGoal / (monthlyGoal + monthlyExpenses);
  const expensesContribution = monthlyExpenses / (monthlyGoal + monthlyExpenses);

  // Premium contributions (relative to base)
  const rateAfterExp = baseHourlyRate * expMult;
  const rateAfterComp = rateAfterExp * compMult;

  const experiencePremium = ((rateAfterExp - baseHourlyRate) / totalRate) * 100;
  const complexityPremium = ((rateAfterComp - rateAfterExp) / totalRate) * 100;
  const urgencyPremium = ((adjustedHourlyRate - rateAfterComp) / totalRate) * 100;

  return {
    baseHourlyRate: round(baseHourlyRate),
    adjustedHourlyRate: round(adjustedHourlyRate),
    suggestedProjectPrice: round(suggestedProjectPrice),
    profitMargin: round(profitMargin),
    breakdown: {
      goalContribution: round(goalContribution * 100),
      expensesContribution: round(expensesContribution * 100),
      experiencePremium: round(experiencePremium),
      complexityPremium: round(complexityPremium),
      urgencyPremium: round(urgencyPremium),
    },
  };
}

function round(value: number, decimals = 2): number {
  return Math.round(value * 10 ** decimals) / 10 ** decimals;
}
