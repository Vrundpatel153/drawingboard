import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import { WHATSAPP_NUMBER } from '../utils/siteConfig';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import { ThankYouMailIcon } from '../components/FigmaV2Illustrations';
import '../styles/figmaV2Shared.css';
import './NewStatusPage.css';

export default function NewThankYouPage() {
  const location = useLocation();
  const briefMsg =
    location.state?.brief ||
    'Hi The Drawing Board, I just submitted my project enquiry and would like to chat about my brief.';

  useSEO({
    title: 'Thank You — The Drawing Board',
    description:
      'Enquiry received. We have got your brief and will get back to you within 24 hours.',
    noindex: true,
  });

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(briefMsg)}`;

  return (
    <div className="fv2-scope newstatus-page">
      <V2Navbar />

      <main className="nst-main fv2-container">
        <div className="nst-card">
          <div className="nst-hero-wrap">
            <span className="nst-pill is-lime is-top-left">Enquiry received.</span>
            <h1 className="nst-h1">
              Thank
              <br />
              You!
            </h1>
            <span className="nst-pill is-lavender is-bot-right">We’re on it.</span>
          </div>

          <p className="nst-desc">
            We’ve got your brief and will get back to you within 24 hours.
          </p>

          <div className="nst-icon-wrap">
            <ThankYouMailIcon className="nst-icon nst-icon-mail" />
          </div>

          <div className="nst-actions">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="fv2-btn-primary nst-btn"
            >
              <span>Chat on Whatsapp with this brief</span>
              <span aria-hidden="true">→</span>
            </a>
            <Link to="/newcontact" className="fv2-btn-outline nst-btn">
              Send another enquiry
            </Link>
          </div>
        </div>
      </main>

      <EditorialFooter />
    </div>
  );
}
