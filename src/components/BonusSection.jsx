import { useEffect, useRef } from 'react';

const bonuses = [
  {
    emoji: '🤠',
    title: 'COMBO CAÇADOR',
    items: [
      'Ebook "Os 7 Passos do Método Deed Hunter"',
      'Mapa do Caçador de Títulos',
      'Como o Tax Lien funciona',
      'Ebook "150 Formas de Fazer Dinheiro"',
    ],
    value: '$197',
    highlight: false,
  },
  {
    emoji: '🎥',
    title: 'CURSO GRAVADO 7 PASSOS',
    items: [
      'Acesso completo ao curso gravado',
      'Método dos 7 Passos em detalhes',
      'Assista quantas vezes quiser',
      'Conteúdo atualizado',
    ],
    value: '$297',
    highlight: true,
  },
  {
    emoji: '🏠',
    title: 'DEAL DESK ACCESS',
    items: [
      'US$150.000 para investir junto',
      'Análise de viabilidade pela equipe',
      'Mentoria direta com Marcos',
      'Suporte pós-compra',
    ],
    value: '$497',
    highlight: false,
  },
];

export default function BonusSection() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.obs').forEach((el, i) => {
              setTimeout(() => el.classList.add('animate-fadeInUp'), i * 120);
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
      ref={ref}
      style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(180deg, #0D0500 0%, #1A0A00 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-label">O QUE VOCÊ RECEBE</span>
          <div className="divider-gold" />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            letterSpacing: '0.05em',
            marginTop: '1rem',
          }}>
            🔥 BÔNUS QUE{' '}
            <span style={{ color: 'var(--gold)' }}>MULTIPLICAM</span>
            {' '}SEU INVESTIMENTO
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '1rem auto 0', lineHeight: 1.7 }}>
            Benefícios exclusivos reservados para quem decide dar o próximo passo rumo à liberdade e à expansão financeira.
          </p>
        </div>

        {/* Bonus cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '4rem',
        }}>
          {bonuses.map((bonus, i) => (
            <div
              key={i}
              className="obs card-dark"
              style={{
                opacity: 0,
                padding: '2.5rem',
                borderRadius: '2px',
                position: 'relative',
                overflow: 'hidden',
                ...(bonus.highlight ? {
                  background: 'linear-gradient(135deg, rgba(212,169,66,0.12), rgba(212,169,66,0.03))',
                  borderColor: 'rgba(212,169,66,0.4)',
                } : {}),
              }}
            >
              {bonus.highlight && (
                <div style={{
                  position: 'absolute', top: '1rem', right: '-0.5rem',
                  background: 'var(--gold)',
                  color: 'var(--brown-deep)',
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '0.7rem', letterSpacing: '0.2em',
                  padding: '0.3rem 1rem',
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 8px 50%)',
                }}>
                  DESTAQUE
                </div>
              )}

              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{bonus.emoji}</div>

              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '1.3rem', letterSpacing: '0.1em',
                color: 'var(--cream)', marginBottom: '0.5rem',
              }}>
                {bonus.title}
              </div>

              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '0.8rem', letterSpacing: '0.2em',
                color: 'var(--text-muted)',
                textDecoration: 'line-through',
                marginBottom: '1.5rem',
              }}>
                VALOR {bonus.value}
              </div>

              <div style={{ width: '40px', height: '2px', background: 'var(--gold)', marginBottom: '1.5rem' }}/>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {bonus.items.map((item, j) => (
                  <li key={j} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--gold)', flexShrink: 0 }}>✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Total value bar */}
        <div className="obs" style={{
          opacity: 0,
          background: 'linear-gradient(135deg, rgba(212,169,66,0.1), rgba(212,169,66,0.03))',
          border: '1px solid rgba(212,169,66,0.25)',
          borderRadius: '2px',
          padding: '2rem 3rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.2em', marginBottom: '0.3rem' }}>
              VALOR TOTAL DOS BÔNUS
            </div>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '2.5rem', color: 'var(--text-muted)',
              textDecoration: 'line-through',
            }}>
              $991
            </div>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
          }}>
            <svg width="40" height="20" viewBox="0 0 40 20">
              <path d="M0 10 L30 10 M25 4 L32 10 L25 16" stroke="#D4A942" strokeWidth="2" fill="none"/>
            </svg>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.2em', marginBottom: '0.3rem' }}>
                VOCÊ PAGA APENAS
              </div>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '3rem', color: 'var(--gold)', lineHeight: 1,
              }}>
                US$397
              </div>
              <div style={{ fontSize: '0.75rem', color: '#27AE60' }}>
                ✓ DEPÓSITO 100% REEMBOLSÁVEL
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
