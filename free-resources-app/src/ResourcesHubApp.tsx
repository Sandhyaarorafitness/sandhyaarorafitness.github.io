import { useEffect } from 'react';
import { ArrowRight, BookOpenCheck, Calculator, CheckCircle2, Dumbbell, MessageCircle, Utensils } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SplitText } from './components/reactbits/SplitText';
import { ScrollReveal } from './components/reactbits/ScrollReveal';
import { trackConsultationClick, trackResourcePageView } from './services/analytics';

export function ResourcesHubApp() {
  useEffect(() => {
    trackResourcePageView('resources-hub');
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to free resources
      </a>
      <Navbar />
      <main id="main-content">
        {/* Hub Hero */}
        <section className="res-hero res-hero--forest" aria-labelledby="hub-heading">
          <div className="res-container">
            <nav className="res-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Free Fitness Resources</span>
            </nav>

            <div style={{ maxWidth: 820 }}>
              <div className="res-hero-badges">
                <span className="res-pill res-badge-sage">
                  <BookOpenCheck size={14} aria-hidden="true" />
                  Evidence-Based Printable Guides
                </span>
                <span className="res-pill">Indian Nutrition &amp; Home Strength</span>
              </div>

              <h1 id="hub-heading" className="res-hero-h1">
                <SplitText
                  text="Free Indian Fitness & Nutrition Resources"
                  tag="span"
                  staggerMs={24}
                  immediate
                />
              </h1>

              <p className="res-hero-sub" style={{ marginBottom: 0 }}>
                Practical, printable guides built around real Indian kitchens, small home spaces,
                and busy weekly routines—prepared by Coach Sandhya Arora (10+ years coaching experience)
                with zero crash-diet extremes.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Resource Guides Grid */}
        <section className="res-section res-section--cream" aria-labelledby="guides-grid-heading">
          <div className="res-container">
            <ScrollReveal>
              <p className="res-eyebrow">Downloadable PDF Planners</p>
              <h2 id="guides-grid-heading" className="res-h2" style={{ marginBottom: 30 }}>
                Choose Your Free Starter Guide
              </h2>

              <div className="res-hub-grid">
                {/* Resource Card 1: Women 4-Week Strength Plan */}
                <article className="res-hub-card">
                  <div className="res-hub-media">
                    <img
                      src="/assets/images/resources/strength-plan-page-1.webp"
                      alt="Cover preview of Free 4-Week Strength Training Starter Plan for Indian Women PDF"
                      width={900}
                      height={1273}
                    />
                  </div>
                  <div className="res-hub-body">
                    <span className="res-eyebrow" style={{ marginBottom: 6 }}>
                      Beginner Strength · 4-Page A4 PDF
                    </span>
                    <h3 className="res-h3" style={{ marginBottom: 10 }}>
                      Free 4-Week Strength Training Starter Plan for Indian Women
                    </h3>
                    <p style={{ fontSize: 15, color: 'var(--muted)', marginBottom: 16 }}>
                      Three 30–40 minute full-body workouts per week at home using minimal household gear
                      (mat, chair, wall, optional water bottles), created with insights from an online
                      personal trainer for women.
                    </p>
                    <ul className="res-inside-list" style={{ marginTop: 0, marginBottom: 20 }}>
                      <li className="res-inside-item" style={{ padding: '10px 12px' }}>
                        <Dumbbell size={18} aria-hidden="true" />
                        <span>Workouts A, B &amp; C + Weeks 1–4 progression &amp; printable tracker</span>
                      </li>
                      <li className="res-inside-item" style={{ padding: '10px 12px' }}>
                        <CheckCircle2 size={18} aria-hidden="true" />
                        <span>Pre-start safety checklist, warm-up &amp; recovery guidance</span>
                      </li>
                    </ul>
                    <div style={{ marginTop: 'auto' }}>
                      <a
                        href="/resources/free-strength-training-plan-indian-women/"
                        className="btn-primary"
                        style={{ width: '100%' }}
                      >
                        <span>Explore &amp; Open 4-Week Strength Plan</span>
                        <ArrowRight size={17} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>

                {/* Resource Card 2: 7-Day Indian Diet Plan */}
                <article className="res-hub-card">
                  <div className="res-hub-media">
                    <img
                      src="/assets/images/resources/7-day-indian-meal-planner-cover.webp"
                      alt="Cover preview of Free 7-Day Indian Diet Plan for Weight Loss Vegetarian & Non-Vegetarian Meal Planner PDF"
                      width={424}
                      height={600}
                    />
                  </div>
                  <div className="res-hub-body">
                    <span className="res-eyebrow" style={{ marginBottom: 6 }}>
                      Home Nutrition · 16-Page Printable PDF
                    </span>
                    <h3 className="res-h3" style={{ marginBottom: 10 }}>
                      Free 7-Day Indian Diet Plan for Weight Loss (Veg &amp; Non-Veg)
                    </h3>
                    <p style={{ fontSize: 15, color: 'var(--muted)', marginBottom: 16 }}>
                      Evidence-based meal planner aligned with ICMR-NIN and WHO principles—featuring both
                      North and South Indian family staples, portion visuals, protein charts, and grocery lists.
                    </p>
                    <ul className="res-inside-list" style={{ marginTop: 0, marginBottom: 20 }}>
                      <li className="res-inside-item" style={{ padding: '10px 12px' }}>
                        <Utensils size={18} aria-hidden="true" />
                        <span>Separate 7-day Vegetarian &amp; Non-Vegetarian meal schedules</span>
                      </li>
                      <li className="res-inside-item" style={{ padding: '10px 12px' }}>
                        <CheckCircle2 size={18} aria-hidden="true" />
                        <span>50–25–25 balanced thali guide, swaps &amp; pantry checklist</span>
                      </li>
                    </ul>
                    <div style={{ marginTop: 'auto' }}>
                      <a
                        href="/free-fitness-resources/indian-weight-loss-diet-plan/"
                        className="btn-primary"
                        style={{ width: '100%' }}
                      >
                        <span>Explore &amp; Open 7-Day Meal Planner</span>
                        <ArrowRight size={17} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Complementary Tools & Coaching Section */}
        <section className="res-section res-section--white" aria-labelledby="tools-heading">
          <div className="res-container">
            <ScrollReveal>
              <p className="res-eyebrow">More Free Tools &amp; Services</p>
              <h2 id="tools-heading" className="res-h2" style={{ marginBottom: 26 }}>
                Tools &amp; Coaching Programs to Support Consistency
              </h2>

              <div className="res-cards-3">
                <article className="res-card res-card--cream">
                  <div className="res-card-icon" aria-hidden="true">
                    <Calculator size={22} />
                  </div>
                  <h3>Indian BMI Calculator</h3>
                  <p style={{ marginBottom: 14 }}>
                    Check Asian-Indian BMI thresholds alongside waist-height context and practical habit
                    next steps.
                  </p>
                  <a href="/bmi-calculator/" className="res-inline-link">
                    Open BMI Calculator &rarr;
                  </a>
                </article>

                <article className="res-card res-card--cream">
                  <div className="res-card-icon" aria-hidden="true">
                    <Dumbbell size={22} />
                  </div>
                  <h3>Online Coaching Programs</h3>
                  <p style={{ marginBottom: 14 }}>
                    Live 1-on-1 training with real-time technique cues, home workouts, and accountability from
                    anywhere worldwide.
                  </p>
                  <a href="/services/online-fitness-coach/" className="res-inline-link">
                    Explore Online Coaching &rarr;
                  </a>
                </article>

                <article className="res-card res-card--cream">
                  <div className="res-card-icon" aria-hidden="true">
                    <MessageCircle size={22} />
                  </div>
                  <h3>Book Free Consultation</h3>
                  <p style={{ marginBottom: 14 }}>
                    Unsure which plan matches your energy, schedule, or experience? Message Coach Sandhya
                    on WhatsApp.
                  </p>
                  <a
                    href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20was%20browsing%20your%20free%20resources%20and%20would%20like%20to%20book%20a%20consultation."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="res-inline-link"
                    onClick={() => trackConsultationClick('hub_consultation_card', 'resources-hub')}
                  >
                    Chat on WhatsApp (+91 88826 29003) &rarr;
                  </a>
                </article>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default ResourcesHubApp;
