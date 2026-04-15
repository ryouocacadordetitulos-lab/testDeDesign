import { useEffect, useRef } from 'react';

export default function PricingSection() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.obs').forEach((el, i) => {
              setTimeout(() => el.classList.add('animate-scaleIn'), i * 120);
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
      id="inscricao"
      ref={ref}
      style={{
        padding: '8rem 2rem',
        background: 'radial-gradient(ellipse at 50% 0%, #3D1F00 0%, #1A0A00 50%, #0D0500 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Radial glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(212,169,66,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }}/>

      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-label">GARANTA SUA VAGA</span>
          <div className="divider-gold" />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            letterSpacing: '0.05em',
            marginTop: '1rem',
          }}>
            TUDO ISSO POR APENAS UM{' '}
            <span style={{ color: 'var(--gold)' }}>DEPÓSITO REEMBOLSÁVEL</span>
          </h2>
        </div>

        {/* Pricing card */}
        <div
          className="obs"
          style={{
            opacity: 0,
            background: 'linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
            border: '1px solid rgba(212,169,66,0.35)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          {/* Top band */}
          <div style={{
            background: 'linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-dark))',
            padding: '0.75rem',
            textAlign: 'center',
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '0.9rem', letterSpacing: '0.3em',
            color: 'var(--brown-deep)',
          }}>
            🔥 INSCRIÇÕES ABERTAS — VAGAS LIMITADAS 🔥
          </div>

          <div className="pricing-card-body" style={{ padding: '3rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }} data-class="pricing-inner">
            {/* Left: includes */}
            <div>
              <h3 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '1.4rem', letterSpacing: '0.1em',
                color: 'var(--cream)', marginBottom: '1.5rem',
              }}>
                O QUE ESTÁ INCLUÍDO:
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {[
                  '1 Dia Inteiro de Expedição Total ao vivo',
                  'Área de membros por 90 dias',
                  'Aula ao vivo via Zoom com Marcos',
                  'Suporte de mentores especialistas',
                  'Ebook Os 7 Passos do Método Deed Hunter',
                  'Mapa do Caçador de Títulos',
                  'Ebook 150 Formas de Fazer Dinheiro',
                  'Acesso ao Deal Desk (US$150.000)',
                  'Curso Gravado 7 Passos completo',
                  'Turma de reposição sem custo',
                  '30 dias de garantia incondicional',
                ].map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.9rem', color: 'var(--cream)' }}>
                    <span style={{
                      color: '#27AE60', flexShrink: 0,
                      width: '20px', height: '20px',
                      background: 'rgba(39,174,96,0.1)',
                      border: '1px solid rgba(39,174,96,0.3)',
                      borderRadius: '50%',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.65rem',
                    }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: price */}
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '1rem', letterSpacing: '0.3em',
                color: 'var(--text-muted)', marginBottom: '0.5rem',
              }}>
                PAGAMENTO ÚNICO
              </div>

              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '5rem', lineHeight: 1,
                color: 'var(--gold)',
                textShadow: '0 0 40px rgba(212,169,66,0.4)',
              }}>
                $397
              </div>

              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '0.75rem', letterSpacing: '0.2em',
                color: '#27AE60',
                marginBottom: '2rem',
              }}>
                ✓ DEPÓSITO 100% REEMBOLSÁVEL
              </div>

              <a
                href="https://lp.cacadordetitulos.com/lxp-vd/inscricoes-abertas"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary animate-pulse-glow"
                style={{ display: 'block', textAlign: 'center', fontSize: '1.2rem', marginBottom: '1rem' }}
              >
                🤠 QUERO FAZER PARTE!
              </a>

              <a
                href="https://lp.cacadordetitulos.com/lxp-vd/inscricoes-abertas"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'none', display: 'block', marginBottom: '2rem' }}
              >
                Clique aqui para se inscrever →
              </a>

              {/* Payment security */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
              }}>
                {['🔒 SSL', '💳 Cartão', '🏦 PIX', '✓ Seguro'].map((badge, i) => (
                  <span key={i} style={{
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    padding: '0.3rem 0.7rem',
                    borderRadius: '20px',
                  }}>
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Refund banner */}
          <div style={{
            background: 'rgba(39,174,96,0.08)',
            borderTop: '1px solid rgba(39,174,96,0.2)',
            padding: '1.5rem 3rem',
            display: 'flex', alignItems: 'center', gap: '1.5rem',
          }}>
            <div style={{ fontSize: '2.5rem' }}>🛡️</div>
            <div>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '1.1rem', letterSpacing: '0.1em',
                color: '#27AE60', marginBottom: '0.3rem',
              }}>
                SUA SATISFAÇÃO OU SEU DINHEIRO DE VOLTA
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                Se por algum motivo você não se identificar com o conteúdo, acione a garantia incondicional em até 30 dias. Além disso, ao comprar sua primeira propriedade e enviar um depoimento, você recebe seu depósito de $397 de volta.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
