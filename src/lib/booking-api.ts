// Booking API utilities
// These functions will call backend API endpoints when available
// For now, they use localStorage as a fallback

// Booking types - using types from src/types/booking.ts
interface BookingSession {
  id?: string;
  currentStep: number;
  totalSteps: number;
  mode: 'booking' | 'brief';
  selectedBriefType?: string | null;
  briefStep: number;
  selectedServiceCategory?: string | null;
  selectedService?: string | null;
  currentCategoryIndex: number;
  isCompleted: boolean;
  answers: { [key: string]: string | string[] | object };
  multiSelectGroups: { [key: string]: string[] };
  selectedItems?: { [categoryId: string]: string[] };
  userId?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface BookingAnswer {
  [key: string]: string | string[] | object;
}

const API_BASE = '/api/booking'; // Will be configured based on backend setup

export async function createSession(): Promise<BookingSession> {
  try {
    const response = await fetch(`${API_BASE}/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    
    if (response.ok) {
      const data = await response.json() as { session: BookingSession };
      return data.session;
    }
  } catch (error) {
    console.warn('API not available, using localStorage fallback:', error);
  }

  // Fallback: Create session in localStorage
  const session: BookingSession = {
    id: `local-${Date.now()}`,
    currentStep: 0,
    totalSteps: 12,
    mode: 'booking',
    briefStep: 0,
    currentCategoryIndex: 0,
    isCompleted: false,
    answers: {},
    multiSelectGroups: {},
    selectedItems: {},
  };
  
  localStorage.setItem('booking-session', JSON.stringify(session));
  return session;
}

export async function getSession(sessionId?: string): Promise<BookingSession | null> {
  try {
    const response = await fetch(`${API_BASE}/session${sessionId ? `?id=${sessionId}` : ''}`);
    
    if (response.ok) {
      const data = await response.json() as { session: BookingSession };
      return data.session;
    }
  } catch (error) {
    console.warn('API not available, using localStorage fallback:', error);
  }

  // Fallback: Load from localStorage
  const stored = localStorage.getItem('booking-session');
  if (stored) {
    return JSON.parse(stored);
  }
  return null;
}

export async function updateSession(
  sessionId: string,
  updates: Partial<BookingSession>
): Promise<BookingSession> {
  try {
    const response = await fetch(`${API_BASE}/session`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, ...updates }),
    });
    
    if (response.ok) {
      const data = await response.json() as { session: BookingSession };
      return data.session;
    }
  } catch (error) {
    console.warn('API not available, using localStorage fallback:', error);
  }

  // Fallback: Update in localStorage
  const stored = localStorage.getItem('booking-session');
  if (stored) {
    const session: BookingSession = { ...JSON.parse(stored), ...updates };
    localStorage.setItem('booking-session', JSON.stringify(session));
    return session;
  }
  
  throw new Error('Session not found');
}

export async function saveAnswer(
  sessionId: string,
  questionKey: string,
  value: string | string[]
): Promise<void> {
  try {
    await fetch(`${API_BASE}/answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId,
        questionKey,
        value: typeof value === 'string' ? value : JSON.stringify(value),
      }),
    });
    return;
  } catch (error) {
    console.warn('API not available, using localStorage fallback:', error);
  }

  // Fallback: Save to localStorage
  const stored = localStorage.getItem('booking-session');
  if (stored) {
    const session: BookingSession = JSON.parse(stored);
    session.answers[questionKey] = value;
    localStorage.setItem('booking-session', JSON.stringify(session));
  }
}

export async function getQuestion(step: number): Promise<any> {
  try {
    const response = await fetch(`${API_BASE}/questions?step=${step}`);
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.warn('API not available, using fallback:', error);
  }

  // Fallback: Return question from static data
  // This will be replaced with actual question data
  return null;
}

export async function submitBrief(briefData: {
  briefType: string;
  answers: BookingAnswer;
  userInfo?: any;
}): Promise<void> {
  try {
    await fetch(`${API_BASE}/brief`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(briefData),
    });
    return;
  } catch (error) {
    console.warn('API not available, using localStorage fallback:', error);
  }

  // Fallback: Store in localStorage
  const submissions = JSON.parse(localStorage.getItem('brief-submissions') || '[]');
  submissions.push({ ...briefData, timestamp: new Date().toISOString() });
  localStorage.setItem('brief-submissions', JSON.stringify(submissions));
}
