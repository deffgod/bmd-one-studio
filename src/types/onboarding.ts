// Onboarding Types

export type OnboardingMode = 'onboarding' | 'brief';

export type QuestionType = 'welcome' | 'text' | 'single' | 'multi' | 'logo-brief' | 'categories' | 'category-items' | 'review' | 'completion';

export interface OnboardingQuestion {
  type: QuestionType;
  key?: string;
  label?: string;
  message: string;
  placeholder?: string;
  options?: QuestionOption[];
  validation?: 'email' | 'url';
  optional?: boolean;
  condition?: {
    key: string;
    value: string;
  };
  dynamic?: boolean;
}

export interface QuestionOption {
  value: string;
  text: string;
}

export interface OnboardingAnswer {
  [key: string]: string | string[] | object;
}

export interface OnboardingSession {
  id?: string;
  currentStep: number;
  totalSteps: number;
  mode: OnboardingMode;
  selectedBriefType?: string | null;
  briefStep: number;
  selectedServiceCategory?: string | null;
  selectedService?: string | null;
  currentCategoryIndex: number;
  isCompleted: boolean;
  answers: OnboardingAnswer;
  multiSelectGroups: { [key: string]: string[] };
  selectedItems?: { [categoryId: string]: string[] };
}

export interface BriefSubmission {
  briefType: string;
  answers: OnboardingAnswer;
  userInfo?: {
    name?: string;
    position?: string;
    email?: string;
    telegram?: string;
    website?: string;
  };
}
