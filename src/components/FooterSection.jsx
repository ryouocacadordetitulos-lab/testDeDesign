import Logo from './Logo';

export default function FooterSection() {
  return (
    <footer style={{
      background: '#080300',
      borderTop: '1px solid rgba(212,169,66,0.1)',
      padding: '4rem 2rem 2rem',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem',
        }}>
          {/* Brand */}
          <div>
            <Logo size="md" />
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '0.85rem',
              lineHeight: 1.6,
              marginTop: '1rem',
              maxWidth: '280px',
            }}>
              O melhor programa prático para iniciantes no mercado imobiliário americano de leilões.
            </p>
          </div>

          {/* Links */}
          <div>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '0.9rem', letterSpacing: '0.2em',
              color: 'var(--gold)', marginBottom: '1rem',
            }}>
              LINKS RÁPIDOS
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {['Como Funciona', 'Bônus', 'Depoimentos', 'FAQ', 'Garantia'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/ /g, '-')}`} style={{
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    transition: 'color 0.2s',
                  }}
                  onMouseOver={e => e.target.style.color = 'var(--gold)'}
                  onMouseOut={e => e.target.style.color = 'var(--text-muted)'}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '0.9rem', letterSpacing: '0.2em',
              color: 'var(--gold)', marginBottom: '1rem',
            }}>
              EXPEDIÇÃO
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { icon: '📍', text: 'Mercado imobiliário dos EUA' },
                { icon: '🌎', text: 'Para brasileiros e latinos' },
                { icon: '💰', text: 'Depósito reembolsável: $397' },
                { icon: '⭐', text: 'Garantia de 30 dias' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '0.9rem', letterSpacing: '0.2em',
              color: 'var(--gold)', marginBottom: '1rem',
            }}>
              COMECE AGORA
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Vagas limitadas. Não perca a oportunidade de transformar sua vida financeira.
            </p>
            <a href="#inscricao" className="btn-primary" style={{ fontSize: '0.9rem', padding: '0.7rem 1.5rem' }}>
              GARANTIR VAGA 🤠
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(212,169,66,0.08)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            © 2026 Caçador de Títulos · Marcos Jacober · Todos os direitos reservados
          </span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Termos de Uso', 'Privacidade', 'Reembolso'].map(link => (
              <a key={link} href="#" style={{
                fontSize: '0.75rem', color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseOver={e => e.target.style.color = 'var(--gold)'}
              onMouseOut={e => e.target.style.color = 'var(--text-muted)'}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
