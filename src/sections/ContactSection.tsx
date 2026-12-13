import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { CONTACT_INFO, CV_CONFIG, NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/MotionPrimitives';

const WhatsAppMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.94 9.94 0 0 0-8.49 15.14L2 22l5.02-1.49A9.95 9.95 0 1 0 12.04 2Zm5.8 14.07c-.24.69-1.42 1.32-1.97 1.4-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.17 1.41Z" />
  </svg>
);

const GitHubMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.96 10.96 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const LinkedInMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

const FacebookMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
  </svg>
);

const InstagramMark: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <section id="contact" className="contact-section zone-light" aria-labelledby="contact-heading">
      <div className="contact-section__ambient" aria-hidden="true" />

      <div className="container">
        <div className="contact-grid">
          <Reveal>
            <div className="contact-lead">
              <span className="section-eyebrow section-eyebrow--light">05 / CONTACT</span>
              <h2 id="contact-heading" className="editorial-heading contact-title">
                {CONTACT_INFO.heading}
              </h2>
              <p className="contact-supporting">{CONTACT_INFO.supportingText}</p>

              <div className="contact-cta-row">
                <a href={CONTACT_INFO.mailtoHref} className="btn btn--primary">
                  <Mail size={17} strokeWidth={1.85} aria-hidden="true" />
                  <span>Send Email</span>
                  <ArrowUpRight size={16} strokeWidth={1.85} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn--secondary"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={16} strokeWidth={2} aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} strokeWidth={1.8} aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                {CV_CONFIG.available && CV_CONFIG.url && (
                  <a
                    href={CV_CONFIG.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary"
                  >
                    <span>{CV_CONFIG.label}</span>
                    <ArrowUpRight size={16} strokeWidth={1.85} aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="contact-channels" aria-label="Direct contact channels">
                <a href={CONTACT_INFO.mailtoHref} className="contact-channel-card">
                  <div className="contact-channel-card__left">
                    <span className="contact-channel-card__icon">
                      <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="contact-channel-card__label">Email</span>
                      <span className="contact-channel-card__value">{CONTACT_INFO.email}</span>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="contact-channel-card__arrow"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-card"
                >
                  <div className="contact-channel-card__left">
                    <span className="contact-channel-card__icon">
                      <WhatsAppMark />
                    </span>
                    <div>
                      <span className="contact-channel-card__label">WhatsApp</span>
                      <span className="contact-channel-card__value">
                        {CONTACT_INFO.whatsappDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="contact-channel-card__arrow"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="contact-socials-grid" aria-label="Social profiles">
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-tile"
                >
                  <span className="contact-social-tile__icon">
                    <GitHubMark />
                  </span>
                  <div className="contact-social-tile__text">
                    <span className="contact-social-tile__name">GitHub</span>
                    <span className="contact-social-tile__handle">{CONTACT_INFO.githubHandle}</span>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="contact-channel-card__arrow"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-tile"
                >
                  <span className="contact-social-tile__icon">
                    <LinkedInMark />
                  </span>
                  <div className="contact-social-tile__text">
                    <span className="contact-social-tile__name">LinkedIn</span>
                    <span className="contact-social-tile__handle">
                      {CONTACT_INFO.linkedinLabel}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="contact-channel-card__arrow"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-tile"
                >
                  <span className="contact-social-tile__icon">
                    <FacebookMark />
                  </span>
                  <div className="contact-social-tile__text">
                    <span className="contact-social-tile__name">Facebook</span>
                    <span className="contact-social-tile__handle">
                      {CONTACT_INFO.facebookHandle}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="contact-channel-card__arrow"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-tile"
                >
                  <span className="contact-social-tile__icon">
                    <InstagramMark />
                  </span>
                  <div className="contact-social-tile__text">
                    <span className="contact-social-tile__name">Instagram</span>
                    <span className="contact-social-tile__handle">
                      {CONTACT_INFO.instagramHandle}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="contact-channel-card__arrow"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="contact-location-row">
                <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
                <span className="contact-location-row__sep" aria-hidden="true">
                  •
                </span>
                <span>{PERSONAL_INFO.availabilityStatus}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p className="site-footer__copy">
            © {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={item.href} className="site-footer__link">
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#home" className="site-footer__top" aria-label="Back to top">
            <span>Top</span>
            <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </section>
  );
};
