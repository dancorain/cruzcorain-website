export default function Home() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-terracotta text-white py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold">Cruz Corain</h1>
          <p className="text-lg opacity-90">Advocacia Especializada em Franchising e Contratos</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-cream to-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-terracotta mb-6">
                Transformando desafios legais em soluções estratégicas
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Advogada especializada em franchising e direito corporativo, com mais de 8 anos de experiência 
                impulsionando o crescimento sustentável de negócios em rede.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#contato" 
                  className="bg-terracotta text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all text-center"
                >
                  Entre em Contato
                </a>
                <a 
                  href="#experiencia" 
                  className="border-2 border-terracotta text-terracotta px-8 py-3 rounded-lg font-semibold hover:bg-terracotta hover:text-white transition-all text-center"
                >
                  Conheça Minha Trajetória
                </a>
              </div>
            </div>
            <div className="bg-terracotta/10 p-8 rounded-2xl">
              <div className="text-center">
                <div className="w-32 h-32 bg-terracotta rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">CC</span>
                </div>
                <h3 className="text-xl font-bold text-terracotta mb-2">OAB/SP 401.345</h3>
                <p className="text-gray-600">Mais de 8 anos de experiência</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-terracotta mb-12">
            Áreas de Especialização
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-cream p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-terracotta rounded-lg mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🏢</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Franchising</h3>
              <p className="text-gray-700">
                Especialização em expansão de redes, estruturação de franquias e apoio ao crescimento sustentável de marcas.
              </p>
            </div>
            
            <div className="bg-cream p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-terracotta rounded-lg mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">📋</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Contratos Corporativos</h3>
              <p className="text-gray-700">
                Redação, revisão e negociação de contratos de alta complexidade, garantindo segurança jurídica e conformidade.
              </p>
            </div>
            
            <div className="bg-cream p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-terracotta rounded-lg mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">⚖️</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Direito Corporativo</h3>
              <p className="text-gray-700">
                Consultoria estratégica em questões societárias, parcerias empresariais e governança corporativa.
              </p>
            </div>
            
            <div className="bg-cream p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-terracotta rounded-lg mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Negociações Corporativas</h3>
              <p className="text-gray-700">
                Expertise em negociações com fornecedores, prestadores de serviços e parceiros de negócios.
              </p>
            </div>
            
            <div className="bg-cream p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-terracotta rounded-lg mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Análise Estratégica</h3>
              <p className="text-gray-700">
                Desenvolvimento de análises jurídicas, relatórios e indicadores para apoiar decisões estratégicas.
              </p>
            </div>
            
            <div className="bg-cream p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-terracotta rounded-lg mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold text-terracotta mb-4">Soluções Escaláveis</h3>
              <p className="text-gray-700">
                Criação de soluções jurídicas inovadoras e escaláveis para modelos de negócio em expansão.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experiencia" className="py-16 px-4 bg-cream">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-terracotta mb-12">
            Trajetória Profissional
          </h2>
          <div className="space-y-12">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="md:w-1/3">
                  <h3 className="text-2xl font-bold text-terracotta mb-2">Grupo Velocity</h3>
                  <p className="text-gray-600 font-semibold">Hoje parte do Grupo Smart Fit</p>
                  <p className="text-sm text-gray-500">Liderança Jurídica</p>
                </div>
                <div className="md:w-2/3">
                  <p className="text-gray-700 leading-relaxed">
                    Assumi a liderança jurídica da rede de academias de bike indoor, apoiando a expansão e 
                    consolidação de mais de <strong>100 franquias</strong>. Atuei em marcas como Velocity, 
                    Bio Ritmo, Bio Smart Fit, Race Bootcamp, Vidya, Jab House, Tonus Gym, Kore e Nation CT.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="md:w-1/3">
                  <h3 className="text-2xl font-bold text-terracotta mb-2">Espaçolaser</h3>
                  <p className="text-gray-600 font-semibold">Quase 6 anos de atuação</p>
                  <p className="text-sm text-gray-500">Crescimento Exponencial</p>
                </div>
                <div className="md:w-2/3">
                  <p className="text-gray-700 leading-relaxed">
                    Participei ativamente da jornada de crescimento da marca, desde <strong>290 unidades</strong> 
                    até quase <strong>1.000 unidades</strong> em operação. Uma experiência transformadora que 
                    consolidou minha expertise em franchising e expansão de redes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-terracotta mb-8">
            Minha Filosofia
          </h2>
          <blockquote className="text-xl md:text-2xl text-gray-700 italic leading-relaxed">
            "Acredito que o jurídico pode (e deve) ser parceiro estratégico do negócio, 
            viabilizando crescimento, mitigando riscos e construindo relações sólidas."
          </blockquote>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-16 px-4 bg-terracotta text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Vamos Conversar?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Transforme seus desafios jurídicos em oportunidades de crescimento
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="font-bold mb-2">OAB/SP</h3>
              <p className="opacity-90">401.345</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Especialização</h3>
              <p className="opacity-90">Franchising & Contratos</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Experiência</h3>
              <p className="opacity-90">8+ anos</p>
            </div>
          </div>
          <a 
            href="mailto:contato@cruzcorain.com.br" 
            className="inline-block bg-white text-terracotta px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all"
          >
            Solicitar Consultoria
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-xl font-bold mb-4">Cruz Corain</h3>
          <p className="text-gray-400 mb-4">
            Advocacia Especializada em Franchising e Contratos Corporativos
          </p>
          <p className="text-sm text-gray-500">
            © 2025 Cruz Corain. Todos os direitos reservados. | OAB/SP 401.345
          </p>
        </div>
      </footer>
    </div>
  );
}
