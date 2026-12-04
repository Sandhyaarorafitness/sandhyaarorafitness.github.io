import { trackConsultationClick } from '../services/analytics';

export function StickyMobileCta() {
  return (
    <div className="res-sticky-bar" role="region" aria-label="Quick actions">
      <a href="#download-planner" className="res-sticky-dl">
        Get Free PDF
      </a>
      <a
        href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20would%20like%20to%20book%20a%20free%20consultation%20call."
        className="res-sticky-wa"
        target="_blank"
        rel="noopener noreferrer"
        data-wa-placement="sticky_mobile_bar"
        onClick={() => trackConsultationClick('sticky_mobile_bar')}
      >
        Free Call (WhatsApp)
      </a>
    </div>
  );
}
