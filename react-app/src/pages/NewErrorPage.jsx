import React from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import { ErrorWindowIcon } from '../components/FigmaV2Illustrations';
import '../styles/figmaV2Shared.css';
import './NewStatusPage.css';

export default function NewErrorPage() {
  useSEO({
    title: 'Page Not Found — The Drawing Board',
    description: 'The page you are looking for does not exist or has been removed.',
    noindex: true,
  });

  return (
    <div className="fv2-scope newstatus-page">
      <V2Navbar />

      <main className="nst-main fv2-container">
        <div className="nst-card">
          <div className="nst-hero-wrap is-error">
            <span className="nst-pill is-lime is-oops">Oops!</span>
            <h1 className="nst-h1">
              Page
              <br />
              Not Found
            </h1>
          </div>

          <p className="nst-desc">
            The page you’re looking for doesn’t exist or has been removed.
          </p>

          <div className="nst-icon-wrap">
            <ErrorWindowIcon className="nst-icon nst-icon-error" />
          </div>

          <div className="nst-actions">
            <Link to="/newhome" className="fv2-btn-primary nst-btn">
              <span>Back to Home</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/newwork" className="fv2-btn-outline nst-btn">
              Explore our work
            </Link>
          </div>
        </div>
      </main>

      <EditorialFooter />
    </div>
  );
}
