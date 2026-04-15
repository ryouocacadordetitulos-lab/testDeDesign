import { useEffect, useRef } from 'react';
import Logo from './Logo';

export default function HeroSection({ onCTA }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('animate-fadeInUp');
          }
        });
      },
      { threshold: 0.1 }
    );
    heroRef.current?.querySelectorAll('.observe').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse 120% 80% at 50% -20%, #3D1F00 0%, #1A0A00 50%, #0D0500 100%)',
      }}
    >
      {/* Geometric background lines */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D4A942" stopOpacity="0"/>
              <stop offset="50%" stopColor="#D4A942" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#D4A942" stopOpacity="0"/>
            </linearGradient>
          </defs>
          {[...Array(8)].map((_, i) => (
            <line key={i} x1="0" y1={`${10 + i * 12}%`} x2="100%" y2={`${10 + i * 12}%`} stroke="url(#lineGrad)" strokeWidth="0.5"/>
          ))}
          <line x1="0" y1="100%" x2="40%" y2="0" stroke="#D4A942" strokeWidth="0.3" strokeOpacity="0.15"/>
          <line x1="60%" y1="0" x2="100%" y2="100%" stroke="#D4A942" strokeWidth="0.3" strokeOpacity="0.15"/>
        </svg>
        <div style={{ position: 'absolute', top: '15%', left: '8%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(212,169,66,0.12) 0%, transparent 70%)', borderRadius: '50%', animation: 'float 6s ease-in-out infinite' }}/>
        <div style={{ position: 'absolute', top: '40%', right: '5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(212,169,66,0.08) 0%, transparent 70%)', borderRadius: '50%', animation: 'float 8s ease-in-out infinite reverse' }}/>
      </div>

      {/* Navbar */}
      <nav className="hero-nav" style={{ width: '100%', maxWidth: '1200px', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 10 }}>
        <Logo size="sm" />
        <a href="#inscricao" className="btn-secondary" style={{ fontSize: '0.85rem', padding: '0.5rem 1.5rem' }}>GARANTIR VAGA</a>
      </nav>

      {/* Ticker */}
      <div style={{ width: '100%', background: 'linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-dark))', padding: '0.5rem 0', overflow: 'hidden', position: 'relative', zIndex: 5 }}>
        <div style={{ display: 'flex', gap: '3rem', animation: 'ticker 30s linear infinite', whiteSpace: 'nowrap', width: 'max-content' }}>
          {[...Array(6)].flatMap(() => [
            '🤠 INSCRIÇÕES ABERTAS', '🏠 PROPRIEDADES A PARTIR DE $50',
            '💰 US$150.000 PARA INVESTIR JUNTO', '⭐ DEPÓSITO 100% REEMBOLSÁVEL', '🇺🇸 MERCADO AMERICANO DE LEILÕES',
          ]).map((item, i) => (
            <span key={i} style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '0.85rem', letterSpacing: '0.2em', color: 'var(--brown-deep)' }}>{item}</span>
          ))}
        </div>
      </div>

      {/* Hero Content */}
      <div className="hero-grid" style={{ maxWidth: '1200px', width: '100%', padding: '4rem 2rem 6rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 5 }}>
        {/* Left: Text */}
        <div>
          <div className="observe" style={{ opacity: 0, marginBottom: '1.5rem' }}>
            <span className="section-label">1 DIA INTEIRO · EXPEDIÇÃO TOTAL</span>
          </div>
          <div className="observe" style={{ opacity: 0, animationDelay: '0.1s' }}>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 0.95, letterSpacing: '0.03em', marginBottom: '1.5rem' }}>
              <span style={{ display: 'block', color: 'var(--cream)' }}>COMPRE SUA</span>
              <span style={{ display: 'block' }} className="shimmer-text">PRIMEIRA</span>
              <span style={{ display: 'block', color: 'var(--cream)' }}>PROPRIEDADE</span>
              <span style={{ display: 'block', color: 'var(--gold)' }}>NO LEILÃO</span>
            </h1>
          </div>
          <div className="observe" style={{ opacity: 0, animationDelay: '0.2s' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '480px', marginBottom: '2.5rem', lineHeight: 1.7 }}>
              Crie uma nova fonte de rendimento e <strong style={{ color: 'var(--cream)' }}>reescreva sua história nos EUA</strong>. Junte-se ao melhor programa prático para iniciantes no mercado imobiliário americano.
            </p>
          </div>
          <div className="observe" style={{ opacity: 0, animationDelay: '0.3s', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#inscricao" className="btn-primary" style={{ fontSize: '1.1rem' }} onClick={onCTA}>🤠 QUERO FAZER PARTE!</a>
            <a href="#como-funciona" className="btn-secondary">COMO FUNCIONA</a>
          </div>
          <div className="observe" style={{ opacity: 0, animationDelay: '0.4s', marginTop: '2.5rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {[{ num: '7+', label: 'Passos do Método' }, { num: '98%', label: 'Risco Eliminado' }, { num: '$50', label: 'Menor Propriedade' }].map((item, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2rem', color: 'var(--gold)', lineHeight: 1 }}>{item.num}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Marcos real image */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          {/* Decorative ring */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '420px', height: '420px', border: '1px solid rgba(212,169,66,0.2)', borderRadius: '50%', animation: 'rotateGlow 20s linear infinite', pointerEvents: 'none' }}>
            {[0, 90, 180, 270].map(deg => (
              <div key={deg} style={{ position: 'absolute', top: '50%', left: '50%', width: '10px', height: '10px', background: 'var(--gold)', borderRadius: '50%', transform: `rotate(${deg}deg) translateX(210px) translateY(-50%)` }}/>
            ))}
          </div>

          <div style={{ position: 'relative', zIndex: 2, animation: 'float 5s ease-in-out infinite', maxWidth: '360px', width: '100%' }}>
            {/* Image container */}
            <div style={{ position: 'relative', borderRadius: '4px', overflow: 'hidden', border: '2px solid rgba(212,169,66,0.35)', boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(212,169,66,0.15)' }}>
              <img
                src="/marcos-hero.png"
                alt="Marcos Jacober — Caçador de Títulos"
                style={{ width: '100%', display: 'block', objectFit: 'cover' }}
              />
              {/* Gold gradient overlay bottom */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%', background: 'linear-gradient(to top, rgba(13,5,0,0.95) 0%, transparent 100%)' }}/>
              {/* Name tag */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.2rem 1.5rem' }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.4rem', color: 'var(--gold)', letterSpacing: '0.1em' }}>MARCOS JACOBER</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>FUNDADOR · CAÇADOR DE TÍTULOS</div>
              </div>
            </div>

            {/* Price badge */}
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', background: 'linear-gradient(135deg, var(--gold), var(--gold-dark))', color: 'var(--brown-deep)', fontFamily: "'Bebas Neue', sans-serif", borderRadius: '50%', width: '90px', height: '90px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', animation: 'pulse-glow 2s ease-in-out infinite', boxShadow: '0 0 30px rgba(212,169,66,0.5)' }}>
              <span style={{ fontSize: '0.6rem', letterSpacing: '0.1em' }}>APENAS</span>
              <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>$397</span>
              <span style={{ fontSize: '0.55rem', letterSpacing: '0.05em' }}>REEMBOLSÁVEL</span>
            </div>

            {/* Floating stat */}
            <div style={{ position: 'absolute', bottom: '80px', left: '-24px', background: 'rgba(13,5,0,0.9)', border: '1px solid rgba(212,169,66,0.35)', backdropFilter: 'blur(10px)', borderRadius: '4px', padding: '0.75rem 1rem', animation: 'float 4s ease-in-out infinite 1s' }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.4rem', color: 'var(--gold)', lineHeight: 1 }}>$150K</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Para investir junto</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.7rem', letterSpacing: '0.2em', animation: 'float 2s ease-in-out infinite' }}>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif" }}>EXPLORAR</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <path d="M8 0 L8 20 M2 14 L8 20 L14 14" stroke="#D4A942" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
    </section>
  );
}
