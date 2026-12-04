import { useState } from 'react';
import { ChevronDown, ExternalLink, MessageCircle } from 'lucide-react';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { FAQ_ITEMS } from '../data/mealPlansData';
import { trackConsultationClick } from '../services/analytics';

const VERIFIED_TESTIMONIALS = [
  {
    initials: 'PM',
    name: 'Priya Mehta',
    meta: '14 kg weight loss · 12-Week Program · Bangalore',
    quote:
      'Sandhya completely changed my relationship with fitness. I lost 14 kg in 4 months and have never felt stronger. The program was personalised, progressive, and actually enjoyable.',
  },
  {
    initials: 'RS',
    name: 'Ritu Sharma',
    meta: 'Postpartum recovery · 8-Week Program · Mumbai',
    quote:
      'The online coaching program was exactly what I needed as a busy working mom. Structured, achievable, and so motivating. Sandhya checks in constantly - you never feel alone.',
  },
  {
    initials: 'AK',
    name: 'Ananya Kapoor',
    meta: 'Group Classes · Body recomposition · Delhi',
    quote:
      "I never thought I could enjoy working out. Sandhya's group classes are genuinely fun, challenging, and results-driven. I've lost inches and gained so much confidence.",
  },
];

const REFERENCES = [
  {
    org: 'Indian Council of Medical Research – National Institute of Nutrition (ICMR-NIN)',
    title: 'Dietary Guidelines for Indians (2024) & My Plate for the Day',
    url: 'https://www.nin.res.in/',
  },
  {
    org: 'ICMR-NIN Food Composition Reference',
    title: 'Indian Food Composition Tables (IFCT 2017)',
    url: 'https://www.nin.res.in/ifct.html',
  },
  {
    org: 'World Health Organization (WHO)',
    title: 'Healthy Diet & Adult Physical Activity Guidelines',
    url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
  },
  {
    org: 'Food Safety and Standards Authority of India (FSSAI)',
    title: 'Eat Right India — Safe & Balanced Food Practices',
    url: 'https://eatrightindia.gov.in/',
  },
];

