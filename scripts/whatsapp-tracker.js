(function () {
  if (window.__safWhatsappTrackerInitialized) return;
  window.__safWhatsappTrackerInitialized = true;

  /**
   * Paste your deployed Google Apps Script Web App URL below (ending in /exec).
   * Setup guide: /docs/WHATSAPP-TRACKING-SETUP.md
   * Apps Script source: /scripts/google-apps-script-whatsapp-tracker.gs
   *
   * Note: Even before this URL is set, GA4 ('whatsapp_click') and Meta Pixel ('Contact')
   * events still fire on every WhatsApp click.
   */
  const WHATSAPP_TRACKER_URL =
    'https://script.google.com/macros/s/AKfycbxJ2G5VsmtgRwcmrQjq3g0CDaDG4hu6ia7LQANPO-tgRAz7DPU2SxNBU4jjQXJCyD0/exec';

  const ATTRIBUTION_STORAGE_KEY = 'saf_utm_attribution_v1';
  const DEDUPE_COOLDOWN_MS = 3000;
  const recentClicks = Object.create(null);

  function getConfiguredEndpoint() {
    const override =
      typeof window.SAF_WHATSAPP_TRACKER_URL === 'string'
        ? window.SAF_WHATSAPP_TRACKER_URL.trim()
        : '';
    const candidate = override || WHATSAPP_TRACKER_URL.trim();
    if (!candidate || candidate.indexOf('PASTE_') !== -1 || candidate.indexOf('YOUR_') !== -1) {
      return '';
    }
    return /^https:\/\/.+/i.test(candidate) ? candidate : '';
  }

  function persistAndReadAttribution() {
    const keys = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
      'gclid',
      'fbclid',
    ];
    let saved = {};
    try {
      const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
      if (raw) saved = JSON.parse(raw) || {};
    } catch (_err) {
      saved = {};
    }

    const params = new URLSearchParams(window.location.search || '');
    let changed = false;

    keys.forEach(function (key) {
      const value = params.get(key);
      if (value) {
        saved[key] = value;
        changed = true;
      }
    });

    if (!saved.landing_referrer && document.referrer) {
      try {
        const refHost = new URL(document.referrer).hostname;
        if (refHost && refHost !== window.location.hostname) {
          saved.landing_referrer = document.referrer;
          changed = true;
        }
      } catch (_err) {
        saved.landing_referrer = document.referrer;
        changed = true;
      }
    }

    if (changed) {
      try {
        window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(saved));
      } catch (_err) {
        // Ignore storage quota or private browsing errors
      }
    }

    return saved;
  }

  const attribution = persistAndReadAttribution();

  function isWhatsAppHref(href) {
    if (!href) return false;
    return /^(?:https?:\/\/(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)\b|whatsapp:)/i.test(
      href.trim()
    );
  }

  function extractWhatsAppDetails(href) {
    let message = '';
    let phone = '';
    try {
      const parsed = new URL(href, window.location.href);
      message = parsed.searchParams.get('text') || '';
      if (/^wa\.me$/i.test(parsed.hostname)) {
        phone = parsed.pathname.replace(/[^0-9]/g, '');
      } else {
        phone = (parsed.searchParams.get('phone') || '').replace(/[^0-9]/g, '');
      }
    } catch (_err) {
      // Ignore malformed URLs
    }
    return { message: message, phone: phone };
  }

  function collapseWhitespace(str) {
    return (str || '').replace(/\s+/g, ' ').trim();
  }

  function inferPlacement(anchor) {
    if (anchor.dataset && anchor.dataset.waPlacement) {
      return anchor.dataset.waPlacement;
    }
    if (anchor.classList.contains('whatsapp-float') || anchor.classList.contains('whatsapp')) {
      return 'floating_whatsapp';
    }
    if (anchor.closest('.res-sticky-bar')) {
      return 'sticky_mobile_bar';
    }
    if (anchor.closest('.home-floating-actions')) {
      return 'floating_quick_link';
    }
    if (anchor.closest('.price-card')) {
      return 'pricing_card';
    }
    if (anchor.closest('nav, header')) {
      return 'navbar';
    }
    if (anchor.closest('footer')) {
      return 'footer';
    }
    if (anchor.closest('.hero, .res-hero, .hero-actions, .hero-ctas, .res-hero-ctas')) {
      return 'hero';
    }
    if (anchor.closest('.toc-cta, aside')) {
      return 'article_sidebar';
    }
    if (anchor.closest('.cta, .cta-band, .cta-box, .res-cta-banner')) {
      return 'cta_section';
    }
    return 'page_content';
  }

  function extractButtonLabel(anchor, placement) {
    if (anchor.dataset && anchor.dataset.waLabel) {
      return anchor.dataset.waLabel;
    }

    const text = collapseWhitespace(anchor.innerText || anchor.textContent);
    const aria = collapseWhitespace(anchor.getAttribute('aria-label'));
    const baseLabel = text || aria || (placement === 'floating_whatsapp' ? 'Floating WhatsApp Button' : 'WhatsApp Link');

    const priceCard = anchor.closest('.price-card');
    if (priceCard) {
      const cardHeading = priceCard.querySelector('h3, h4');
      const cardTitle = cardHeading ? collapseWhitespace(cardHeading.textContent) : '';
      if (cardTitle && baseLabel.toLowerCase().indexOf(cardTitle.toLowerCase()) === -1) {
        return cardTitle + ' — ' + baseLabel;
      }
    }

    return baseLabel.slice(0, 120);
  }

  function getDeviceType() {
    const ua = navigator.userAgent || '';
    if (/iPad|Tablet|PlayBook|Silk|(android(?!.*mobi))/i.test(ua)) {
      return 'Tablet';
    }
    if (/Mobi|Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) || window.innerWidth <= 767) {
      return 'Mobile';
    }
    return 'Desktop';
  }

  function shouldDedupe(key) {
    const now = Date.now();
    const prev = recentClicks[key];
    if (prev && now - prev < DEDUPE_COOLDOWN_MS) {
      return true;
    }
    recentClicks[key] = now;
    return false;
  }

  function sendToGoogleAppsScript(endpoint, payload) {
    if (!endpoint) return;

    const params = new URLSearchParams();
    Object.keys(payload).forEach(function (key) {
      if (payload[key] !== undefined && payload[key] !== null) {
        params.append(key, String(payload[key]));
      }
    });

    try {
      if (typeof window.fetch === 'function') {
        window
          .fetch(endpoint, {
            method: 'POST',
            body: params,
            mode: 'no-cors',
            keepalive: true,
            credentials: 'omit',
          })
          .catch(function () {
            // Best-effort non-blocking telemetry
          });
        return;
      }
    } catch (_err) {
      // Fallback to sendBeacon below
    }

    if (typeof navigator.sendBeacon === 'function') {
      try {
        navigator.sendBeacon(endpoint, params);
      } catch (_err) {
        // Ignore beacon errors
      }
    }
  }

  function trackWhatsAppClick(anchor) {
    const href = anchor.getAttribute('href') || '';
    if (!isWhatsAppHref(href)) return;

    const placement = inferPlacement(anchor);
    const dedupeKey = placement + '|' + href;
    if (shouldDedupe(dedupeKey)) return;

    const latestAttribution = persistAndReadAttribution();
    const waDetails = extractWhatsAppDetails(href);
    const buttonLabel = extractButtonLabel(anchor, placement);
    const deviceType = getDeviceType();
    const clickId = 'wa_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);

    const payload = {
      event_type: 'whatsapp_click',
      click_id: clickId,
      clicked_at_iso: new Date().toISOString(),
      page_title: document.title || '',
      page_url: window.location.href,
      page_path: window.location.pathname || '/',
      placement: placement,
      button_label: buttonLabel,
      wa_phone: waDetails.phone,
      wa_message: waDetails.message,
      wa_url: href,
      utm_source: latestAttribution.utm_source || '',
      utm_medium: latestAttribution.utm_medium || '',
      utm_campaign: latestAttribution.utm_campaign || '',
      utm_term: latestAttribution.utm_term || '',
      utm_content: latestAttribution.utm_content || '',
      gclid: latestAttribution.gclid || '',
      fbclid: latestAttribution.fbclid || '',
      referrer: latestAttribution.landing_referrer || document.referrer || 'Direct / None',
      device_type: deviceType,
      viewport: window.innerWidth + 'x' + window.innerHeight,
    };

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'whatsapp_click', {
          event_category: 'lead',
          event_label: buttonLabel,
          cta_location: placement,
          page_path: payload.page_path,
          wa_message: waDetails.message.slice(0, 100),
          device_type: deviceType,
          transport_type: 'beacon',
        });
      } catch (_err) {
        // Ignore gtag error
      }
    }

    if (typeof window.fbq === 'function') {
      try {
        window.fbq('track', 'Contact', {
          content_name: buttonLabel,
          content_category: placement,
          page_path: payload.page_path,
        });
      } catch (_err) {
        // Ignore fbq error
      }
    }

    const endpoint = getConfiguredEndpoint();
    if (endpoint) {
      sendToGoogleAppsScript(endpoint, payload);
    }
  }

  function handlePointerOrClick(event) {
    if (!event.target || typeof event.target.closest !== 'function') return;
    const anchor = event.target.closest('a[href]');
    if (!anchor) return;
    trackWhatsAppClick(anchor);
  }

  document.addEventListener('click', handlePointerOrClick, true);
  document.addEventListener(
    'auxclick',
    function (event) {
      if (event.button !== 1) return;
      handlePointerOrClick(event);
    },
    true
  );

  window.safTrackWhatsAppClick = trackWhatsAppClick;
})();
