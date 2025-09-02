'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Home() {
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    if (!cookiesAccepted) {
      setShowCookieBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setShowCookieBanner(false);
  };

  return (
    <div className="min-h-screen bg-cream-dark">
      {/* Cookie Banner */}
      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-terracotta text-white p-4 shadow-lg z-50">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">
              Este site utiliza cookies para melhorar sua experiência de navegação e análises estatísticas. 
              Ao continuar navegando, você concorda com nossa política de privacidade.
            </p>
            <button 
              onClick={acceptCookies}
              className="bg-white text-terracotta px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-all whitespace-nowrap"
            >
              Aceitar Cookies
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm fixed w-full top-0 z-40 border-b border-cream-dark/20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Image
              src="/cc-logo.svg"
              alt="Cruz Corain Logo"
              width={100}
              height={100}
              className="w-24 h-24"
            />
            <div>
              <p className="text-lg font-semibold text-gray-700">Advocacia Estratégica</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-terracotta transition-colors">Início</a>
            <a href="#sobre" className="text-gray-700 hover:text-terracotta transition-colors">Sobre</a>
            <a href="#servicos" className="text-gray-700 hover:text-terracotta transition-colors">Serviços</a>
            <a href="#contato" className="text-gray-700 hover:text-terracotta transition-colors">Contato</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-36 pb-20 px-4 bg-gradient-modern">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-3">
                <h2 className="text-3xl lg:text-4xl font-bold text-terracotta leading-tight">
                  Organização, segurança e estratégia para redes de franquias e empresas
                </h2>
                <h3 className="text-lg lg:text-xl font-semibold text-gray-700 mt-2">
                  Do franchising para todo o ecossistema empresarial: método que gera valor
                </h3>
                <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
                  O franchising é reconhecido como um dos modelos de negócio mais sólidos do mercado e ele não cresce por acaso, existe método, estratégia e muita organização por trás de cada rede de sucesso. Os métodos e estratégias que esses aprendizados trazem servem para franquias e também para empresas seja indústria, comércio ou serviço, pode aplicar esses princípios para crescer de forma estruturada, segura e escalável.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#contato" 
                  className="bg-terracotta text-white px-8 py-4 rounded-full font-semibold hover:bg-terracotta/90 transition-all text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Agende uma conversa estratégica
                </a>
                <a 
                  href="#sobre" 
                  className="border-2 border-terracotta text-terracotta px-8 py-4 rounded-full font-semibold hover:bg-terracotta hover:text-white transition-colors text-center"
                >
                  Conheça minha trajetória
                </a>
              </div>
            </div>
            <div className="relative flex flex-col items-center">
              <div className="relative">
                <Image
                  src="/cc-logo-notext.svg"
                  alt="Cruz Corain Logo"
                  width={320}
                  height={320}
                  className="w-80 h-80 lg:w-96 lg:h-96"
                />
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-full text-center">
                  <p className="text-lg lg:text-xl font-semibold text-gray-700 whitespace-nowrap">Franchising & Direito Corporativo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="pt-32 pb-20 px-4 bg-cream-light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-terracotta mb-6">
              O jurídico que fala a língua dos negócios
            </h2>
            <div className="w-24 h-1 bg-terracotta mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Sou advogada (OAB/SP 401.345) com mais de 8 anos de experiência em franchising e direito corporativo, 
                especialista em <strong>transformar desafios legais em soluções estratégicas</strong> que impulsionam 
                a expansão e a segurança dos negócios.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Atuei na <strong>Espaçolaser</strong>, participando do crescimento da rede de 290 para quase 1.000 unidades, 
                e no <strong>Grupo Velocity/Smart Fit</strong>, liderando o jurídico na consolidação de mais de 100 franquias.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Minha atuação é focada em contratos complexos, negociações estratégicas e governança corporativa, 
                sempre com o objetivo de alinhar o jurídico ao crescimento sustentável das empresas.
              </p>
              <div className="bg-cream-light p-6 rounded-2xl border-l-4 border-terracotta shadow-md">
                <p className="text-lg text-terracotta font-semibold italic">
                  "Acredito em um jurídico parceiro do negócio: que viabiliza expansão, mitiga riscos e constrói valor."
                </p>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="bg-cream-light p-8 rounded-3xl shadow-lg border-l-4 border-terracotta">
                <h3 className="text-2xl font-bold text-terracotta mb-4">Espaçolaser</h3>
                <p className="text-gray-700 mb-4 font-semibold">Crescimento exponencial</p>
                <div className="flex items-center justify-center space-x-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-terracotta">290</div>
                    <div className="text-sm text-gray-700 font-medium">unidades iniciais</div>
                  </div>
                  <div className="text-terracotta text-3xl font-bold">→</div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-terracotta">1.000</div>
                    <div className="text-sm text-gray-700 font-medium">unidades alcançadas</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-cream-light p-8 rounded-3xl shadow-lg border-l-4 border-terracotta">
                <h3 className="text-2xl font-bold text-terracotta mb-4">Grupo Velocity</h3>
                <p className="text-gray-700 mb-4 font-semibold">Liderança jurídica</p>
                <div className="text-center">
                  <div className="text-4xl font-bold text-terracotta">100+</div>
                  <div className="text-sm text-gray-700 font-medium">franquias consolidadas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="pt-32 pb-20 px-4 bg-cream">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-terracotta mb-6">
              Atuação estratégica para redes de franquias e empresas em crescimento
            </h2>
            <div className="w-24 h-1 bg-terracotta mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-cream-light p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-terracotta to-terracotta/80 rounded-2xl mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🏢</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Franchising e Expansão de Redes</h3>
              <p className="text-gray-700">
                Apoio jurídico na formatação, expansão e alinhamento de redes com foco em crescimento sustentável.
              </p>
            </div>
            
            <div className="bg-cream-light p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-terracotta to-terracotta/80 rounded-2xl mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🛡️</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Governança e Proteção de Marca</h3>
              <p className="text-gray-700">
                Estruturação de políticas internas e blindagem jurídica para proteção da marca e reputação.
              </p>
            </div>
            
            <div className="bg-cream-light p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-terracotta to-terracotta/80 rounded-2xl mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">📋</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Contratos Empresariais e Estruturais</h3>
              <p className="text-gray-700">
                Redação, revisão e negociação de contratos de alta complexidade com foco em resultados.
              </p>
            </div>
            
            <div className="bg-cream-light p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-terracotta to-terracotta/80 rounded-2xl mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Societário e Parcerias Estratégicas</h3>
              <p className="text-gray-700">
                Apoio em acordos societários e alianças de negócio para crescimento conjunto.
              </p>
            </div>
            
            <div className="bg-cream-light p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-terracotta to-terracotta/80 rounded-2xl mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">💼</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Negociações Corporativas</h3>
              <p className="text-gray-700">
                Suporte especializado em acordos com fornecedores, prestadores e parceiros estratégicos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section className="py-20 px-4 bg-cream-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-terracotta mb-16">
            Por que escolher minha assessoria
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-cream-light p-8 rounded-3xl shadow-lg border-2 border-cream-dark">
              <div className="w-16 h-16 bg-terracotta rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">⭐</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Experiência prática em redes líderes</h3>
              <p className="text-gray-800">Vivência real em grandes grupos do mercado de franquias.</p>
            </div>
            
            <div className="bg-cream-light p-8 rounded-3xl shadow-lg border-2 border-cream-dark">
              <div className="w-16 h-16 bg-terracotta rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Jurídico como parceiro estratégico</h3>
              <p className="text-gray-800">Não burocrático, mas focado em viabilizar o crescimento.</p>
            </div>
            
            <div className="bg-cream-light p-8 rounded-3xl shadow-lg border-2 border-cream-dark">
              <div className="w-16 h-16 bg-terracotta rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🛡️</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Foco em mitigação de riscos</h3>
              <p className="text-gray-800">Transparência e proteção em todas as operações.</p>
            </div>
            
            <div className="bg-cream-light p-8 rounded-3xl shadow-lg border-2 border-cream-dark">
              <div className="w-16 h-16 bg-terracotta rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">💡</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Soluções objetivas e aplicáveis</h3>
              <p className="text-gray-800">Direcionadas para o dia a dia do seu negócio.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-terracotta to-terracotta/90 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8">
            Vamos estruturar o crescimento da sua rede?
          </h2>
          <p className="text-xl mb-12 opacity-90">
            Transforme seus desafios jurídicos em oportunidades de expansão segura e sustentável
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="https://wa.me/5511999987921?text=Olá! Gostaria de agendar uma conversa estratégica sobre meu negócio." 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-terracotta px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Fale comigo no WhatsApp
            </a>
            <a 
              href="#contato" 
              className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-terracotta transition-all"
            >
              Enviar mensagem
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 px-4 bg-cream-dark">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-terracotta mb-6">
              Vamos conversar?
            </h2>
            <p className="text-xl text-gray-700">
              Se você busca uma assessoria jurídica estratégica para estruturar, proteger ou expandir seu negócio em rede, será um prazer ajudar.
            </p>
          </div>
          
          <div className="bg-cream-light p-8 rounded-3xl shadow-lg">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nome</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-terracotta focus:border-transparent"
                    placeholder="Seu nome completo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">E-mail</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-terracotta focus:border-transparent"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Empresa</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-terracotta focus:border-transparent"
                  placeholder="Nome da sua empresa"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Mensagem</label>
                <textarea 
                  rows="4" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-terracotta focus:border-transparent"
                  placeholder="Conte-me sobre seu projeto ou necessidade jurídica..."
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-terracotta text-white px-8 py-4 rounded-xl font-semibold hover:bg-terracotta/90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Enviar mensagem
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Image
              src="/cc-logo.svg"
              alt="Cruz Corain Logo"
              width={80}
              height={80}
              className="w-20 h-20 filter brightness-0 invert"
            />
            <h3 className="text-2xl font-bold">Cruz Corain</h3>
          </div>
          <p className="text-gray-400 mb-6">
            Advocacia Estratégica em Franchising e Contratos Corporativos
          </p>
          <div className="flex justify-center space-x-8 mb-6">
            <div>
              <p className="font-semibold">OAB/SP</p>
              <p className="text-gray-400">401.345</p>
            </div>
            <div>
              <p className="font-semibold">Experiência</p>
              <p className="text-gray-400">8+ anos</p>
            </div>
            <div>
              <p className="font-semibold">Especialização</p>
              <p className="text-gray-400">Franchising & Corporativo</p>
            </div>
          </div>
          <p className="text-sm text-gray-500">
            © 2025 Cruz Corain. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* WhatsApp Fixed Button */}
      <a 
        href="https://wa.me/5511999987921?text=Olá! Gostaria de agendar uma conversa estratégica sobre meu negócio." 
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110 z-40"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
        </svg>
      </a>
    </div>
  );
}
