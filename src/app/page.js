'use client';
import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';

const WHATSAPP_BASE = 'https://wa.me/5511999987921';

function CornerMark() {
  return (
    <svg className="corner-mark" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path d="M0 5V0H5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M13 8V13H8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

const services = [
  {
    title: 'Franchising e Expansão de Redes',
    description: 'Estruturação completa de redes, contratos de franquia, regulamentos de operação e estratégias de expansão.',
  },
  {
    title: 'Governança e Proteção de Marca',
    description: 'Políticas de compliance, proteção de propriedade intelectual e gestão de riscos corporativos.',
  },
  {
    title: 'Contratos Empresariais e Estruturais',
    description: 'Contratos comerciais, acordos de distribuição, termos de uso e políticas corporativas.',
  },
  {
    title: 'Societário e Parcerias Estratégicas',
    description: 'Estruturação societária, joint ventures, fusões e aquisições estratégicas.',
  },
  {
    title: 'Negociações Corporativas',
    description: 'Mediação comercial, resolução de conflitos e negociações de alto valor com fornecedores e parceiros.',
  },
];

const differentials = [
  {
    title: 'Experiência prática em redes líderes',
    description: 'Vivência real dentro de grandes grupos do mercado de franquias, não apenas consultiva.',
  },
  {
    title: 'Jurídico como parceiro estratégico',
    description: 'Atuação pouco burocrática, focada em viabilizar o crescimento do negócio.',
  },
  {
    title: 'Foco em mitigação de risco',
    description: 'Transparência e proteção contratual em cada etapa da operação.',
  },
  {
    title: 'Soluções objetivas e aplicáveis',
    description: 'Direcionadas para o dia a dia de quem opera a rede, não para a prateleira.',
  },
];

const caseStudies = [
  {
    name: 'Espaçolaser',
    tag: 'Crescimento exponencial',
    from: '290',
    to: '1.000',
    unit: 'unidades',
    description: 'Suporte jurídico completo da franqueadora — formatação, organização contratual e apoio estratégico durante um período de crescimento excepcional da rede.',
  },
  {
    name: 'Grupo Velocity',
    tag: 'Hoje, Grupo Smart Fit',
    stat: '100+',
    unit: 'franquias consolidadas',
    description: 'Liderança jurídica da rede, com estruturação contratual e suporte estratégico em projetos de alta complexidade.',
  },
  {
    name: 'Crosby',
    tag: 'Expansão Norte e Nordeste',
    stat: '120+',
    unit: 'lojas em operação',
    description: 'Estruturação jurídica de uma das marcas de moda masculina que mais cresce no país.',
  },
];

const navItems = [
  { label: 'Início', href: '#início' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#serviços' },
  { label: 'Contato', href: '#contato' },
];

export default function Home() {
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openService, setOpenService] = useState(0);

  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    if (!cookiesAccepted) setShowCookieBanner(true);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setShowCookieBanner(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      return;
    }
    setIsSubmitting(true);
    setSubmitStatus('');
    try {
      const result = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          company: formData.company,
          message: formData.message,
          to_name: 'Luciana Cruz Corain',
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );
      if (result.text === 'OK') {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('EmailJS error:', error);
      setSubmitStatus('error');
    }
    setIsSubmitting(false);
  };

  return (
    <div>
      {showCookieBanner && (
        <div className="cookie-banner">
          <div className="container cookie-banner__row">
            <p>
              Este site utiliza cookies para melhorar sua experiência de navegação e para análises estatísticas.
              Ao continuar navegando, você concorda com nossa política de privacidade.
            </p>
            <button className="btn btn--brass" onClick={acceptCookies}>Aceitar cookies</button>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="container site-header__row">
          <a href="#início" className="brand">
            <img src="/cc-logo.png" alt="Cruz Corain" className="brand__logo" />
          </a>

          <nav className="nav-desktop">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>

          <a
            href={`${WHATSAPP_BASE}?text=Olá! Gostaria de falar com um especialista.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline nav-cta"
          >
            Falar no WhatsApp
          </a>

          <button
            className="nav-toggle"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="container">
            <nav className="nav-mobile">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>{item.label}</a>
              ))}
              <a href={`${WHATSAPP_BASE}?text=Olá! Gostaria de falar com um especialista.`} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
                WhatsApp
              </a>
            </nav>
          </div>
        )}
      </header>

      <section id="início" className="hero">
        <div className="hero__bg">
          <img src="/inicio-landing.jpg" alt="" aria-hidden="true" />
        </div>
        <div className="container hero__inner">
          <p className="hero__eyebrow"><CornerMark /> OAB/SP 401.345 · Franchising &amp; Direito Corporativo</p>
          <h1 className="hero__title">
            O jurídico que fala a <em>língua</em> dos negócios.
          </h1>
          <p className="hero__sub">
            Cada contrato é uma estratégia. Cada solução jurídica, uma oportunidade de crescimento.
          </p>
          <p className="hero__body">
            O franchising é um dos modelos de negócio mais sólidos do mercado — mas por trás de cada
            rede de sucesso existe método, estrutura e uma assessoria que entende de expansão tanto
            quanto de lei.
          </p>
          <div className="hero__actions">
            <a
              href={`${WHATSAPP_BASE}?text=Olá! Gostaria de falar com um especialista.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--brass"
            >
              Falar no WhatsApp
            </a>
            <a href="#serviços" className="btn btn--outline">Ver áreas de atuação</a>
          </div>
        </div>
      </section>

      <section id="sobre" className="section section--paper">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow"><CornerMark /> Quem somos</p>
            <h2 className="section-title">
              Atuação estratégica para redes de <em>franquias</em> e empresas em crescimento
            </h2>
          </Reveal>

          <div className="about-grid">
            <Reveal>
              <div className="about-portrait frame">
                <span className="frame__corner frame__corner--tl" />
                <span className="frame__corner frame__corner--tr" />
                <span className="frame__corner frame__corner--bl" />
                <span className="frame__corner frame__corner--br" />
                <img src="/lu-foto.jpeg" alt="Luciana Cruz Corain, advogada especialista em franchising" />
              </div>
              <p className="about-portrait__caption">Luciana Cruz Corain — OAB/SP 401.345</p>
            </Reveal>

            <Reveal className="bio">
              <blockquote className="quote">
                &ldquo;Acredito que o direito corporativo e o franchising devem ser parceiros ativos do
                crescimento — cada contrato é uma estratégia, cada solução jurídica, uma oportunidade.&rdquo;
                <span className="quote-tag">— Luciana Cruz Corain</span>
              </blockquote>

              <p>
                Com mais de dez anos de experiência em franchising e direito corporativo, ajudo empresas
                a crescer de forma segura, estratégica e sustentável — transformando desafios legais em
                soluções que protegem e impulsionam o negócio.
              </p>
              <p>
                Minha trajetória passa por redes como Espaçolaser, Grupo Velocity (hoje Grupo Smart Fit)
                e Crosby, somando projetos que hoje representam centenas de unidades em operação pelo país.
              </p>

              <div className="bio-panel">
                <h3>Equipe especializada</h3>
                <p>
                  Trabalho ao lado de uma equipe especializada em <strong>franchising</strong>,{' '}
                  <strong>contratos</strong> e <strong>direito empresarial</strong>, entregando soluções
                  jurídicas integradas à estratégia de cada cliente. O diferencial está em unir jurídico e
                  gestão: parceiros na construção de um crescimento sólido e de longo prazo.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal className="case-log" style={{ marginTop: '5rem' }}>
            {caseStudies.map((c) => (
              <div className="case-row" key={c.name}>
                <div>
                  <div className="case-row__name">{c.name}</div>
                  <span className="case-row__tag">{c.tag}</span>
                </div>
                <div className="case-row__stat">
                  {c.from ? (
                    <>{c.from}<span>&rarr;</span>{c.to}</>
                  ) : (
                    c.stat
                  )}
                  <span> {c.unit}</span>
                </div>
                <p className="case-row__desc">{c.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="serviços" className="section section--ink">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow"><CornerMark /> Serviços especializados</p>
            <h2 className="section-title">
              Cinco frentes de atuação para <em>redes de franquias</em> e empresas em crescimento
            </h2>
          </Reveal>

          <Reveal className="services">
            {services.map((service, index) => {
              const open = openService === index;
              return (
                <div className="service-row" data-open={open} key={service.title}>
                  <button
                    className="service-row__trigger"
                    onClick={() => setOpenService(open ? null : index)}
                    aria-expanded={open}
                  >
                    <span className="service-row__index">Art. {String(index + 1).padStart(2, '0')}º</span>
                    <span className="service-row__head">
                      <span className="service-row__title">{service.title}</span>
                    </span>
                    <svg className="service-row__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  <div className="service-row__panel">
                    <div className="service-row__panel-inner">
                      <p className="service-row__desc">{service.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="section section--paper-soft">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow"><CornerMark /> Diferenciais</p>
            <h2 className="section-title">Por que escolher esta <em>assessoria</em></h2>
          </Reveal>

          <Reveal className="differentials">
            {differentials.map((d, i) => (
              <div className="differential" key={d.title}>
                <span className="differential__index">{String(i + 1).padStart(2, '0')}</span>
                <h3>{d.title}</h3>
                <p>{d.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--ink cta-band">
        <div className="container">
          <Reveal>
            <h2 className="cta-band__title">Vamos estruturar o crescimento da sua rede?</h2>
            <p className="cta-band__sub">
              Transforme desafios jurídicos em oportunidades de expansão segura e sustentável.
            </p>
            <div className="cta-band__actions">
              <a
                href={`${WHATSAPP_BASE}?text=Olá! Gostaria de agendar uma conversa estratégica sobre meu negócio.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--brass"
              >
                Falar no WhatsApp
              </a>
              <a href="#contato" className="btn btn--outline">Enviar mensagem</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contato" className="section section--paper">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow"><CornerMark /> Entre em contato</p>
            <h2 className="section-title">Vamos <em>conversar</em>?</h2>
            <p className="lede">
              Se você busca uma assessoria jurídica estratégica para estruturar, proteger ou expandir seu
              negócio em rede, será um prazer ajudar.
            </p>
          </Reveal>

          <Reveal className="contact-layout">
            <div className="contact-info">
              <div>
                <strong>OAB/SP</strong>
                401.345
              </div>
              <div>
                <strong>Atuação</strong>
                Franchising &amp; Direito Corporativo
              </div>
              <div>
                <strong>Resposta</strong>
                Em até 1 dia útil
              </div>
            </div>

            <div>
              {submitStatus === 'success' && (
                <div className="form-status form-status--ok">
                  Mensagem enviada com sucesso. Entrarei em contato em breve.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="form-status form-status--error">
                  Não foi possível enviar. Verifique os campos obrigatórios e tente novamente.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="name">Nome *</label>
                    <input id="name" type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Seu nome completo" />
                  </div>
                  <div className="field">
                    <label htmlFor="email">E-mail *</label>
                    <input id="email" type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="seu@email.com" />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="company">Empresa</label>
                  <input id="company" type="text" name="company" value={formData.company} onChange={handleInputChange} placeholder="Nome da sua empresa (opcional)" />
                </div>
                <div className="field">
                  <label htmlFor="message">Mensagem *</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows="5" placeholder="Conte-me sobre seu projeto ou necessidade jurídica..." />
                </div>
                <button type="submit" disabled={isSubmitting} className="btn btn--brass btn--full">
                  {isSubmitting ? 'Enviando...' : 'Enviar mensagem'}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img src="/cc-logo.png" alt="Cruz Corain" className="footer-brand__logo" />
              <p>
                Especializada em franchising e contratos corporativos, transformando desafios jurídicos
                em oportunidades de crescimento.
              </p>
            </div>
            <div className="footer-col">
              <h4>Informações</h4>
              <ul>
                <li>OAB/SP 401.345</li>
                <li>10+ anos de experiência</li>
                <li>Franchising &amp; Corporativo</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Áreas de atuação</h4>
              <ul>
                <li>Franchising e Expansão</li>
                <li>Contratos Corporativos</li>
                <li>Governança Empresarial</li>
                <li>Negociações Estratégicas</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Cruz Corain. Todos os direitos reservados.</span>
            <span>Assessoria Jurídica Estratégica</span>
          </div>
        </div>
      </footer>

      <a
        href={`${WHATSAPP_BASE}?text=Olá! Gostaria de agendar uma conversa estratégica sobre meu negócio.`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Falar no WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
        </svg>
      </a>
    </div>
  );
}
