// ===========================
// Calculator Types
// ===========================

export type ExperienceLevel = 'beginner' | 'intermediate' | 'expert';
export type ProjectComplexity = 'simple' | 'medium' | 'complex';
export type Urgency = 'normal' | 'fast' | 'rush';
export type JustificationTone = 'formal' | 'friendly' | 'persuasive';

export interface CalculatorInput {
  monthlyGoal: number;
  weeklyHours: number;
  experienceLevel: ExperienceLevel;
  projectComplexity: ProjectComplexity;
  urgency: Urgency;
  monthlyExpenses: number;
  estimatedProjectHours?: number;
}

export interface BreakdownDetails {
  goalContribution: number;
  expensesContribution: number;
  experiencePremium: number;
  complexityPremium: number;
  urgencyPremium: number;
}

export interface CalculatorOutput {
  baseHourlyRate: number;
  adjustedHourlyRate: number;
  suggestedProjectPrice: number;
  profitMargin: number;
  breakdown: BreakdownDetails;
}

// ===========================
// AI Types
// ===========================

export interface JustificationInput {
  adjustedHourlyRate: number;
  experienceLevel: string;
  projectComplexity: string;
  urgency: string;
  tone: JustificationTone;
  projectDescription: string;
}

export interface ContractInput {
  clientName: string;
  freelancerName: string;
  projectDescription: string;
  totalPrice: number;
  paymentTerms: string;
  deadline: string;
  revisionsAllowed: number;
}

export interface ContractSection {
  heading: string;
  body: string;
}

export interface ContractOutput {
  title: string;
  parties: {
    freelancer: string;
    client: string;
  };
  sections: ContractSection[];
}
