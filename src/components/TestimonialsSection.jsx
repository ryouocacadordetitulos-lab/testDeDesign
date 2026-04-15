import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    name: 'Carlos M.',
    location: 'Florida, EUA',
    text: 'Nunca imaginei que poderia comprar uma propriedade nos EUA morando no Brasil. O Marcos me mostrou o caminho passo a passo. Comprei minha primeira propriedade por $200!',
    stars: 5,
    result: 'Primeira propriedade em 30 dias',
    initials: 'CM',
  },
  {
    name: 'Ana P.',
    location: 'Texas, EUA',
    text: 'A expedição mudou minha perspectiva completamente. Pensava que era impossível para um imigrante, mas não é. O método funciona de verdade.',
    stars: 5,
    result: 'Renda passiva de $800/mês',
    initials: 'AP',
  },
  {
    name: 'Roberto S.',
    location: 'Miami, EUA',
    text: 'Entrei sem saber nada sobre Tax Liens. Em 1 dia de imersão aprendi mais do que em anos lendo sobre o assunto. Valeu cada centavo do depósito.',
    stars: 5,
    result: '3 propriedades no portfólio',
    initials: 'RS',
  },
  {
    name: 'Juliana F.',
    location: 'Georgia, EUA',
    text: 'O Deal Desk foi o diferencial. Tinha medo de não ter capital suficiente, mas com o suporte da equipe do Marcos consegui minha primeira oferta aceita.',
    stars: 5,
    result: 'Comprou com suporte do Deal Desk',
    initials: 'JF',
  },
  {
    name: 'Diego L.',
    location: 'California, EUA',
    text: 'A garantia de reembolso me deu segurança para tentar. Mas nem precisei usar — a expedição superou todas as expectativas. Método sólido e comprovado.',
    stars: 5,
    result: 'Depósito reembolsado após 1ª compra',
    initials: 'DL',
  },
  {
    name: 'Marcia T.',
    location: 'New York, EUA',
    text: 'Trabalhava 12h por dia sem perspectiva. Hoje tenho 2 propriedades gerando renda enquanto durmo. O Marcos realmente entrega o que promete.',
    stars: 5,
    result: '2 propriedades em 6 meses',
    initials: 'MT',
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive(a => (a + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.obs').forEach((el, i) => {
              setTimeout(() => el.classList.add('animate-fadeInUp'), i * 100);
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
        background: '#0D0500',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Quote watermark */}
      <div style={{
        position: 'absolute', top: '10%', left: '-20px',
        fontFamily: "'Playfair Display', serif",
        fontSize: '20rem', color: 'rgba(212,169,66,0.03)',
        lineHeight: 1, userSelect: 'none',
      }}>"</div>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-label">RESULTADOS REAIS</span>
          <div className="divider-gold" />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            letterSpacing: '0.05em',
            marginTop: '1rem',
          }}>
            QUEM JÁ PARTICIPOU DA{' '}
            <span style={{ color: 'var(--gold)' }}>EXPEDIÇÃO</span>
          </h2>
        </div>

        {/* Featured testimonial */}
        <div className="obs" style={{
          opacity: 0,
          marginBottom: '3rem',
        }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(212,169,66,0.1), rgba(212,169,66,0.02))',
            border: '1px solid rgba(212,169,66,0.25)',
            borderRadius: '2px',
            padding: '3rem',
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            transition: 'all 0.5s ease',
            minHeight: '220px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              {'★'.repeat(testimonials[active].stars)}
            </div>
            <p style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.2rem',
              fontStyle: 'italic',
              color: 'var(--cream)',
              lineHeight: 1.7,
              marginBottom: '1.5rem',
              maxWidth: '600px',
            }}>
              "{testimonials[active].text}"
            </p>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '1rem',
              flexWrap: 'wrap', justifyContent: 'center',
            }}>
              <div style={{
                width: '44px', height: '44px',
                background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '0.9rem', color: 'var(--brown-deep)',
              }}>
                {testimonials[active].initials}
              </div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--cream)', fontSize: '0.95rem' }}>
                  {testimonials[active].name}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {testimonials[active].location}
                </div>
              </div>
              <div style={{
                background: 'rgba(39,174,96,0.1)',
                border: '1px solid rgba(39,174,96,0.3)',
                borderRadius: '20px',
                padding: '0.3rem 1rem',
                fontSize: '0.75rem',
                color: '#27AE60',
                letterSpacing: '0.05em',
              }}>
                ✓ {testimonials[active].result}
              </div>
            </div>
          </div>

          {/* Dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  width: i === active ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  background: i === active ? 'var(--gold)' : 'rgba(212,169,66,0.3)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* Grid of mini cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="obs card-dark"
              onClick={() => setActive(i)}
              style={{
                opacity: 0,
                padding: '1.5rem',
                borderRadius: '2px',
                cursor: 'pointer',
                borderColor: i === active ? 'rgba(212,169,66,0.5)' : undefined,
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{
                  width: '36px', height: '36px',
                  background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '0.75rem', color: 'var(--brown-deep)',
                }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--cream)' }}>{t.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{t.location}</div>
                </div>
                <div style={{ marginLeft: 'auto', color: 'var(--gold)', fontSize: '0.7rem' }}>
                  {'★'.repeat(t.stars)}
                </div>
              </div>
              <p style={{
                fontSize: '0.85rem', color: 'var(--text-muted)',
                lineHeight: 1.6,
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}>
                "{t.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
