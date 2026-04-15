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
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="dealdesk-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

          {/* Left: Marcos pointing image */}
          <div className="obs" style={{ opacity: 0, position: 'relative' }}>
            <div style={{ position: 'relative', maxWidth: '420px', margin: '0 auto' }}>
              {/* Glow behind image */}
              <div style={{ position: 'absolute', inset: '-20px', background: 'radial-gradient(ellipse at center, rgba(212,169,66,0.2) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }}/>
              <img
                src="/marcos-pointing.png"
                alt="Marcos Jacober apontando"
                style={{ width: '100%', display: 'block', position: 'relative', zIndex: 1, filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.7))' }}
              />
              {/* Dollar badge */}
              <div style={{ position: 'absolute', top: '10%', right: '-10px', background: 'linear-gradient(135deg, rgba(212,169,66,0.15), rgba(212,169,66,0.05))', border: '1px solid rgba(212,169,66,0.4)', borderRadius: '4px', padding: '1rem 1.2rem', backdropFilter: 'blur(10px)', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2rem', color: 'var(--gold)', lineHeight: 1 }}>$150K</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>fundo disponível</div>
              </div>
            </div>
          </div>

          {/* Right: content */}
          <div>
            <div className="obs" style={{ opacity: 0, marginBottom: '1rem' }}>
              <div style={{ display: 'inline-block', background: 'linear-gradient(135deg, rgba(212,169,66,0.2), rgba(212,169,66,0.05))', border: '1px solid rgba(212,169,66,0.4)', borderRadius: '2px', padding: '0.5rem 1.5rem', fontFamily: "'Bebas Neue', sans-serif", fontSize: '0.85rem', letterSpacing: '0.3em', color: 'var(--gold)' }}>
                🔥 BÔNUS EXCLUSIVO
              </div>
            </div>

            <div className="obs" style={{ opacity: 0 }}>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '0.03em', lineHeight: 1.1, marginBottom: '1rem' }}>
                ACESSO AO <span style={{ color: 'var(--gold)' }}>DEAL DESK</span><br/>
                <span style={{ fontSize: '0.65em', color: 'var(--gold-light)' }}>+ US$ 150.000,00</span><br/>
                <span style={{ fontSize: '0.45em', color: 'var(--text-muted)' }}>PARA INVESTIR JUNTO COM VOCÊ</span>
              </h2>
            </div>

            <div className="obs" style={{ opacity: 0 }}>
              <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, var(--gold), transparent)', marginBottom: '1.5rem' }}/>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontStyle: 'italic', color: 'var(--cream)', marginBottom: '1.2rem' }}>
                "Você pesquisa, eu compro, nós lucramos."
              </h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '2rem' }}>
                Disponibilizamos <strong style={{ color: 'var(--gold)' }}>150 mil dólares</strong> para investir junto com os alunos que não têm capacidade suficiente de investimento. Basta enviar os dados do imóvel para que a equipe verifique a viabilidade.
              </p>
            </div>

            <div className="obs" style={{ opacity: 0 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                {[
                  { icon: '🔍', label: 'Você Pesquisa', desc: 'Encontra o imóvel' },
                  { icon: '💰', label: 'Nós Investimos', desc: 'Capital disponível' },
                  { icon: '📋', label: 'Equipe Valida', desc: 'Análise completa' },
                  { icon: '📈', label: 'Todos Lucram', desc: 'Resultado garantido' },
                ].map((item, i) => (
                  <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(212,169,66,0.1)', borderRadius: '2px', padding: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
                    <div>
                      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '0.85rem', letterSpacing: '0.1em', color: 'var(--gold)' }}>{item.label}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                Você aprende enquanto lucra — essa é a nossa proposta.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
