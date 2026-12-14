declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const DEFAULT_RESOURCE_ID = '7-day-indian-fat-loss-meal-planner';

let hasTrackedFormStart = false;

function sendGtagEvent(eventName: string, params: Record<string, string>) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export function trackResourcePageView(resourceId = DEFAULT_RESOURCE_ID) {
  if (typeof window === 'undefined') return;
  sendGtagEvent('resource_page_view', {
    resource_id: resourceId,
    page_path: window.location.pathname,
  });
}

export function trackDownloadFormStart(firstField = 'name', resourceId = DEFAULT_RESOURCE_ID) {
  if (hasTrackedFormStart) return;
  hasTrackedFormStart = true;
  sendGtagEvent('resource_download_form_start', {
    resource_id: resourceId,
    first_field: firstField,
  });
}

export function trackDownloadFormSubmit(
  fitnessGoal: string,
  secondaryTag: string,
  resourceId = DEFAULT_RESOURCE_ID
) {
  sendGtagEvent('resource_download_form_submit', {
    resource_id: resourceId,
    fitness_goal: fitnessGoal,
    preference_or_track: secondaryTag,
  });
}

export function trackDownloadSuccess(
  fitnessGoal: string,
  secondaryTag: string,
  resourceId = DEFAULT_RESOURCE_ID,
  contentName = 'Free 7-Day Indian Fat-Loss Meal Planner',
  contentCategory = 'Nutrition Resource'
) {
  sendGtagEvent('resource_download_success', {
    resource_id: resourceId,
    fitness_goal: fitnessGoal,
    preference_or_track: secondaryTag,
  });
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {
      content_name: contentName,
      content_category: contentCategory,
    });
  }
}

export function trackConsultationClick(placement: string, resourceId = DEFAULT_RESOURCE_ID) {
  sendGtagEvent('resource_consultation_click', {
    resource_id: resourceId,
    placement,
  });
}
