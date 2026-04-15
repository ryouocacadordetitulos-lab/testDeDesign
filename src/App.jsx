import HeroSection from './components/HeroSection';
import BarriersSection from './components/BarriersSection';
import HowItWorksSection from './components/HowItWorksSection';
import DealDeskSection from './components/DealDeskSection';
import TestimonialsSection from './components/TestimonialsSection';
import BonusSection from './components/BonusSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import FooterSection from './components/FooterSection';

export default function App() {
  const handleCTA = (e) => {
    e.preventDefault();
    document.getElementById('inscricao')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <HeroSection onCTA={handleCTA} />
      <BarriersSection />
      <HowItWorksSection />
      <DealDeskSection />
      <TestimonialsSection />
      <BonusSection />
      <PricingSection />
      <FAQSection />
      <FooterSection />

      {/* Sticky CTA bar */}
      <div style={{
        position: 'fixed',
        bottom: 0, left: 0, right: 0,
        background: 'linear-gradient(90deg, #1A0A00, #0D0500)',
        borderTop: '1px solid rgba(212,169,66,0.3)',
        padding: '0.75rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
        backdropFilter: 'blur(10px)',
        gap: '1rem',
      }}>
        <div className="sticky-bar-text">
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '0.9rem', letterSpacing: '0.2em',
            color: 'var(--cream)',
          }}>
            🤠 EXPEDIÇÃO CAÇADOR DE TÍTULOS
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Depósito reembolsável · Vagas limitadas
          </div>
        </div>
        <a href="#inscricao" className="btn-primary" style={{ fontSize: '0.9rem', padding: '0.6rem 1.8rem', marginLeft: 'auto' }}>
          GARANTIR VAGA — US$397
        </a>
      </div>

      {/* Bottom padding for sticky bar */}
      <div style={{ height: '60px' }} />
    </>
  );
}
