// Booking Types (renamed from Onboarding)

export type BookingMode = 'booking' | 'brief';

export type QuestionType = 'welcome' | 'text' | 'single' | 'multi' | 'logo-brief' | 'categories' | 'category-items' | 'review' | 'completion';

export interface BookingQuestion {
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

export interface BookingAnswer {
  [key: string]: string | string[] | object;
}

export interface BookingSession {
  id?: string;
  currentStep: number;
  totalSteps: number;
  mode: BookingMode;
  selectedBriefType?: string | null;
  briefStep: number;
  selectedServiceCategory?: string | null;
  selectedService?: string | null;
  currentCategoryIndex: number;
  isCompleted: boolean;
  answers: BookingAnswer;
  multiSelectGroups: { [key: string]: string[] };
  selectedItems?: { [categoryId: string]: string[] };
}

export interface BriefSubmission {
  briefType: string;
  answers: BookingAnswer;
  userInfo?: {
    name?: string;
    position?: string;
    email?: string;
    telegram?: string;
    website?: string;
  };
}
