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
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-label">O MÉTODO</span>
          <div className="divider-gold" />
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '0.05em', marginTop: '1rem' }}>
            COMO FUNCIONA A <span style={{ color: 'var(--gold)' }}>EXPEDIÇÃO DO CAÇADOR?</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '1.5rem auto 0', lineHeight: 1.7 }}>
            O treinamento é dividido em duas fases estratégicas: preparação teórica e imersão prática com Marcos ao vivo.
          </p>
        </div>

        {/* Authority image + phases */}
        <div className="howit-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 320px 1fr', gap: '2rem', alignItems: 'center' }}>

          {/* Phase 01 */}
          <div className="obs card-dark" style={{ opacity: 0, padding: '2.5rem', borderRadius: '2px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, transparent, ${phases[0].color}, transparent)` }}/>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '0.8rem', letterSpacing: '0.3em', color: phases[0].color, marginBottom: '0.5rem' }}>{phases[0].phase}</div>
            <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2rem', letterSpacing: '0.1em', color: 'var(--cream)', marginBottom: '1rem' }}>{phases[0].name}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>{phases[0].desc}</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {phases[0].steps.map((step, j) => (
                <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--cream)' }}>
                  <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: `${phases[0].color}20`, border: `1px solid ${phases[0].color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: phases[0].color, flexShrink: 0 }}>✓</span>
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* Center: Marcos authority image */}
          <div className="obs" style={{ opacity: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ position: 'relative', width: '100%' }}>
              <div style={{ position: 'absolute', inset: '-15px', background: 'radial-gradient(ellipse, rgba(212,169,66,0.18) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }}/>
              <img
                src="/marcos-authority.png"
                alt="Marcos Jacober — autoridade no mercado"
                style={{ width: '100%', display: 'block', position: 'relative', zIndex: 1, borderRadius: '2px', filter: 'drop-shadow(0 20px 50px rgba(0,0,0,0.8))' }}
              />
            </div>
            <div style={{ background: 'linear-gradient(135deg, rgba(212,169,66,0.12), rgba(212,169,66,0.03))', border: '1px solid rgba(212,169,66,0.25)', borderRadius: '2px', padding: '1rem', textAlign: 'center', width: '100%' }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--cream)', lineHeight: 1.5 }}>
                "Em 1 dia você absorve o conhecimento que outros levam meses para dominar."
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--gold)', marginTop: '0.5rem', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}>— MARCOS JACOBER</div>
            </div>
          </div>

          {/* Phase 02 */}
          <div className="obs card-dark" style={{ opacity: 0, padding: '2.5rem', borderRadius: '2px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, transparent, ${phases[1].color}, transparent)` }}/>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '0.8rem', letterSpacing: '0.3em', color: phases[1].color, marginBottom: '0.5rem' }}>{phases[1].phase}</div>
            <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2rem', letterSpacing: '0.1em', color: 'var(--cream)', marginBottom: '1rem' }}>{phases[1].name}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>{phases[1].desc}</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {phases[1].steps.map((step, j) => (
                <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--cream)' }}>
                  <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: `${phases[1].color}20`, border: `1px solid ${phases[1].color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: phases[1].color, flexShrink: 0 }}>✓</span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginTop: '4rem' }}>
          <a href="#inscricao" className="btn-primary">🤠 QUERO ESTAR AO VIVO COM O CAÇADOR!!</a>
        </div>
      </div>
    </section>
  );
}
