import { useEffect, useRef } from 'react';

const phases = [
  {
    phase: 'FASE 01',
    name: 'PREPARAÇÃO',
    emoji: '🎓',
    color: '#D4A942',
    steps: [
      'Acesso imediato à área de membros',
      'Introdução ao mundo dos Tax Liens e Tax Deeds',
      'Mentalidade correta para investir',
      'Assista no seu ritmo, quantas vezes quiser',
    ],
    desc: 'Assim que realizar seu depósito, sua área de membros será liberada. Não importa se você não sabe absolutamente nada — começamos do zero.',
  },
  {
    phase: 'FASE 02',
    name: 'PRÁTICA',
    emoji: '🏆',
    color: '#27AE60',
    steps: [
      'Aula AO VIVO com Marcos Jacober via Zoom',
      'Revisão completa com mentores especialistas',
      'Execução passo a passo em grupo',
      'Compra da sua primeira propriedade',
    ],
    desc: 'Vamos todos juntos, executando um passo de cada vez, até que você compre sua primeira propriedade eliminando 98% dos riscos.',
  },
];

export default function HowItWorksSection() {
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="como-funciona"
      ref={ref}
      style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(180deg, #1A0A00 0%, #0D0500 100%)',
        position: 'relative',
      }}
    >
      {/* Big text watermark */}
      <div style={{
        position: 'absolute', left: '-40px', top: '50%',
        transform: 'translateY(-50%) rotate(-90deg)',
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: '8rem', color: 'rgba(212,169,66,0.04)',
        userSelect: 'none', whiteSpace: 'nowrap',
      }}>EXPEDIÇÃO DO CAÇADOR</div>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginBottom: '6rem' }}>
          <span className="section-label">O MÉTODO</span>
          <div className="divider-gold" />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            letterSpacing: '0.05em',
            marginTop: '1rem',
          }}>
            COMO FUNCIONA A{' '}
            <span style={{ color: 'var(--gold)' }}>EXPEDIÇÃO DO CAÇADOR?</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '1.5rem auto 0', lineHeight: 1.7 }}>
            O treinamento é dividido em duas fases estratégicas: preparação teórica e imersão prática com Marcos ao vivo.
          </p>
        </div>

        {/* Timeline connector */}
        <div style={{ position: 'relative' }}>
          {/* Center line */}
          <div style={{
            position: 'absolute',
            top: 0, bottom: 0, left: '50%',
            width: '1px',
            background: 'linear-gradient(180deg, var(--gold) 0%, transparent 100%)',
            transform: 'translateX(-50%)',
          }}/>

          {phases.map((phase, i) => (
            <div
              key={i}
              className="obs"
              style={{
                opacity: 0,
                display: 'grid',
                gridTemplateColumns: '1fr 80px 1fr',
                gap: '2rem',
                alignItems: 'start',
                marginBottom: '4rem',
              }}
            >
              {/* Left side */}
              <div style={{ textAlign: i === 0 ? 'right' : 'left', gridColumn: i === 0 ? 1 : 3 }}>
                <div className="card-dark" style={{
                  padding: '2.5rem',
                  borderRadius: '2px',
                  display: 'inline-block',
                  textAlign: 'left',
                  width: '100%',
                  maxWidth: '460px',
                  float: i === 0 ? 'right' : 'left',
                }}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '0.8rem', letterSpacing: '0.3em',
                    color: phase.color, marginBottom: '0.5rem',
                  }}>
                    {phase.phase}
                  </div>
                  <h3 style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '2rem', letterSpacing: '0.1em',
                    color: 'var(--cream)', marginBottom: '1rem',
                  }}>
                    {phase.name}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    {phase.desc}
                  </p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {phase.steps.map((step, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--cream)' }}>
                        <span style={{
                          width: '18px', height: '18px', borderRadius: '50%',
                          background: `${phase.color}20`, border: `1px solid ${phase.color}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.6rem', color: phase.color, flexShrink: 0,
                        }}>✓</span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Center node */}
              <div style={{
                gridColumn: 2,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                paddingTop: '2.5rem',
              }}>
                <div style={{
                  width: '64px', height: '64px',
                  background: `linear-gradient(135deg, ${phase.color}30, ${phase.color}10)`,
                  border: `2px solid ${phase.color}`,
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.8rem',
                  boxShadow: `0 0 20px ${phase.color}40`,
                }}>
                  {phase.emoji}
                </div>
              </div>

              {/* Right placeholder to keep grid */}
              {i === 0 && <div style={{ gridColumn: 3 }} />}
              {i === 1 && <div style={{ gridColumn: 1 }} />}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginTop: '3rem' }}>
          <a href="#inscricao" className="btn-primary">
            🤠 QUERO ESTAR AO VIVO COM O CAÇADOR!!
          </a>
        </div>
      </div>
    </section>
  );
}
