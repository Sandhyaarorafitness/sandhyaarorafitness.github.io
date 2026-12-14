export type FitnessGoalOption =
  | 'Fat loss'
  | 'Weight management'
  | 'Toning and energy'
  | 'General healthy eating';

export type FoodPreferenceOption =
  | 'Vegetarian'
  | 'Non-Vegetarian'
  | 'Both / Flexible';

export interface LeadCapturePayload {
  fullName: string;
  email: string;
  fitnessGoal: string;
  foodPreference?: string;
  whatsapp?: string;
  marketingConsent: boolean;
  honeypot?: string;
  resourceSlug?: string;
  pdfUrl?: string;
  foundVia?: string;
  successMessage?: string;
}

export interface LeadSubmitResult {
  ok: boolean;
  code: 'SUCCESS' | 'HONEYPOT' | 'VALIDATION_ERROR' | 'NETWORK_ERROR';
  message: string;
  pdfUrl?: string;
}

/**
 * Existing production Google Apps Script endpoint used across sandhyaarorafitness.com
 * (`scripts/lead-form.js` and `online-personal-fitness-trainer/index.html`) so all
 * resource leads land cleanly in the same Google Sheet alongside page URL & UTM context.
 */
export const GOOGLE_SHEETS_EXEC_URL =
  'https://script.google.com/macros/s/AKfycbwUtjpjCxXJe-E-NOWtlKyZorZU4hQ7Fa_U3CI2YgiRATSXuSSYaq11ulRipfv17rBLEw/exec';

export const RESOURCE_SLUG = '7-day-indian-fat-loss-meal-planner';
export const RESOURCE_PDF_URL = '/assets/downloads/free-7-day-indian-fat-loss-meal-planner.pdf';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLeadPayload(payload: LeadCapturePayload): string | null {
  if (!payload.fullName || payload.fullName.trim().length < 2) {
    return 'Please enter your full name so we can prepare your guide.';
  }
  if (!payload.email || !EMAIL_RE.test(payload.email.trim())) {
    return 'Please enter a valid email address.';
  }
  if (!payload.fitnessGoal) {
    return 'Please select an option so we can tailor your confirmation.';
  }
  if (payload.whatsapp && payload.whatsapp.trim().length > 0) {
    const cleaned = payload.whatsapp.replace(/[\s()-]/g, '');
    if (!/^\+?[0-9]{7,15}$/.test(cleaned)) {
      return 'If adding a WhatsApp number, please enter valid digits with country code (e.g. +91 98765 43210).';
    }
  }
  return null;
}

/**
 * Submits lead details via FormData POST to the existing Google Sheets Apps Script Web App
 * using the exact core column names (`name`, `email`, `phone`, `page_url`, `page_title`, UTM tags)
 * plus resource attribution fields (`fitness_goal`, `food_preference`, `resource_downloaded`, `found_via`).
 */
export async function submitLeadToGoogleSheet(
  payload: LeadCapturePayload
): Promise<LeadSubmitResult> {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      ok: false,
      code: 'HONEYPOT',
      message: 'Submission could not be verified. Please reload the page and try again.',
    };
  }

  const validationError = validateLeadPayload(payload);
  if (validationError) {
    return {
      ok: false,
      code: 'VALIDATION_ERROR',
      message: validationError,
    };
  }

  const targetResourceSlug = payload.resourceSlug || RESOURCE_SLUG;
  const targetPdfUrl = payload.pdfUrl || RESOURCE_PDF_URL;
  const targetFoundVia = payload.foundVia || 'Free 7-Day Indian Meal Planner PDF Gate';

  const formData = new FormData();
  formData.append('name', payload.fullName.trim());
  formData.append('email', payload.email.trim().toLowerCase());
  formData.append('phone', (payload.whatsapp || '').trim());
  formData.append('fitness_goal', payload.fitnessGoal);
  formData.append('food_preference', payload.foodPreference || 'Not applicable');
  formData.append('resource_downloaded', targetResourceSlug);
  formData.append('marketing_permission', payload.marketingConsent ? 'opted_in' : 'resource_only');
  formData.append('found_via', targetFoundVia);

  if (typeof window !== 'undefined') {
    formData.append('page_url', window.location.href);
    formData.append('page_title', document.title);
    const params = new URLSearchParams(window.location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((param) => {
      const value = params.get(param);
      if (value) formData.append(param, value);
    });
  }

  try {
    const response = await fetch(GOOGLE_SHEETS_EXEC_URL, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok && response.type !== 'opaque') {
      return {
        ok: false,
        code: 'NETWORK_ERROR',
        message: 'Could not save your details right now. Please try again in a moment.',
      };
    }

    return {
      ok: true,
      code: 'SUCCESS',
      message: payload.successMessage || 'Saved! Opening your PDF resource now.',
      pdfUrl: targetPdfUrl,
    };
  } catch {
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      message:
        'Network error while connecting to the lead sheet. Please check your internet connection or contact Sandhya on WhatsApp.',
    };
  }
}
