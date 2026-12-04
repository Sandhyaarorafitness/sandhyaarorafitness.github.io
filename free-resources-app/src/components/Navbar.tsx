import { useEffect, useRef, useState } from 'react';
import { trackConsultationClick } from '../services/analytics';

const SERVICES = [
  {
    href: '/services/personal-fitness-trainer/',
    title: '1-on-1 Personal Training',
    sub: 'Fully customised in-person or online coaching',
  },
  {
    href: '/services/weight-loss-training/',
    title: 'Weight Loss Training',
    sub: 'Fat loss workouts & Indian diet coaching',
  },
  {
    href: '/services/yoga-training/',
    title: 'Yoga Training',
    sub: 'Hatha yoga, pranayama & mobility online',
  },
  {
    href: '/services/aerobics-training/',
    title: 'Aerobics Training',
    sub: 'High-energy & low-impact online cardio',
  },
  {
    href: '/services/meditation-training/',
    title: 'Meditation Training',
    sub: 'Guided mindfulness, stress relief & sleep',
  },
  {
    href: '/services/online-fitness-coach/',
    title: 'Online Coaching Programs',
    sub: 'Live 1-on-1 training from anywhere',
  },
  {
    href: '/services/group-fitness-classes/',
    title: 'Group Fitness Classes',
    sub: 'HIIT, strength & functional training',
  },
  {
    href: '/services/nutrition-coaching/',
    title: 'Nutrition Coaching',
    sub: 'Sustainable guidance for Indian food & lifestyle',
  },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  return (
    <header>
      <nav className="saf-nav" aria-label="Main navigation">
        <a href="/" className="saf-nav-logo">
          <img
            src="https://i.ibb.co/vvPXz7xR/Sandhya-Arora-Fitness-logo.jpg"
            alt="Sandhya Arora Fitness Logo"
            width={160}
            height={56}
          />
        </a>

        <button
          type="button"
          className="saf-nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="safNavLinks"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`saf-nav-links ${menuOpen ? 'open' : ''}`} id="safNavLinks">
          <li>
            <a href="/#about">About</a>
          </li>
          <li ref={dropdownRef} className={`saf-has-dropdown ${dropdownOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="saf-dropdown-toggle"
              aria-expanded={dropdownOpen}
              aria-controls="safServicesDropdownMenu"
              onClick={() => setDropdownOpen((prev) => !prev)}
            >
              <span>Services</span>
              <span className="saf-dropdown-caret" aria-hidden="true" />
            </button>
            <ul className="saf-dropdown-menu" id="safServicesDropdownMenu">
              {SERVICES.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    {item.title}
                    <small>{item.sub}</small>
                  </a>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <a href="/pricing/">Pricing</a>
          </li>
          <li>
            <a href="/locations/">Locations</a>
          </li>
          <li>
            <a href="/bmi-calculator/">BMI Calculator</a>
          </li>
          <li>
            <a href="/blogs/">Blogs</a>
          </li>
          <li>
            <a
              href="/free-fitness-resources/indian-weight-loss-diet-plan/"
              aria-current="page"
              style={{ color: 'var(--red-light)', fontWeight: 600 }}
            >
              Resources
            </a>
          </li>
          <li>
            <a href="/#testimonials">Results</a>
          </li>
          <li>
            <a
              href="https://wa.me/918882629003?text=Hi%20Sandhya%2C%20I%20would%20like%20to%20book%20a%20free%20consultation%20call."
              className="saf-nav-cta"
              target="_blank"
              rel="noopener noreferrer"
              data-wa-placement="navbar"
              onClick={() => trackConsultationClick('navbar')}
            >
              Book Free Call
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