export function CoachFaqCtaSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Section 15: When to Work With Coach Sandhya Arora + Social Proof */}
      <section className="res-section res-section--white" id="about-sandhya" aria-labelledby="coach-heading">
        <div className="res-container">
          <ScrollReveal>
            <div className="res-coach-grid">
              <div className="res-coach-photo">
                <img
                  src="/assets/images/coach-gallery/certified-nutrition-specialist-fitness-coach.jpg"
                  alt="Sandhya Arora — Certified Personal Fitness Trainer and Nutrition Coach"
                  width={800}
                  height={1200}
                  loading="lazy"
                />
              </div>

              <div className="res-prose">
                <p className="res-eyebrow">Meet Your Coach &amp; Resource Author</p>
                <h2 id="coach-heading" className="res-h2">
                  When You Want Support Beyond a 7-Day Template
                </h2>
                <p style={{ fontStyle: 'italic', fontSize: 19, color: 'var(--red-dark)', fontWeight: 600 }}>
                  &ldquo;I don&apos;t train you to be perfect - I train you to be consistent.&rdquo;
                </p>
                <p>
                  Hi, I&apos;m <strong>Sandhya Arora</strong>. With over 10 years of certified fitness coaching
                  experience, I&apos;ve helped hundreds of people across India and around the world transform
                  their bodies, rebuild their confidence, and find a sustainable relationship with fitness.
                </p>
                <p>
                  A 7-day planner gives you clarity on day one—and when life brings office travel, festive
                  weekends, hormonal shifts, or strength plateaus, 1-on-1{' '}
                  <a href="/services/nutrition-coaching/" className="res-inline-link">
                    Nutrition Coaching
                  </a>{' '}
                  and structured{' '}
                  <a href="/services/weight-loss-training/" className="res-inline-link">
                    Weight Loss Training
                  </a>{' '}
                  bridge the gap between knowing what to eat and staying consistent month after month.
                </p>

                <div className="res-stat-row">
                  <div className="res-stat-box">
                    <div className="res-stat-num">500+</div>
                    <div className="res-stat-label">Clients Transformed</div>
                  </div>
                  <div className="res-stat-box">
                    <div className="res-stat-num">10+</div>
                    <div className="res-stat-label">Years Experience</div>
                  </div>
                  <div className="res-stat-box">
                    <div className="res-stat-num">3</div>
                    <div className="res-stat-label">Core Credentials</div>
                  </div>
                </div>

                <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 20 }}>
                  Credentials highlighted across practice: <strong>Certified Coach</strong> ·{' '}
                  <strong>Nutrition Specialist</strong> · <strong>Women&apos;s Fitness Expert</strong>. Based in
                  Mayur Vihar Phase I, New Delhi, and coaching clients worldwide online. Compare monthly plans on{' '}
                  <a href="/pricing/" className="res-inline-link">
                    Pricing
                  </a>
                  .
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  <a
                    href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20would%20like%20to%20book%20a%20free%20consultation%20call."
                    className="btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-wa-placement="coach_bio_whatsapp"
                    onClick={() => trackConsultationClick('coach_bio_whatsapp')}
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Book Your Free Consultation</span>
                  </a>
                  <a href="/services/nutrition-coaching/" className="btn-outline-dark">
                    Explore Nutrition Coaching
                  </a>
                </div>
              </div>
            </div>

            {/* Verified Client Stories */}
            <div style={{ marginTop: 60 }}>
              <p className="res-eyebrow">Real Stories From Verified Client Coaching Programs</p>
              <h3 className="res-h2" style={{ fontSize: 'clamp(24px, 3vw, 34px)', marginBottom: 24 }}>
                What Coaching Clients Say
              </h3>
              <div className="res-cards-3">
                {VERIFIED_TESTIMONIALS.map((t) => (
                  <article key={t.name} className="res-card res-card--cream">
                    <div style={{ color: '#D97706', fontSize: 16, marginBottom: 10 }} aria-hidden="true">
                      ★★★★★
                    </div>
                    <p style={{ fontStyle: 'italic', color: 'var(--text)', marginBottom: 16 }}>
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: '50%',
                          background: 'var(--dark)',
                          color: 'var(--white)',
                          display: 'grid',
                          placeItems: 'center',
                          fontWeight: 700,
                          fontSize: 13,
                        }}
                        aria-hidden="true"
                      >
                        {t.initials}
                      </div>
                      <div>
                        <strong style={{ display: 'block', fontSize: 15, color: 'var(--dark)' }}>{t.name}</strong>
                        <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>{t.meta}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 16: Frequently Asked Questions */}
      <section className="res-section res-section--cream" id="faq" aria-labelledby="faq-heading">
        <div className="res-container--narrow">
          <ScrollReveal>
            <p className="res-eyebrow">Answers to Common Questions</p>
            <h2 id="faq-heading" className="res-h2">
              Frequently Asked Questions
            </h2>
            <p className="res-lead">
              Honest answers around roti, rice, vegetarian protein targets, email PDF delivery, and safety.
            </p>

            <div className="res-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="res-faq-item">
                    <button
                      type="button"
                      className="res-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={20}
                        aria-hidden="true"
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {isOpen && <div className="res-faq-panel">{item.answer}</div>}
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 17: Evidence-Based References & Disclaimer */}
      <section className="res-section res-section--white" id="references" aria-labelledby="refs-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Verified Research &amp; Public Health Frameworks</p>
            <h2 id="refs-heading" className="res-h2">
              Evidence-Based References &amp; Medical Note
            </h2>
            <p>
              Every dietary recommendation inside our guide and on this page aligns with credible public health
              institutions rather than viral diet trends:
            </p>
            <ul style={{ paddingLeft: 20, margin: '0 0 24px', display: 'grid', gap: 10 }}>
              {REFERENCES.map((ref) => (
                <li key={ref.title} style={{ fontSize: 15.5, color: 'var(--text)' }}>
                  <strong>{ref.org}:</strong>{' '}
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="res-inline-link"
                  >
                    {ref.title}{' '}
                    <ExternalLink size={13} style={{ verticalAlign: '-1px' }} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <div
              style={{
                background: 'var(--amber-soft)',
                borderLeft: '4px solid #C27803',
                borderRadius: 12,
                padding: '18px 20px',
                fontSize: 14.5,
                color: '#5C3A04',
              }}
            >
              <strong>Medical &amp; Nutrition Disclaimer:</strong> This webpage and the downloadable 16-page PDF
              guide provide general educational nutrition and healthy habit guidance. Individual energy,
              protein, and macronutrient needs vary with age, height, body composition, activity load, and
              clinical history. If you have diabetes, kidney disease, thyroid conditions, hypertension, PCOS, or
              are pregnant/breastfeeding, consult a physician or registered clinical dietitian before changing
              your diet.
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 18: Final Dual Conversion Banner */}
      <section className="res-section res-section--dark" aria-labelledby="final-cta-heading">
        <div className="res-container" style={{ textAlign: 'center', maxWidth: 820 }}>
          <ScrollReveal>
            <p className="res-eyebrow">Start With Clarity Today</p>
            <h2 id="final-cta-heading" className="res-h2">
              Ready to Eat Home Food &amp; Feel Stronger Every Week?
            </h2>
            <p className="res-lead" style={{ margin: '0 auto 30px' }}>
              Unlock instant access to your complimentary 16-page Vegetarian &amp; Non-Vegetarian meal
              planner PDF, or message Sandhya directly for personalised workout and nutrition
              accountability.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
              <a href="#download-planner" className="btn-primary">
                Open the Free Meal Planner PDF
              </a>
              <a
                href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20would%20like%20to%20book%20a%20free%20consultation%20call."
                className="btn-outline-light"
                target="_blank"
                rel="noopener noreferrer"
                data-wa-placement="final_banner_whatsapp"
                onClick={() => trackConsultationClick('final_banner_whatsapp')}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Book a Free Consultation</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
