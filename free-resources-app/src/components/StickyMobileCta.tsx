import { trackConsultationClick } from '../services/analytics';

export interface StickyMobileCtaProps {
  downloadHref?: string;
  downloadLabel?: string;
  resourceId?: string;
}

export function StickyMobileCta({
  downloadHref = '#download-planner',
  downloadLabel = 'Get Free PDF',
  resourceId,
}: StickyMobileCtaProps) {
  return (
    <div className="res-sticky-bar" role="region" aria-label="Quick actions">
      <a href={downloadHref} className="res-sticky-dl">
        {downloadLabel}
      </a>
      <a
        href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20would%20like%20to%20book%20a%20free%20consultation%20call."
        className="res-sticky-wa"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackConsultationClick('sticky_mobile_bar', resourceId)}
      >
        Free Call (WhatsApp)
      </a>
    </div>
  );
}
