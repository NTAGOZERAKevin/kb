import { Outlet } from 'react-router-dom';
import { BackToTop, ScrollProgress } from '../ui/ScrollProgress.jsx';
import { SupportAssistant } from '../assistant/SupportAssistant.jsx';
import { FirstOrderNotice } from '../onboarding/FirstOrderNotice.jsx';
import { Footer } from './Footer.jsx';
import { Navbar } from './Navbar.jsx';

export function SiteLayout() {
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <FirstOrderNotice />
      <SupportAssistant />
    </div>
  );
}
