import './app-banner.css';
import bgLogin from '@/assets/images/bg-login.png';
import ApplicationLogo from '@/assets/images/application-logo.png';

/** Full-screen application splash banner shown while verifying the active session. */
export const AppBanner = () => {
  return (
    <main
      className="ax-app-banner"
      style={{ backgroundImage: `url(${bgLogin})` }}
      aria-label="AstraX Application Banner"
    >
      <div className="ax-app-banner-overlay" aria-hidden="true" />

      <section className="ax-app-banner-card ax-bg-glass" role="status" aria-live="polite">
        <div className="ax-app-banner-logo-wrap">
          <img
            src={ApplicationLogo}
            alt="AstraX Logo"
            className="ax-app-banner-logo"
            width={60}
            height={60}
          />
        </div>

        <div className="ax-app-banner-brand">
          <h1 className="ax-app-banner-title">AstraX</h1>
          <p className="ax-app-banner-subtitle">Student Management Portal</p>
        </div>

        <div className="ax-app-banner-status">
          <div className="ax-app-banner-progress-track" aria-hidden="true">
            <div className="ax-app-banner-progress-bar" />
          </div>
          <p className="ax-app-banner-status-text">Preparing your workspace...</p>
        </div>

        <span className="ax-app-banner-footer">© 2026 AstraX</span>
      </section>
    </main>
  );
};

export default AppBanner;
