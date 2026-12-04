import { trackConsultationClick } from '../services/analytics';

export function Footer() {
  return (
    <footer className="saf-footer">
      <div className="saf-footer-top">
        <div className="saf-footer-col">
          <img
            src="https://i.ibb.co/vvPXz7xR/Sandhya-Arora-Fitness-logo.jpg"
            alt="Sandhya Arora Fitness"
            className="saf-footer-logo"
            width={148}
            height={52}
            loading="lazy"
          />
          <p style={{ fontSize: 13.5, lineHeight: 1.7, margin: '0 0 12px', color: 'rgba(255,255,255,0.72)' }}>
            Certified personal fitness trainer &amp; nutrition coach helping busy women and men across India
            and globally build lasting health with realistic home-cooked Indian food.
          </p>
          <p style={{ fontSize: 13, margin: 0, color: 'rgba(255,255,255,0.6)' }}>
            Akashdarshan Apartment, 191, Mayur Vihar Phase I, New Delhi, Delhi 110091
          </p>
        </div>

        <div className="saf-footer-col">
          <h4>Coaching Programs</h4>
          <ul>
            <li><a href="/services/nutrition-coaching/">Nutrition Coaching</a></li>
            <li><a href="/services/weight-loss-training/">Weight Loss Training</a></li>
            <li><a href="/services/personal-fitness-trainer/">1-on-1 Personal Training</a></li>
            <li><a href="/services/online-fitness-coach/">Online Coaching Programs</a></li>
            <li><a href="/services/group-fitness-classes/">Group Fitness Classes</a></li>
          </ul>
        </div>

        <div className="saf-footer-col">
          <h4>Resources</h4>
          <ul>
            <li><a href="/free-fitness-resources/indian-weight-loss-diet-plan/">7-Day Indian Diet Plan (PDF)</a></li>
            <li><a href="/bmi-calculator/">Indian BMI Calculator</a></li>
            <li><a href="/blogs/articles/nutrition-for-fat-loss/">Nutrition for Fat Loss Article</a></li>
            <li><a href="/blogs/articles/weight-loss-vs-fat-loss-guide/">Weight Loss vs Fat Loss Guide</a></li>
            <li><a href="/pricing/">Monthly Coaching Plans</a></li>
          </ul>
        </div>

        <div className="saf-footer-col">
          <h4>Connect &amp; Legal</h4>
          <ul>
            <li>
              <a
                href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20read%20your%207-Day%20Indian%20Diet%20Plan%20guide%20and%20want%20to%20book%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                data-wa-placement="footer_whatsapp"
                onClick={() => trackConsultationClick('footer_whatsapp')}
              >
                WhatsApp: +91 88826 29003
              </a>
            </li>
            <li><a href="mailto:contact@sandhyaarorafitness.com">contact@sandhyaarorafitness.com</a></li>
            <li><a href="/privacy-policy/">Privacy Policy (DPDP Aligned)</a></li>
            <li><a href="/locations/">Delhi NCR Studio &amp; Service Areas</a></li>
            <li><a href="/#testimonials">Verified Client Transformations</a></li>
          </ul>
        </div>
      </div>

      <div className="saf-footer-bottom">
        <span>&copy; 2026 Sandhya Arora Fitness. All rights reserved.</span>
        <span>Educational nutrition information; consult a physician for medical nutrition conditions.</span>
      </div>
    </footer>
  );
}
