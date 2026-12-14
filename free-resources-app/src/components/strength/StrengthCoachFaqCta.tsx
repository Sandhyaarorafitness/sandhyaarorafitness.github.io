import { useState } from 'react';
import { ChevronDown, ExternalLink, MessageCircle } from 'lucide-react';
import { ScrollReveal } from '../reactbits/ScrollReveal';
import { STRENGTH_FAQS, STRENGTH_RESOURCE_SLUG } from '../../data/strengthPlanData';
import { trackConsultationClick } from '../../services/analytics';

// Only include verified testimonials that do NOT state specific weight-loss numbers
const SAFE_VERIFIED_TESTIMONIALS = [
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

const EVIDENCE_REFS = [
  {
    label: 'WHO (2020) Guidelines on Physical Activity and Sedentary Behaviour',
    url: 'https://www.who.int/publications/i/item/9789240015128',
  },
  {
    label: 'ICMR-NIN (2024) Dietary Guidelines for Indians — Physical Activity Guidance',
    url: 'https://www.nin.res.in/downloads/DietaryGuidelinesforNINwebsite.pdf',
  },
  {
    label: 'ACSM (2009) Position Stand: Progression Models in Resistance Training for Healthy Adults',
    url: 'https://doi.org/10.1249/MSS.0b013e3181915670',
  },
  {
    label: 'Plotkin et al. (2022) Progressive Overload Without Additional Weight (Reps vs Load)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9528903/',
  },
  {
    label: 'Helms et al. (2016) Application of the RIR-Based RPE Scale in Resistance Training',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4961270/',
  },
  {
    label: 'Lamon et al. (2021) Sleep Deprivation & Acute Skeletal Muscle Recovery',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7071448/',
  },
];

export function StrengthCoachFaqCta() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* Meet Coach Sandhya Arora (Online Personal Trainer for Women) */}
      <section className="res-section res-section--white" id="about-sandhya" aria-labelledby="strength-coach-heading">
        <div className="res-container">
          <ScrollReveal>
            <div className="res-coach-grid">
              <div className="res-coach-photo">
                <img
                  src="/assets/images/coach-gallery/certified-female-fitness-trainer-online.jpg"
                  alt="Coach Sandhya Arora, certified personal trainer and online personal trainer for women in India"
                  width={800}
                  height={1135}
                  loading="lazy"
                />
              </div>

              <div className="res-prose">
                <p className="res-eyebrow">Your Online Personal Trainer for Women</p>
                <h2 id="strength-coach-heading" className="res-h2">
                  Build Real Strength With Coach Sandhya Arora
                </h2>
                <p style={{ fontStyle: 'italic', fontSize: 19, color: 'var(--red-dark)', fontWeight: 600 }}>
                  &ldquo;I don&apos;t train you to be perfect - I train you to be consistent.&rdquo;
                </p>
                <p>
                  Hi, I&apos;m <strong>Sandhya Arora</strong>. With over 10 years of certified fitness coaching
                  experience, I&apos;ve helped hundreds of women and men across India and around the world
                  build confidence, everyday capability, and sustainable movement routines without gym
                  intimidation.
                </p>
                <p>
                  My coaching brings together{' '}
                  <strong>Personal Training, Nutrition, and Women&apos;s Fitness</strong> in practical
                  sessions tailored around your home equipment, energy levels, work hours, and family life.
                  Whether you are starting from zero after years at a desk or returning cautiously after
                  a long break, accountability turns hesitant first weeks into lasting independence.
                </p>

                <div className="res-stat-row">
                  <div className="res-stat-box">
                    <div className="res-stat-num">500+</div>
                    <div className="res-stat-label">Clients Coached</div>
                  </div>
                  <div className="res-stat-box">
                    <div className="res-stat-num">10+</div>
                    <div className="res-stat-label">Years Experience</div>
                  </div>
                  <div className="res-stat-box">
                    <div className="res-stat-num">3</div>
                    <div className="res-stat-label">Site-Listed Specialties</div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  <a
                    href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20would%20like%20to%20book%20a%20free%20consultation%20call."
                    className="btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConsultationClick('coach_bio_whatsapp', STRENGTH_RESOURCE_SLUG)}
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Book Your Free Consultation</span>
                  </a>
                  <a href="/services/online-fitness-coach/" className="btn-outline-dark">
                    Explore Online Coaching
                  </a>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 56 }}>
              <p className="res-eyebrow">Verified Coaching Experience</p>
              <h3 className="res-h2" style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginBottom: 22 }}>
                What Women Say About Training With Sandhya
              </h3>
              <div className="res-cards-2">
                {SAFE_VERIFIED_TESTIMONIALS.map((t) => (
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

      {/* FAQs */}
      <section className="res-section res-section--cream" id="faq" aria-labelledby="strength-faq-heading">
        <div className="res-container--narrow">
          <ScrollReveal>
            <p className="res-eyebrow">Common Questions</p>
            <h2 id="strength-faq-heading" className="res-h2">
              Frequently Asked Questions
            </h2>
            <p className="res-lead">
              Practical answers on household gear, beginner safety, rescheduling missed sessions, and coaching.
            </p>

            <div className="res-faq-list">
              {STRENGTH_FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.question} className="res-faq-item">
                    <button
                      type="button"
                      className="res-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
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

      {/* Verified Sources & Disclaimer */}
      <section className="res-section res-section--white" id="references" aria-labelledby="strength-refs-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Verified Research Foundations</p>
            <h2 id="strength-refs-heading" className="res-h2">
              Evidence Sources &amp; Educational Note
            </h2>
            <ul style={{ paddingLeft: 20, margin: '0 0 22px', display: 'grid', gap: 9 }}>
              {EVIDENCE_REFS.map((ref) => (
                <li key={ref.url} style={{ fontSize: 15.5, color: 'var(--text)' }}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="res-inline-link"
                  >
                    {ref.label}{' '}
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
              <strong>Educational Note:</strong> This guide offers general beginner exercise information,
              not medical advice or individualised clinical programming. Always consult your doctor or
              physiotherapist if managing medical conditions, pregnancy, recent childbirth, injury, or
              joint pain.
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final Conversion Section */}
      <section className="res-section res-section--dark" aria-labelledby="strength-final-cta-heading">
        <div className="res-container" style={{ textAlign: 'center', maxWidth: 820 }}>
          <ScrollReveal>
            <p className="res-eyebrow">Personalized Support Beyond a Starter Guide</p>
            <h2 id="strength-final-cta-heading" className="res-h2">
              READY FOR A PERSONALIZED STRENGTH PLAN?
            </h2>
            <p className="res-lead" style={{ margin: '0 auto 30px' }}>
              A starter plan is a first step. Your body, schedule, goals and experience are unique. Work
              with Coach Sandhya Arora, an online personal trainer for women, to build a plan that fits your
              life.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
              <a href="#download-strength-plan" className="btn-primary">
                Open Free 4-Page Strength PDF
              </a>
              <a
                href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20would%20like%20to%20book%20my%20free%20consultation."
                className="btn-outline-light"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConsultationClick('final_banner_whatsapp', STRENGTH_RESOURCE_SLUG)}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Book Your Free Consultation</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
