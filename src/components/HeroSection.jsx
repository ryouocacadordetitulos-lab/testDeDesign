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
            <line
              key={i}
              x1="0" y1={`${10 + i * 12}%`}
              x2="100%" y2={`${10 + i * 12}%`}
              stroke="url(#lineGrad)" strokeWidth="0.5"
            />
          ))}
          {/* Diagonal accents */}
          <line x1="0" y1="100%" x2="40%" y2="0" stroke="#D4A942" strokeWidth="0.3" strokeOpacity="0.15"/>
          <line x1="60%" y1="0" x2="100%" y2="100%" stroke="#D4A942" strokeWidth="0.3" strokeOpacity="0.15"/>
        </svg>

        {/* Floating orbs */}
        <div style={{
          position: 'absolute', top: '15%', left: '8%',
          width: '300px', height: '300px',
          background: 'radial-gradient(circle, rgba(212,169,66,0.12) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite',
        }}/>
        <div style={{
          position: 'absolute', top: '40%', right: '5%',
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(212,169,66,0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite reverse',
        }}/>
      </div>

      {/* Navbar */}
      <nav style={{
        width: '100%', maxWidth: '1200px',
        padding: '1.5rem 2rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        position: 'relative', zIndex: 10,
      }}>
        <Logo size="sm" />
        <a href="#inscricao" className="btn-secondary" style={{ fontSize: '0.85rem', padding: '0.5rem 1.5rem' }}>
          GARANTIR VAGA
        </a>
      </nav>

      {/* Ticker */}
      <div style={{
        width: '100%',
        background: 'linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-dark))',
        padding: '0.5rem 0',
        overflow: 'hidden',
        position: 'relative', zIndex: 5,
      }}>
        <div style={{
          display: 'flex', gap: '3rem',
          animation: 'ticker 30s linear infinite',
          whiteSpace: 'nowrap',
          width: 'max-content',
        }}>
          {[...Array(6)].flatMap(() => [
            '🤠 INSCRIÇÕES ABERTAS',
            '🏠 PROPRIEDADES A PARTIR DE $50',
            '💰 US$150.000 PARA INVESTIR JUNTO',
            '⭐ DEPÓSITO 100% REEMBOLSÁVEL',
            '🇺🇸 MERCADO AMERICANO DE LEILÕES',
          ]).map((item, i) => (
            <span key={i} style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '0.85rem',
              letterSpacing: '0.2em',
              color: 'var(--brown-deep)',
            }}>{item}</span>
          ))}
        </div>
      </div>

      {/* Hero Content */}
      <div style={{
        maxWidth: '1200px', width: '100%',
        padding: '4rem 2rem 6rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center',
        position: 'relative', zIndex: 5,
      }}>
        {/* Left: Text */}
        <div>
          <div className="observe" style={{ opacity: 0, marginBottom: '1.5rem' }}>
            <span className="section-label">1 DIA INTEIRO · EXPEDIÇÃO TOTAL</span>
          </div>

          <div className="observe" style={{ opacity: 0, animationDelay: '0.1s' }}>
            <h1 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3rem, 6vw, 5.5rem)',
              lineHeight: 0.95,
              letterSpacing: '0.03em',
              marginBottom: '1.5rem',
            }}>
              <span style={{ display: 'block', color: 'var(--cream)' }}>COMPRE SUA</span>
              <span style={{ display: 'block' }} className="shimmer-text">PRIMEIRA</span>
              <span style={{ display: 'block', color: 'var(--cream)' }}>PROPRIEDADE</span>
              <span style={{ display: 'block', color: 'var(--gold)' }}>NO LEILÃO</span>
            </h1>
          </div>

          <div className="observe" style={{ opacity: 0, animationDelay: '0.2s' }}>
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '1.1rem',
              maxWidth: '480px',
              marginBottom: '2.5rem',
              lineHeight: 1.7,
            }}>
              Crie uma nova fonte de rendimento e <strong style={{ color: 'var(--cream)' }}>reescreva sua história nos EUA</strong>. Junte-se ao melhor programa prático para iniciantes no mercado imobiliário americano.
            </p>
          </div>

          <div className="observe" style={{ opacity: 0, animationDelay: '0.3s', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#inscricao" className="btn-primary" style={{ fontSize: '1.1rem' }} onClick={onCTA}>
              🤠 QUERO FAZER PARTE!
            </a>
            <a href="#como-funciona" className="btn-secondary">
              COMO FUNCIONA
            </a>
          </div>

          {/* Trust badges */}
          <div className="observe" style={{ opacity: 0, animationDelay: '0.4s', marginTop: '2.5rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {[
              { num: '7+', label: 'Passos do Método' },
              { num: '98%', label: 'Risco Eliminado' },
              { num: '$50', label: 'Menor Propriedade' },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '2rem',
                  color: 'var(--gold)',
                  lineHeight: 1,
                }}>{item.num}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Marcos avatar + card */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          {/* Decorative ring */}
          <div style={{
            position: 'absolute',
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '420px', height: '420px',
            border: '1px solid rgba(212,169,66,0.2)',
            borderRadius: '50%',
            animation: 'rotateGlow 20s linear infinite',
          }}>
            {[0, 90, 180, 270].map(deg => (
              <div key={deg} style={{
                position: 'absolute',
                top: '50%', left: '50%',
                width: '12px', height: '12px',
                background: 'var(--gold)',
                borderRadius: '50%',
                transform: `rotate(${deg}deg) translateX(210px) translateY(-50%)`,
              }}/>
            ))}
          </div>

          {/* Marcos Silhouette / Avatar Card */}
          <div style={{
            width: '340px',
            position: 'relative',
            zIndex: 2,
            animation: 'float 5s ease-in-out infinite',
          }}>
            {/* Avatar placeholder with stylized design */}
            <div style={{
              background: 'linear-gradient(180deg, #3D1F00 0%, #1A0A00 100%)',
              border: '2px solid rgba(212,169,66,0.4)',
              borderRadius: '4px',
              padding: '0',
              position: 'relative',
              overflow: 'hidden',
              aspectRatio: '4/5',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}>
              {/* Gradient bg */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse at 50% 30%, rgba(212,169,66,0.15) 0%, transparent 60%)',
              }}/>

              {/* Stylized person silhouette */}
              <svg viewBox="0 0 280 380" style={{ width: '100%', position: 'absolute', bottom: 0 }}>
                {/* Body */}
                <ellipse cx="140" cy="340" rx="80" ry="40" fill="#D4A942" opacity="0.15"/>
                {/* Torso */}
                <path d="M90 200 Q140 180 190 200 L200 340 L80 340 Z" fill="#2E1800"/>
                {/* Suit jacket */}
                <path d="M90 200 Q110 190 130 195 L120 340 L80 340 Z" fill="#3D2400"/>
                <path d="M190 200 Q170 190 150 195 L160 340 L200 340 Z" fill="#3D2400"/>
                {/* Shirt/tie */}
                <path d="M130 195 L140 340 L150 195 Q140 185 130 195Z" fill="#F5E6C8" opacity="0.8"/>
                <path d="M135 200 L140 270 L145 200 L140 195Z" fill="#D4A942"/>
                {/* Neck */}
                <rect x="128" y="145" width="24" height="55" rx="10" fill="#C4956A"/>
                {/* Head */}
                <ellipse cx="140" cy="135" rx="45" ry="50" fill="#C4956A"/>
                {/* Hat */}
                <ellipse cx="140" cy="95" rx="55" ry="12" fill="#D4A942" opacity="0.9"/>
                <path d="M100 95 Q110 50 140 48 Q170 50 180 95 Z" fill="#D4A942" opacity="0.85"/>
                <line x1="100" y1="86" x2="180" y2="86" stroke="#A87C20" strokeWidth="3"/>
                {/* Star on hat */}
                <path d="M140 68 L142 74 L148 74 L143 78 L145 84 L140 80 L135 84 L137 78 L132 74 L138 74 Z" fill="#FFF" opacity="0.9"/>
                {/* Face features */}
                <ellipse cx="128" cy="130" rx="6" ry="7" fill="#8B5E3C"/>
                <ellipse cx="152" cy="130" rx="6" ry="7" fill="#8B5E3C"/>
                <ellipse cx="128" cy="129" rx="3.5" ry="4" fill="#1A0A00"/>
                <ellipse cx="152" cy="129" rx="3.5" ry="4" fill="#1A0A00"/>
                {/* Smile */}
                <path d="M130 148 Q140 156 150 148" fill="none" stroke="#8B5E3C" strokeWidth="2"/>
                {/* Mustache */}
                <path d="M128 140 Q135 144 140 141 Q145 144 152 140" fill="#5D3A1A" strokeWidth="1"/>
                {/* Arms */}
                <path d="M90 215 Q65 250 75 290" stroke="#2E1800" strokeWidth="18" strokeLinecap="round" fill="none"/>
                <path d="M190 215 Q215 250 205 290" stroke="#2E1800" strokeWidth="18" strokeLinecap="round" fill="none"/>
                {/* Hands */}
                <ellipse cx="76" cy="293" rx="12" ry="10" fill="#C4956A"/>
                <ellipse cx="204" cy="293" rx="12" ry="10" fill="#C4956A"/>
              </svg>

              {/* Bottom info card */}
              <div style={{
                position: 'relative', zIndex: 2,
                background: 'linear-gradient(135deg, rgba(212,169,66,0.15), rgba(212,169,66,0.05))',
                borderTop: '1px solid rgba(212,169,66,0.3)',
                width: '100%', padding: '1rem 1.5rem',
              }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.3rem', color: 'var(--gold)', letterSpacing: '0.1em' }}>
                  MARCOS JACOBER
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
                  FUNDADOR · CAÇADOR DE TÍTULOS
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div style={{
              position: 'absolute', top: '-20px', right: '-20px',
              background: 'linear-gradient(135deg, var(--gold), var(--gold-dark))',
              color: 'var(--brown-deep)',
              fontFamily: "'Bebas Neue', sans-serif",
              borderRadius: '50%',
              width: '90px', height: '90px',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              animation: 'pulse-glow 2s ease-in-out infinite',
              boxShadow: '0 0 30px rgba(212,169,66,0.5)',
            }}>
              <span style={{ fontSize: '0.6rem', letterSpacing: '0.1em' }}>APENAS</span>
              <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>$397</span>
              <span style={{ fontSize: '0.55rem', letterSpacing: '0.05em' }}>REEMBOLSÁVEL</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        color: 'var(--text-muted)', fontSize: '0.7rem', letterSpacing: '0.2em',
        animation: 'float 2s ease-in-out infinite',
      }}>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif" }}>EXPLORAR</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <path d="M8 0 L8 20 M2 14 L8 20 L14 14" stroke="#D4A942" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
    </section>
  );
}
