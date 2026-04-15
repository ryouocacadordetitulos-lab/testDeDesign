import { useEffect, useRef } from 'react';

export default function DealDeskSection() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.obs').forEach((el, i) => {
              setTimeout(() => el.classList.add('animate-scaleIn'), i * 150);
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
        background: 'linear-gradient(135deg, #1A0A00 0%, #0D0500 50%, #1A0A00 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dollar sign watermark */}
      <div style={{
        position: 'absolute', top: '50%', right: '-60px',
        transform: 'translateY(-50%)',
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: '500px', color: 'rgba(212,169,66,0.03)',
        lineHeight: 1, userSelect: 'none',
      }}>$</div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, rgba(212,169,66,0.2), rgba(212,169,66,0.05))',
            border: '1px solid rgba(212,169,66,0.4)',
            borderRadius: '2px',
            padding: '0.5rem 1.5rem',
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '0.85rem', letterSpacing: '0.3em',
            color: 'var(--gold)',
          }}>
            🔥 BÔNUS EXCLUSIVO
          </div>
        </div>

        {/* Main card */}
        <div
          className="obs"
          style={{
            opacity: 0,
            background: 'linear-gradient(135deg, rgba(212,169,66,0.08) 0%, rgba(212,169,66,0.02) 100%)',
            border: '1px solid rgba(212,169,66,0.3)',
            borderRadius: '2px',
            padding: '4rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Corner decorations */}
          {['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map((pos) => {
            const styles = {
              topLeft: { top: 0, left: 0, borderTop: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)', width: 30, height: 30 },
              topRight: { top: 0, right: 0, borderTop: '2px solid var(--gold)', borderRight: '2px solid var(--gold)', width: 30, height: 30 },
              bottomLeft: { bottom: 0, left: 0, borderBottom: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)', width: 30, height: 30 },
              bottomRight: { bottom: 0, right: 0, borderBottom: '2px solid var(--gold)', borderRight: '2px solid var(--gold)', width: 30, height: 30 },
            };
            return <div key={pos} style={{ position: 'absolute', ...styles[pos] }} />;
          })}

          <div style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            letterSpacing: '0.05em',
            lineHeight: 1.1,
            marginBottom: '1rem',
          }}>
            ACESSO AO <span style={{ color: 'var(--gold)' }}>DEAL DESK</span>
            <br />
            <span style={{ fontSize: '0.7em', color: 'var(--gold-light)' }}>+ US$ 150.000,00</span>
            <br />
            <span style={{ fontSize: '0.5em', color: 'var(--text-muted)' }}>PARA INVESTIR JUNTO COM VOCÊ</span>
          </div>

          <div style={{
            width: '80px', height: '2px',
            background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
            margin: '2rem auto',
          }}/>

          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1.6rem',
            fontStyle: 'italic',
            color: 'var(--cream)',
            marginBottom: '1.5rem',
          }}>
            "Você pesquisa, eu compro, nós lucramos."
          </h3>

          <p style={{
            color: 'var(--text-muted)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.7,
            fontSize: '1rem',
          }}>
            Disponibilizamos <strong style={{ color: 'var(--gold)' }}>150 mil dólares</strong> para investir junto com os alunos que não têm capacidade suficiente de investimento. Basta enviar os dados do imóvel para que a equipe verifique a viabilidade.
          </p>

          {/* Stats row */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '3rem',
            flexWrap: 'wrap',
            padding: '2rem 0',
            borderTop: '1px solid rgba(212,169,66,0.1)',
            borderBottom: '1px solid rgba(212,169,66,0.1)',
            marginBottom: '2rem',
          }}>
            {[
              { label: 'Fundo Disponível', value: '$150K' },
              { label: 'Você Pesquisa', value: '🔍' },
              { label: 'Nós Investimos', value: '💰' },
              { label: 'Nós Lucramos', value: '📈' },
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '2rem', color: 'var(--gold)', lineHeight: 1,
                }}>{stat.value}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginTop: '0.3rem' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
            Você aprende enquanto lucra — essa é a nossa proposta.
          </p>
        </div>
      </div>
    </section>
  );
}
