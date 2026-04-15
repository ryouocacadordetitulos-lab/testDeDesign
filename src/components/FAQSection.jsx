import { useEffect, useRef, useState } from 'react';

const faqs = [
  {
    q: 'Quanto tempo tenho de acesso à Expedição do Caçador?',
    a: 'Você terá acesso completo por 90 dias, podendo assistir todo o material gravado e participar do evento ao vivo via Zoom. Após isso, pode participar da turma seguinte sem custo para rever todo o aprendizado.',
  },
  {
    q: 'Preciso morar nos Estados Unidos para participar?',
    a: 'Não. A comunidade é ideal para imigrantes latinos, investidores iniciantes e profissionais em transição que desejam crescer no mercado imobiliário americano — seja onde você estiver.',
  },
  {
    q: 'Já sou aluno de uma turma anterior. Posso participar?',
    a: 'Sim! Se você já é aluno da nossa expedição e gostaria de rever o conteúdo, pode participar da próxima turma. Envie uma mensagem para nossa equipe.',
  },
  {
    q: 'Não vou conseguir assistir ao vivo. Posso participar?',
    a: 'Sim. A Fase 1 é 100% gravada. A Fase 2 ao vivo também fica gravada para você assistir no dia seguinte — e pode repetir na próxima turma sem custo.',
  },
  {
    q: 'Como receberei meu acesso após o pagamento?',
    a: 'Você receberá no e-mail o acesso ao portal de membros com todo o conteúdo disponível e bônus. Também terá acesso a um grupo de WhatsApp para os links das transmissões ao vivo.',
  },
  {
    q: 'Como funciona o reembolso do depósito de $397?',
    a: 'Ao final da jornada, quando você fizer sua oferta de compra e ela for aceita pelo condado, envie um vídeo de depoimento e você terá seu depósito de volta integralmente.',
  },
];

export default function FAQSection() {
  const ref = useRef(null);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.obs').forEach((el, i) => {
              setTimeout(() => el.classList.add('animate-fadeInUp'), i * 80);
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
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-label">FAQ</span>
          <div className="divider-gold" />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            letterSpacing: '0.05em',
            marginTop: '1rem',
          }}>
            PERGUNTAS FREQUENTES
          </h2>
        </div>

        {/* Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="obs"
              style={{
                opacity: 0,
                border: `1px solid ${open === i ? 'rgba(212,169,66,0.4)' : 'rgba(212,169,66,0.12)'}`,
                borderRadius: '2px',
                overflow: 'hidden',
                transition: 'border-color 0.3s ease',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%',
                  background: open === i ? 'rgba(212,169,66,0.06)' : 'rgba(255,255,255,0.02)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '1.5rem 2rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  textAlign: 'left',
                  transition: 'background 0.3s ease',
                }}
              >
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: open === i ? 'var(--gold)' : 'var(--cream)',
                  transition: 'color 0.3s ease',
                }}>
                  {faq.q}
                </span>
                <span style={{
                  color: 'var(--gold)',
                  fontSize: '1.3rem',
                  flexShrink: 0,
                  transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease',
                  fontFamily: "'Bebas Neue', sans-serif",
                }}>
                  +
                </span>
              </button>

              <div style={{
                maxHeight: open === i ? '300px' : '0',
                overflow: 'hidden',
                transition: 'max-height 0.4s ease',
              }}>
                <div style={{
                  padding: '0 2rem 1.5rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.7,
                  fontSize: '0.95rem',
                }}>
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="obs" style={{ opacity: 0, textAlign: 'center', marginTop: '4rem' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>
            Ainda tem dúvidas? Entre em contato com nossa equipe.
          </p>
          <a href="#inscricao" className="btn-primary">
            🤠 GARANTIR MINHA VAGA AGORA
          </a>
        </div>
      </div>
    </section>
  );
}
