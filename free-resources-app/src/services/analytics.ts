declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const RESOURCE_ID = '7-day-indian-fat-loss-meal-planner';

let hasTrackedFormStart = false;

function sendGtagEvent(eventName: string, params: Record<string, string>) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export function trackResourcePageView() {
  if (typeof window === 'undefined') return;
  sendGtagEvent('resource_page_view', {
    resource_id: RESOURCE_ID,
    page_path: window.location.pathname,
  });
}

export function trackDownloadFormStart(firstField = 'name') {
  if (hasTrackedFormStart) return;
  hasTrackedFormStart = true;
  sendGtagEvent('resource_download_form_start', {
    resource_id: RESOURCE_ID,
    first_field: firstField,
  });
}

export function trackDownloadFormSubmit(fitnessGoal: string, foodPreference: string) {
  sendGtagEvent('resource_download_form_submit', {
    resource_id: RESOURCE_ID,
    fitness_goal: fitnessGoal,
    food_preference: foodPreference,
  });
}

export function trackDownloadSuccess(fitnessGoal: string, foodPreference: string) {
  sendGtagEvent('resource_download_success', {
    resource_id: RESOURCE_ID,
    fitness_goal: fitnessGoal,
    food_preference: foodPreference,
  });
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {
      content_name: 'Free 7-Day Indian Fat-Loss Meal Planner',
      content_category: 'Nutrition Resource',
    });
  }
}

export function trackConsultationClick(placement: string) {
  sendGtagEvent('resource_consultation_click', {
    resource_id: RESOURCE_ID,
    placement,
  });
}
