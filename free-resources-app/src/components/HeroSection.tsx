import { ArrowDown, BookOpenCheck, CheckCircle2, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { SplitText } from './reactbits/SplitText';
import { trackConsultationClick } from '../services/analytics';

export function HeroSection() {
  return (
    <section className="res-hero" aria-labelledby="hero-page-heading">
      <div className="res-container">
        <nav className="res-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/services/nutrition-coaching/">Free Fitness Resources</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">7-Day Indian Fat-Loss Meal Planner</span>
        </nav>

        <div className="res-hero-grid">
          <div>
            <div className="res-hero-badges">
              <span className="res-pill res-pill--accent">
                <BookOpenCheck size={14} aria-hidden="true" />
                Free 16-Page Downloadable PDF
              </span>
              <span className="res-pill">Veg &amp; Non-Veg Tracks Included</span>
              <span className="res-pill">ICMR-NIN Aligned</span>
            </div>

            <h1 id="hero-page-heading" className="res-hero-h1">
              <SplitText
                text="Free 7-Day Indian Diet Plan for Weight Loss"
                tag="span"
                staggerMs={24}
                immediate
              />{' '}
              <span style={{ display: 'inline-block' }}>
                – <em>Vegetarian &amp; Non-Vegetarian</em> Meal Planner
              </span>
            </h1>

            <p className="res-hero-sub">
              Discover how everyday home-cooked meals—dal, roti, rice, idli, sambar, poha, chilla,
              paneer, tofu, eggs, chicken, and fish—can support steady fat loss without extreme crash
              dieting, imported superfoods, or cooking two separate dinners for yourself.
            </p>

            <ul className="res-hero-checklist">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Complete 7-Day Vegetarian Meal Plan</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Complete 7-Day Non-Vegetarian Plan</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>North &amp; South Indian Options</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Visual Plate &amp; Hand Portion Guide</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Protein &amp; Swap Reference Matrix</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Ready-to-Shop Grocery Checklist</span>
              </li>
            </ul>

            <div className="res-hero-ctas">
              <a href="#download-planner" className="btn-primary">
                <span>Get the Free 16-Page PDF</span>
                <ArrowDown size={18} aria-hidden="true" />
              </a>
              <a
                href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20would%20like%20personalized%20nutrition%20and%20fitness%20coaching."
                className="btn-outline-light"
                target="_blank"
                rel="noopener noreferrer"
                data-wa-placement="hero_whatsapp"
                onClick={() => trackConsultationClick('hero_whatsapp')}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Talk to Coach Sandhya</span>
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
                src="/assets/images/resources/7-day-indian-meal-planner-cover.webp"
                alt="Cover of the 16-page Free 7-Day Indian Fat-Loss Meal Planner PDF Guide by Sandhya Arora Fitness"
                className="res-book-cover"
                width={424}
                height={600}
              />
              <div>
                <p style={{ margin: '0 0 8px', fontSize: 14.5, fontWeight: 600, color: '#FFFFFF' }}>
                  Curated by Sandhya Arora (10+ Years Experience)
                </p>
                <div className="res-mockup-meta">
                  <span className="res-mockup-chip">16 Formatted Pages</span>
                  <span className="res-mockup-chip">Mobile &amp; Print Friendly</span>
                  <span className="res-mockup-chip">Instant PDF Access</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
