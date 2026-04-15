import { useEffect, useRef } from 'react';

const barriers = [
  {
    icon: '💸',
    problem: 'Não tem dinheiro suficiente?',
    solution: 'Há propriedades à venda a partir de $50. Além disso, disponibilizamos US$150.000 para investir junto com você.',
    color: '#C0392B',
  },
  {
    icon: '⏰',
    problem: 'Troca tempo por dinheiro?',
    solution: 'Aprenda formas de fazer o dinheiro trabalhar para você — crie renda passiva no mercado imobiliário americano.',
    color: '#D4A942',
  },
  {
    icon: '📚',
    problem: 'Não tem conhecimento?',
    solution: 'Aprenda os 7 passos do método do Caçador de Títulos do zero, com quem já fez na prática.',
    color: '#27AE60',
  },
];

export default function BarriersSection() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.obs').forEach((el, i) => {
              setTimeout(() => el.classList.add('animate-fadeInUp'), i * 150);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(180deg, #0D0500 0%, #1A0A00 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative X */}
      <div style={{
        position: 'absolute', right: '-80px', top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '400px',
        fontFamily: "'Bebas Neue', sans-serif",
        color: 'rgba(212,169,66,0.03)',
        userSelect: 'none',
        lineHeight: 1,
      }}>✕</div>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-label">O PROBLEMA</span>
          <div className="divider-gold" />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            letterSpacing: '0.05em',
            lineHeight: 1.1,
            marginTop: '1rem',
          }}>
            A EXPEDIÇÃO ELIMINA AS{' '}
            <span style={{ color: 'var(--gold)' }}>3 PRINCIPAIS BARREIRAS</span>
            <br />
            DE QUEM QUER INICIAR NO MERCADO IMOBILIÁRIO
          </h2>
        </div>

        {/* Barriers grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
        }}>
          {barriers.map((b, i) => (
            <div
              key={i}
              className="obs card-dark"
              style={{
                opacity: 0,
                padding: '2.5rem',
                borderRadius: '2px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top accent line */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: '3px',
                background: `linear-gradient(90deg, transparent, ${b.color}, transparent)`,
              }}/>

              {/* Number */}
              <div style={{
                position: 'absolute', top: '1.5rem', right: '1.5rem',
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '4rem',
                color: 'rgba(212,169,66,0.08)',
                lineHeight: 1,
              }}>0{i + 1}</div>

              {/* Icon */}
              <div style={{
                fontSize: '3rem',
                marginBottom: '1.5rem',
                width: '64px', height: '64px',
                background: `rgba(${i === 0 ? '192,57,43' : i === 1 ? '212,169,66' : '39,174,96'},0.1)`,
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: `1px solid ${b.color}30`,
              }}>
                {b.icon}
              </div>

              {/* Problem */}
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.3rem',
                color: 'var(--cream)',
                marginBottom: '1rem',
                fontStyle: 'italic',
              }}>
                "{b.problem}"
              </h3>

              {/* Divider */}
              <div style={{
                width: '40px', height: '2px',
                background: b.color,
                marginBottom: '1rem',
              }}/>

              {/* Solution */}
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {b.solution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
