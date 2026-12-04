import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Lock,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { ScrollReveal } from './reactbits/ScrollReveal';
import {
  trackConsultationClick,
  trackDownloadFormStart,
  trackDownloadFormSubmit,
  trackDownloadSuccess,
} from '../services/analytics';
import {
  type FitnessGoalOption,
  type FoodPreferenceOption,
  RESOURCE_PDF_URL,
  submitLeadToGoogleSheet,
  validateLeadPayload,
} from '../services/googleSheetsLead';

export function LeadGateSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoalOption>('Fat loss');
  const [foodPreference, setFoodPreference] = useState<FoodPreferenceOption>('Vegetarian');
  const [whatsapp, setWhatsapp] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [unlockedPdfUrl, setUnlockedPdfUrl] = useState<string | null>(null);

  const handleFieldFocus = (fieldName: string) => {
    trackDownloadFormStart(fieldName);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const payload = {
      fullName,
      email,
      fitnessGoal,
      foodPreference,
      whatsapp,
      marketingConsent,
      honeypot,
    };

    if (honeypot.trim().length > 0) {
      setErrorMessage('Submission could not be verified. Please reload and try again.');
      return;
    }

    const validationError = validateLeadPayload(payload);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    // Open target PDF tab synchronously inside user gesture to avoid popup blockers
    let docWin: Window | null = null;
    if (typeof window !== 'undefined') {
      docWin = window.open('', '_blank');
      if (docWin) {
        docWin.opener = null;
        docWin.document.write(
          '<!doctype html><title>Opening Meal Planner PDF...</title><body style="font-family:sans-serif;padding:48px;color:#0E0E1A;background:#FAF8F5"><h2 style="margin:0 0 8px">Saving your details &amp; opening your 16-Page Indian Diet Plan PDF...</h2><p style="color:#5A5A6E">Please wait a moment.</p></body>'
        );
      }
    }

    trackDownloadFormSubmit(fitnessGoal, foodPreference);
    setSubmitting(true);

    const result = await submitLeadToGoogleSheet(payload);

    setSubmitting(false);

    if (result.ok) {
      const pdfTarget = result.pdfUrl || RESOURCE_PDF_URL;
      setUnlockedPdfUrl(pdfTarget);
      trackDownloadSuccess(fitnessGoal, foodPreference);

      if (docWin && !docWin.closed) {
        docWin.location.replace(pdfTarget);
      }
      return;
    }

    if (docWin && !docWin.closed) {
      docWin.close();
    }
    setUnlockedPdfUrl(null);
    setErrorMessage(result.message);
  };

  return (
    <section
      className="res-section res-section--white"
      id="download-planner"
      aria-labelledby="download-heading"
    >
      <div className="res-container">
        <ScrollReveal>
          <div className="res-funnel-grid">
            {/* Left Column: Honest Guide Preview */}
            <div className="res-preview-card">
              <p className="res-eyebrow">What Is Inside This 16-Page Guide</p>
              <h2
                id="download-heading"
                className="res-h2"
                style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}
              >
                Real Indian Meals. Practical Portions. Zero Crash Restriction.
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: 15.5, margin: '0 0 18px' }}>
                Most free diet charts give you an unformatted table of starvation foods. This
                structured PDF resource lays out the complete education, portion cues, grocery lists,
                and dual weekly schedules you need for sustainable momentum.
              </p>

              <ul className="res-inside-list">
                <li className="res-inside-item">
                  <Utensils size={20} aria-hidden="true" />
                  <div>
                    <strong>Separate 7-Day Veg &amp; Non-Veg Tracks</strong>
                    <span>
                      5 eating windows per day (breakfast, mid-morning, lunch, evening snack, dinner)
                      built for both North and South Indian kitchens.
                    </span>
                  </div>
                </li>
                <li className="res-inside-item">
                  <Sparkles size={20} aria-hidden="true" />
                  <div>
                    <strong>Portion Control Visuals &amp; Hand Guides</strong>
                    <span>
                      Clear half-plate greens, quarter-plate protein, quarter-plate grains, plus palm
                      and katori estimates without obsessive weighing.
                    </span>
                  </div>
                </li>
                <li className="res-inside-item">
                  <FileText size={20} aria-hidden="true" />
                  <div>
                    <strong>Protein Matrix, Swap Cheat Sheet &amp; Grocery Planner</strong>
                    <span>
                      Smart substitutions for biscuits, fried breakfasts, and takeout, plus an organized
                      market checklist and batch-prep workflow.
                    </span>
                  </div>
                </li>
              </ul>

              <div className="res-photo-strip">
                <figure className="res-photo-tile" style={{ margin: 0 }}>
                  <img
                    src="/assets/images/resources/indian-balanced-thali.webp"
                    alt="Balanced Indian thali showing dal, roti, rice, curd, and colourful vegetable sabzi"
                    width={500}
                    height={373}
                    loading="lazy"
                  />
                  <figcaption>50-25-25 Indian Thali Balance</figcaption>
                </figure>
                <figure className="res-photo-tile" style={{ margin: 0 }}>
                  <img
                    src="/assets/images/resources/south-indian-fat-loss-meals.webp"
                    alt="Steamed idli with vegetable sambar and chutney portioned for fat loss"
                    width={500}
                    height={373}
                    loading="lazy"
                  />
                  <figcaption>Regional Breakfast Diversity</figcaption>
                </figure>
              </div>
            </div>

            {/* Right Column: Instant Access Google Sheets Gate Card */}
            <div className="res-form-card">
              <div className="res-form-header">
                <p className="res-eyebrow">Instant Free PDF Access</p>
                <h3 className="res-form-title">Unlock &amp; Open Your 7-Day Meal Planner PDF</h3>
                <p className="res-form-sub">
                  Enter your details below to save your profile with Coach Sandhya&apos;s team and open
                  the full 16-page Vegetarian &amp; Non-Vegetarian planner immediately.
                </p>
              </div>

              {unlockedPdfUrl ? (
                <div className="res-alert res-alert--success" role="status" aria-live="polite">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <CheckCircle2 size={24} aria-hidden="true" />
                    <strong style={{ fontSize: 17 }}>
                      Your 16-Page Meal Planner PDF Is Ready!
                    </strong>
                  </div>
                  <p style={{ margin: '0 0 14px' }}>
                    Thank you, <strong>{fullName}</strong>. Your preferences ({foodPreference} · Goal:{' '}
                    {fitnessGoal}) have been saved. Your guide should open automatically in a new tab—or
                    use either button below anytime:
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                    <a
                      href={unlockedPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <ExternalLink size={17} aria-hidden="true" />
                      <span>Open 16-Page PDF</span>
                    </a>
                    <a
                      href={unlockedPdfUrl}
                      download="Sandhya-Arora-Fitness-7-Day-Indian-Meal-Planner.pdf"
                      className="btn-outline-dark"
                    >
                      <Download size={17} aria-hidden="true" />
                      <span>Save PDF File</span>
                    </a>
                  </div>

                  <p style={{ margin: '0 0 12px', fontSize: 13.5 }}>
                    Want Coach Sandhya to map personalised workouts alongside this meal structure?
                  </p>
                  <a
                    href={`https://wa.me/918882629003?text=${encodeURIComponent(
                      `Hi Sandhya, I just downloaded the 7-Day Indian Fat-Loss Meal Planner (${foodPreference} · Goal: ${fitnessGoal}) and want to ask about coaching.`
                    )}`}
                    className="res-inline-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-wa-placement="post_submit_whatsapp"
                    onClick={() => trackConsultationClick('post_submit_whatsapp')}
                  >
                    Book Free Discovery Call on WhatsApp (+91 88826 29003) &rarr;
                  </a>
                </div>
              ) : (
                <form className="res-form-grid" onSubmit={handleSubmit} noValidate>
                  {/* Honeypot anti-spam trap */}
                  <div className="res-hp-field" aria-hidden="true">
                    <label htmlFor="website-field">Leave this field empty</label>
                    <input
                      id="website-field"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="res-form-row">
                    <div className="res-field">
                      <label htmlFor="lead-full-name">
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="lead-full-name"
                        name="name"
                        type="text"
                        required
                        placeholder="e.g. Priya Sharma"
                        value={fullName}
                        onFocus={() => handleFieldFocus('fullName')}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>

                    <div className="res-field">
                      <label htmlFor="lead-email">
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="lead-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onFocus={() => handleFieldFocus('email')}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="res-form-row">
                    <div className="res-field">
                      <label htmlFor="lead-goal">
                        Primary Fitness Goal <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="lead-goal"
                        name="fitness_goal"
                        value={fitnessGoal}
                        onFocus={() => handleFieldFocus('fitnessGoal')}
                        onChange={(e) => setFitnessGoal(e.target.value as FitnessGoalOption)}
                      >
                        <option value="Fat loss">Fat loss</option>
                        <option value="Weight management">Weight management</option>
                        <option value="Toning and energy">Toning and energy</option>
                        <option value="General healthy eating">General healthy eating</option>
                      </select>
                    </div>

                    <div className="res-field">
                      <label htmlFor="lead-food-pref">
                        Food Preference <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="lead-food-pref"
                        name="food_preference"
                        value={foodPreference}
                        onFocus={() => handleFieldFocus('foodPreference')}
                        onChange={(e) => setFoodPreference(e.target.value as FoodPreferenceOption)}
                      >
                        <option value="Vegetarian">Vegetarian</option>
                        <option value="Non-Vegetarian">Non-Vegetarian</option>
                        <option value="Both / Flexible">Both / Flexible</option>
                      </select>
                    </div>
                  </div>

                  <div className="res-field">
                    <label htmlFor="lead-whatsapp">
                      Phone / WhatsApp Number{' '}
                      <span style={{ fontWeight: 400, color: 'var(--muted)' }}>(Optional)</span>
                    </label>
                    <input
                      id="lead-whatsapp"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210 (optional for follow-up guidance)"
                      value={whatsapp}
                      onFocus={() => handleFieldFocus('whatsapp')}
                      onChange={(e) => setWhatsapp(e.target.value)}
                    />
                  </div>

                  <label className="res-checkbox-wrap" htmlFor="lead-marketing-consent">
                    <input
                      id="lead-marketing-consent"
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                    />
                    <span>
                      Optional: Allow Sandhya Arora Fitness to follow up with nutrition guidance and
                      coaching availability. See our{' '}
                      <a href="/privacy-policy/" className="res-inline-link">
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>

                  {errorMessage && (
                    <div className="res-alert res-alert--error" role="alert">
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                        <AlertCircle
                          size={20}
                          style={{ flexShrink: 0, marginTop: 2 }}
                          aria-hidden="true"
                        />
                        <div>
                          <strong style={{ display: 'block', marginBottom: 4 }}>
                            Unable to Open Document Right Now
                          </strong>
                          <span>{errorMessage}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary res-submit-btn"
                    disabled={submitting}
                  >
                    <Download size={18} aria-hidden="true" />
                    <span>{submitting ? 'Opening Meal Planner...' : 'Open Free 16-Page PDF Now'}</span>
                  </button>

                  <p className="res-form-note">
                    <Lock size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
                    Opens the full 16-page guide directly in your browser after saving your request. Zero
                    spam; details stay strictly private under India DPDP standards.
                  </p>
                </form>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
