import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowDown,
  BookOpenCheck,
  CalendarCheck2,
  CheckCircle2,
  Download,
  Dumbbell,
  ExternalLink,
  Lock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SplitText } from '../reactbits/SplitText';
import { ScrollReveal } from '../reactbits/ScrollReveal';
import {
  STRENGTH_PDF_URL,
  STRENGTH_RESOURCE_SLUG,
} from '../../data/strengthPlanData';
import {
  trackConsultationClick,
  trackDownloadFormStart,
  trackDownloadFormSubmit,
  trackDownloadSuccess,
} from '../../services/analytics';
import { submitLeadToGoogleSheet, validateLeadPayload } from '../../services/googleSheetsLead';

const GOAL_OPTIONS = [
  'Building a consistent 3-day home strength habit',
  'Restarting exercise safely after a long break',
  'Improving daily energy, stamina & posture',
  'Exploring 1-on-1 coaching with an online personal trainer for women',
] as const;

export function StrengthHeroAndForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [goalChoice, setGoalChoice] = useState<string>(GOAL_OPTIONS[0]);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [unlockedPdfUrl, setUnlockedPdfUrl] = useState<string | null>(null);

  const handleFieldFocus = (fieldName: string) => {
    trackDownloadFormStart(fieldName, STRENGTH_RESOURCE_SLUG);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const payload = {
      fullName,
      email,
      fitnessGoal: goalChoice,
      foodPreference: 'Women Strength Plan',
      whatsapp,
      marketingConsent,
      honeypot,
      resourceSlug: STRENGTH_RESOURCE_SLUG,
      pdfUrl: STRENGTH_PDF_URL,
      foundVia: 'Free 4-Week Women Strength Plan Landing Page',
      successMessage: 'Your 4-Page Women Strength Training Starter Plan is ready!',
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

    let docWin: Window | null = null;
    if (typeof window !== 'undefined') {
      docWin = window.open('', '_blank');
      if (docWin) {
        docWin.opener = null;
        docWin.document.write(
          '<!doctype html><title>Opening 4-Week Strength Plan PDF...</title><body style="font-family:sans-serif;padding:48px;color:#0E0E1A;background:#F7F1E5"><h2 style="margin:0 0 8px">Saving your details &amp; opening your 4-Page Strength Training Starter Plan...</h2><p style="color:#3D4540">Please wait a moment.</p></body>'
        );
      }
    }

    trackDownloadFormSubmit(goalChoice, 'Women Strength Plan', STRENGTH_RESOURCE_SLUG);
    setSubmitting(true);

    const result = await submitLeadToGoogleSheet(payload);

    setSubmitting(false);

    if (result.ok) {
      const pdfTarget = result.pdfUrl || STRENGTH_PDF_URL;
      setUnlockedPdfUrl(pdfTarget);
      trackDownloadSuccess(
        goalChoice,
        'Women Strength Plan',
        STRENGTH_RESOURCE_SLUG,
        'Free 4-Week Strength Training Starter Plan for Indian Women',
        'Strength Training Resource'
      );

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
    <>
      <section className="res-hero res-hero--forest" aria-labelledby="strength-hero-heading">
        <div className="res-container">
          <nav className="res-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/resources/">Resources</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">4-Week Strength Plan for Indian Women</span>
          </nav>

          <div className="res-hero-grid">
            <div>
              <div className="res-hero-badges">
                <span className="res-pill res-badge-sage">
                  <BookOpenCheck size={14} aria-hidden="true" />
                  Free 4-Page Printable A4 PDF
                </span>
                <span className="res-pill">3 Workouts / Week · Minimal Gear</span>
                <span className="res-pill">Online Personal Trainer for Women</span>
              </div>

              <h1 id="strength-hero-heading" className="res-hero-h1">
                <SplitText
                  text="Free 4-Week Strength Training Starter Plan for Indian Women"
                  tag="span"
                  staggerMs={22}
                  immediate
                />
              </h1>

              <p className="res-hero-sub">
                Starting strength training can feel intimidating when you are short on time, exercising
                in a small bedroom or living room, or unsure where to begin. Created by Coach Sandhya
                Arora, an <strong>online personal trainer for women</strong> with over 10 years of
                coaching experience, this structured 4-week plan uses a mat, chair, wall, and optional
                household items across calm 30–40 minute sessions.
              </p>

              <ul className="res-hero-checklist">
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>3 Distinct Full-Body Workouts (A, B &amp; C)</span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Bodyweight &amp; Household Equipment Swaps</span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>5–8 Min Mobility Warm-Up &amp; Cool-Down</span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Week 1–4 Safe Effort &amp; Progression Table</span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Physician Screening &amp; Clear Stop Rules</span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Printable Non-Scale Habit Tracker</span>
                </li>
              </ul>

              <div className="res-hero-ctas">
                <a href="#download-strength-plan" className="btn-primary">
                  <span>Open Free 4-Page PDF</span>
                  <ArrowDown size={18} aria-hidden="true" />
                </a>
                <a
                  href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20am%20looking%20for%20an%20online%20personal%20trainer%20for%20women%20and%20would%20like%20to%20book%20a%20free%20consultation."
                  className="btn-outline-light"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConsultationClick('hero_whatsapp', STRENGTH_RESOURCE_SLUG)}
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Book Free Consultation</span>
                </a>
              </div>
            </div>

            <motion.div
              className="res-mockup-wrap"
              initial={false}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
            >
              <div className="res-book-frame">
                <img
                  src="/assets/images/resources/strength-plan-page-1.webp"
                  alt="Cover page of Free 4-Week Strength Training Starter Plan PDF designed by Coach Sandhya Arora, Online Personal Trainer for Women"
                  className="res-book-cover"
                  width={450}
                  height={636}
                />
                <div>
                  <p style={{ margin: '0 0 8px', fontSize: 14.5, fontWeight: 600, color: '#FFFFFF' }}>
                    Designed for Beginners &amp; Home Routines (Ages 22–55)
                  </p>
                  <div className="res-mockup-meta">
                    <span className="res-mockup-chip">4 Fixed A4 Pages</span>
                    <span className="res-mockup-chip">Verified References</span>
                    <span className="res-mockup-chip">Instant PDF Access</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Jump Navigation */}
      <nav className="res-toc-strip" aria-label="Strength starter guide sections">
        <div className="res-container">
          <div className="res-toc-links">
            <span className="res-toc-label">Jump To:</span>
            <a href="#download-strength-plan">Get Free PDF</a>
            <a href="#why-starter-plan">Who It&apos;s For</a>
            <a href="#safety-warmup">Safety &amp; Warm-Up</a>
            <a href="#workouts-explorer">Workouts A / B / C</a>
            <a href="#progression-recovery">Weeks 1–4 &amp; Recovery</a>
            <a href="#about-sandhya">Coach Sandhya</a>
            <a href="#faq">FAQs</a>
          </div>
        </div>
      </nav>

      {/* Interactive 4-Page PDF Preview + Google Sheets Gate */}
      <section
        className="res-section res-section--white"
        id="download-strength-plan"
        aria-labelledby="download-strength-heading"
      >
        <div className="res-container">
          <ScrollReveal>
            <div className="res-funnel-grid">
              {/* Left: Gated Inside Overview (No full inside pages exposed before submit) */}
              <div className="res-preview-card">
                <p className="res-eyebrow">What Is Inside This 4-Page PDF</p>
                <h2
                  className="res-h2"
                  style={{ fontSize: 'clamp(24px, 3vw, 33px)' }}
                >
                  Workouts A, B &amp; C, Weeks 1–4 Progressions &amp; Printable Tracker
                </h2>
                <p style={{ color: 'var(--muted)', fontSize: 15.5, margin: '0 0 18px' }}>
                  Instead of overwhelming gym charts, this fixed-layout printable PDF organizes your
                  entire beginner month into four clear reference sheets—reserved exclusively for
                  subscribers who request the download.
                </p>

                <ul className="res-inside-list">
                  <li className="res-inside-item">
                    <ShieldCheck size={20} aria-hidden="true" />
                    <div>
                      <strong>Page 1: Safety Screening, Home Setup &amp; Warm-Up</strong>
                      <span>
                        Pre-start physician checklist, stop signs, effort scale (2–3 reps in reserve),
                        plus the 5–8 min mobility warm-up &amp; cool-down flow.
                      </span>
                    </div>
                  </li>
                  <li className="res-inside-item">
                    <Dumbbell size={20} aria-hidden="true" />
                    <div>
                      <strong>Pages 2–3: Complete Workouts A, B &amp; C + Weeks 1–4 Upgrades</strong>
                      <span>
                        All 18 balanced home exercises covering squats, hinges, lunges, pushes, rows,
                        and core stability with sets, reps, cues, and zero-equipment options.
                      </span>
                    </div>
                  </li>
                  <li className="res-inside-item">
                    <CalendarCheck2 size={20} aria-hidden="true" />
                    <div>
                      <strong>Page 4: Printable Non-Scale Habit Tracker &amp; Recovery Guide</strong>
                      <span>
                        Checkboxes for all 12 workouts across Weeks 1–4 alongside energy, sleep,
                        strength-feel tracking, and verified WHO / ICMR-NIN / ACSM references.
                      </span>
                    </div>
                  </li>
                </ul>

                <div className="res-photo-strip">
                  <figure className="res-photo-tile" style={{ margin: 0 }}>
                    <img
                      src="/assets/images/resources/strength-plan-og.jpg"
                      alt="Coach Sandhya Arora demonstrating structured beginner home strength posture"
                      width={1200}
                      height={630}
                      loading="lazy"
                    />
                    <figcaption>Minimal Home Gear · 30–40 Min</figcaption>
                  </figure>

                  <div className="res-locked-tile" aria-label="Pages 2 to 4 locked inside downloadable PDF">
                    <div className="res-locked-tile-visual">
                      <span className="res-locked-icon-circle" aria-hidden="true">
                        <Lock size={18} />
                      </span>
                      <strong style={{ fontSize: 13.5, lineHeight: 1.3 }}>
                        Pages 2–4 Locked in PDF
                      </strong>
                      <span style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.82)', lineHeight: 1.4 }}>
                        Workouts A–C, Weeks 1–4 Matrix &amp; Printable Tracker unlock after submit
                      </span>
                    </div>
                    <div className="res-locked-tile-caption">Instant PDF Unlock on Form Submit</div>
                  </div>
                </div>
              </div>

              {/* Right: Google Sheets Lead Gate Form */}
              <div className="res-form-card">
                <div className="res-form-header">
                  <p className="res-eyebrow">Instant Free PDF Access</p>
                  <h2 id="download-strength-heading" className="res-form-title">
                    Unlock &amp; Open Your 4-Week Strength Starter Plan
                  </h2>
                  <p className="res-form-sub">
                    Submit your name, email, and current priority below to save your request with Coach
                    Sandhya&apos;s team and open the printable 4-page PDF right away.
                  </p>
                </div>

                {unlockedPdfUrl ? (
                  <div className="res-alert res-alert--success" role="status" aria-live="polite">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <CheckCircle2 size={24} aria-hidden="true" />
                      <strong style={{ fontSize: 17 }}>
                        Your 4-Week Strength Starter Plan Is Ready!
                      </strong>
                    </div>
                    <p style={{ margin: '0 0 14px' }}>
                      Thank you, <strong>{fullName}</strong>. Keep Page 1&apos;s pre-start health checks
                      and warm-up handy, and place Page 4&apos;s non-scale tracker somewhere visible this
                      month.
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                      <a
                        href={unlockedPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        <ExternalLink size={17} aria-hidden="true" />
                        <span>Open 4-Page PDF</span>
                      </a>
                      <a
                        href={unlockedPdfUrl}
                        download="Free-4-Week-Strength-Training-Starter-Plan-Indian-Women.pdf"
                        className="btn-outline-dark"
                      >
                        <Download size={17} aria-hidden="true" />
                        <span>Save PDF File</span>
                      </a>
                    </div>

                    <p style={{ margin: '0 0 10px', fontSize: 13.5 }}>
                      Want Coach Sandhya Arora to watch your movement technique live over video or adjust
                      your schedule?
                    </p>
                    <a
                      href={`https://wa.me/918882629003?text=${encodeURIComponent(
                        `Hi Sandhya, I just downloaded the 4-Week Strength Training Starter Plan for Indian Women (Focus: ${goalChoice}) and want to ask about online coaching.`
                      )}`}
                      className="res-inline-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConsultationClick('post_submit_whatsapp', STRENGTH_RESOURCE_SLUG)
                      }
                    >
                      Book Free Consultation Call on WhatsApp (+91 88826 29003) &rarr;
                    </a>
                  </div>
                ) : (
                  <form className="res-form-grid" onSubmit={handleSubmit} noValidate>
                    <div className="res-hp-field" aria-hidden="true">
                      <label htmlFor="strength-hp">Leave this field empty</label>
                      <input
                        id="strength-hp"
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
                        <label htmlFor="strength-name">
                          Full Name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="strength-name"
                          name="name"
                          type="text"
                          required
                          placeholder="e.g. Ananya Sharma"
                          value={fullName}
                          onFocus={() => handleFieldFocus('name')}
                          onChange={(e) => setFullName(e.target.value)}
                        />
                      </div>

                      <div className="res-field">
                        <label htmlFor="strength-email">
                          Email Address <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="strength-email"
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

                    <div className="res-field">
                      <label htmlFor="strength-goal">
                        What would feel most helpful right now? <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="strength-goal"
                        name="fitness_goal"
                        value={goalChoice}
                        onFocus={() => handleFieldFocus('goal')}
                        onChange={(e) => setGoalChoice(e.target.value)}
                      >
                        {GOAL_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="res-field">
                      <label htmlFor="strength-whatsapp">
                        WhatsApp / Phone Number{' '}
                        <span style={{ fontWeight: 400, color: 'var(--muted)' }}>(Optional)</span>
                      </label>
                      <input
                        id="strength-whatsapp"
                        name="phone"
                        type="tel"
                        placeholder="+91 98765 43210 (optional)"
                        value={whatsapp}
                        onFocus={() => handleFieldFocus('phone')}
                        onChange={(e) => setWhatsapp(e.target.value)}
                      />
                    </div>

                    <label className="res-checkbox-wrap" htmlFor="strength-consent">
                      <input
                        id="strength-consent"
                        type="checkbox"
                        checked={marketingConsent}
                        onChange={(e) => setMarketingConsent(e.target.checked)}
                      />
                      <span>
                        Optional: Send me occasional beginner fitness &amp; nutrition guides and coaching
                        updates per our{' '}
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
                              Unable to Open PDF Right Now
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
                      <span>
                        {submitting ? 'Opening 4-Page PDF...' : 'Open Free 4-Week Strength Plan PDF'}
                      </span>
                    </button>

                    <p className="res-form-note">
                      <Lock size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
                      Opens the complete printable 4-page PDF directly in a new tab after saving your
                      details. Never shared or sold.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
