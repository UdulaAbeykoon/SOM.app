import { useCallback } from 'react';
import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import gradientVideo from '../../assets/gradientbg.mp4';
import './App.css';

function Landing() {
  const portalUrl = process.env.AUTH_PORTAL_URL;
  const portalEnabled = Boolean(portalUrl);

  const handlePortalClick = useCallback(() => {
    if (!portalUrl) return;
    window.open(portalUrl, '_blank', 'noopener,noreferrer');
  }, [portalUrl]);

  return (
    <div className="scene">
      <video
        className="background-video"
        src={gradientVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className="page">
        <div className="welcome-card">
          <section className="intro-panel">
            <div className="brand-row">
              <div>
                <p className="eyebrow">ENTER</p>
                <h1 className="hero-wordmark">STATE OF MIND.</h1>
                <p className="lead">Take Back Your Time.</p>
              </div>
            </div>
            <button
              className="cta-button"
              onClick={handlePortalClick}
              disabled={!portalEnabled}
              title={
                portalEnabled
                  ? 'Open auth portal'
                  : 'Set AUTH_PORTAL_URL to enable this button'
              }
            >
              Sign up
            </button>
            {!portalEnabled ? (
              <p className="status-message warning">
                Set `AUTH_PORTAL_URL` to open the external auth portal in your browser.
              </p>
            ) : null}
            <p className="terms">
              By signing up, you agree to our Terms of Service and Privacy Policy.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
      </Routes>
    </Router>
  );
}
