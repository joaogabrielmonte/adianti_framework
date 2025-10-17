import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Leaf,
  Users,
  Building2,
  FileText,
  LogIn,
  Briefcase,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle,
  Recycle,
  Truck,
  Shield,
} from 'lucide-react';
import SustainableSection from './sections/SustainableSection';
import CompaniesCarouselContinuous from './sections/CompaniesCarouselContinuous';
import ComunicadosPage from './sections/ComunicadosPage';

const LocarLanding: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSistemasOpen, setIsSistemasOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const sistemas = [
    {
      name: 'GirosPlus',
      url: 'https://sistemas.locar.srv.br/girosplus',
      image: '/images/sistemas/sistema-giros.png',
      desc: 'Gestão integrada de processos e serviços.',
    },
    {
      name: 'Censo RH',
      url: 'https://sistemas.locar.srv.br/censo',
      image: '/images/sistemas/censo-Rh.png',
      desc: 'Acompanhamento de colaboradores e dados de RH.',
    },
    {
      name: 'Locar Universidade',
      url: 'https://universidade-corporativa-grupo-locar.memberkit.com.br',
      image: '/images/sistemas/locar-universidade.png',
      desc: 'Plataforma de treinamentos e capacitação online.',
    },
  ];

  const services = [
    {
      icon: <Recycle className="w-8 h-8" />,
      title: 'Coleta de Resíduos Sólidos',
      description:
        'Coletar o lixo significa recolher o lixo acondicionado por quem o produz para encaminhá-lo, mediante transporte adequado, a uma estação de transferência, tratamento ou disposição final. O objetivo é evitar a proliferação de vetores causadores de doenças, como ratos, baratas e moscas.',
      features: [
        'Domiciliares',
        'Containerizada',
        'Comerciais',
        'Públicos',
        'Podas de árvores',
        'Porta a porta',
        'Volumosos',
        'Construção civil',
        'Seletiva',
        'Hospitalar',
      ],
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Varrição de Vias',
      description:
        'Varrição ou varredura é a principal atividade de limpeza de logradouros públicos. Inclui remoção de areia, folhas, papéis, pontas de cigarro, dependendo da arborização, trânsito de veículos, estado do calçamento e circulação de pedestres.',
      features: [
        'Limpeza urbana',
        'Prevenção de acúmulo de lixo',
        'Segurança e higiene pública',
      ],
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Capinação e Pintura de Meio Fio',
      description:
        'Atividade essencial em ruas, passeios sem asfalto e margens de rios e canais. Realizamos capinação manual e pintura de meio-fio, garantindo limpeza e manutenção das vias.',
      features: ['Capinação manual', 'Pintura de meio-fio', 'Limpeza de áreas externas'],
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Limpeza de Feiras e Praias',
      description:
        'Após o término das feiras, a retirada do lixo deve ser rápida para desobstruir o trânsito e evitar fermentação da matéria orgânica. A limpeza de praias pode ser manual ou mecânica, removendo resíduos de banhistas e detritos trazidos pela maré.',
      features: ['Feiras livres', 'Praias', 'Horários programados', 'Equipamentos manuais e mecânicos'],
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'Unidade de Transferência de Resíduos',
      description:
        'Unidade específica para descarrego temporário de resíduos, com desnível entre pavimentos, permitindo que caminhões façam a descarga diretamente em veículos de transferência.',
      features: ['Descarrego eficiente', 'Redução de transporte direto', 'Organização logística'],
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Operação de Aterro Sanitário',
      description:
        'Gerenciamento completo do aterro sanitário, incluindo projeto, remediação, construção e operação, garantindo destinação ambientalmente correta dos resíduos.',
      features: ['Projeto', 'Remediação', 'Construção e Operação'],
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Projeto de Educação Ambiental',
      description:
        'Trabalho de envolvimento, aprendizagem e mudança de comportamento da população através de cursos, debates e participação de profissionais experientes.',
      features: ['Cursos educativos', 'Debates', 'Engajamento comunitário', 'Mudança de comportamento'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="w-16.5 h-16.5 flex items-center justify-center">
                <img src="/images/locar.png" alt="Logo Locar" className="w-20 h-20 md:w-20 md:h-20 object-contain" />
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['home', 'grupo', 'servicos', 'meio-ambiente', 'pessoas & Cultura', 'contato'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`text-sm font-medium transition-colors capitalize ${
                    activeSection === item ? 'text-green-600' : 'text-gray-700 hover:text-green-600'
                  }`}
                >
                  {item === 'meio-ambiente' ? 'Meio Ambiente' : item === 'servicos' ? 'Serviços' : item}
                </button>
              ))}

              {/* Botões Sistemas e Vagas */}
              <div className="flex items-center space-x-2">
                {/* Dropdown Sistemas */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsSistemasOpen(!isSistemasOpen)}
                    className="flex items-center px-4 py-2 text-sm font-medium text-green-700 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    Sistemas
                    <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${isSistemasOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isSistemasOpen && (
                    <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-gray-200 z-50">
                      <div className="p-4 grid grid-cols-1 gap-4">
                        {sistemas.map((s, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => window.open(s.url, '_blank')}
                            className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 transition-colors"
                          >
                            <img src={s.image} alt={s.name} className="w-10 h-10 object-contain" />
                            <div className="text-left">
                              <p className="text-sm font-medium text-gray-700">{s.name}</p>
                              <p className="text-xs text-gray-500">{s.desc}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Botão Vagas */}
                <button
                  onClick={() =>
                    window.open(
                      'https://jobs.peixe30.com/carreiras/locar-saneamento-ambiental/vagas/',
                      '_blank'
                    )
                  }
                  className="flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 rounded-lg hover:from-green-700 hover:to-green-800 transition-all"
                >
                  <Briefcase className="w-4 h-4 mr-2" />
                  Vagas
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="px-4 py-4 space-y-4">
              {['home', 'grupo', 'servicos', 'meio-ambiente', 'pessoas & Cultura', 'contato'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:text-green-600 capitalize"
                >
                  {item === 'meio-ambiente' ? 'Meio Ambiente' : item === 'servicos' ? 'Serviços' : item}
                </button>
              ))}
              <div className="pt-4 space-y-2">
                <button
                  type="button"
                  onClick={() => setIsSistemasOpen(true)}
                  className="flex items-center w-full px-4 py-2 text-green-700 bg-green-50 rounded-lg"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Sistemas
                </button>
                <button
                  onClick={() =>
                    window.open(
                      'https://jobs.peixe30.com/carreiras/locar-saneamento-ambiental/vagas/',
                      '_blank'
                    )
                  }
                  className="flex items-center w-full px-4 py-2 text-white bg-gradient-to-r from-green-600 to-green-700 rounded-lg"
                >
                  <Briefcase className="w-4 h-4 mr-2" />
                  Vagas
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="relative min-h-screen flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-green-200 via-green-400 to-[#0e8344]" />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative w-full px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto text-white">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
              MAIS DE 35 ANOS DE UMA POLÍTICA DE <br />
              <SustainableSection />
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-8 text-green-100 leading-relaxed">
              Uma empresa familiar que respeita o meio ambiente e as futuras gerações, oferecendo soluções sustentáveis e tecnológicas para o descarte responsável de resíduos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('servicos')}
                className="px-8 py-4 bg-white text-[#0e8344] font-semibold rounded-xl hover:bg-green-50 transition-all transform hover:scale-105 shadow-xl"
              >
                Nossos Serviços
                <ArrowRight className="w-5 h-5 ml-2 inline" />
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-[#0e8344] transition-all"
              >
                Entre em Contato
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white" />
        </div>
      </section>

      {/* Grupo */}
      <section id="grupo" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Grupo <span style={{ color: '#038242' }}>LOCAR</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Um grupo consolidado no mercado ambiental, oferecendo soluções integradas para gestão de resíduos, consultoria ambiental e tecnologia sustentável.
            </p>
          </div>
          <CompaniesCarouselContinuous />
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Nossos <span style={{ color: '#038242' }}>Serviços</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluções completas para gestão responsável de resíduos com tecnologia avançada e equipe especializada.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center text-white mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  {service.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meio ambiente */}
      <section id="meio-ambiente" className="py-20 bg-gradient-to-r from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Compromisso com o <span className="text-green-300">Meio Ambiente</span>
              </h2>
              <p className="text-xl text-green-100 mb-8 leading-relaxed">
                Nossa missão é proteger o meio ambiente através de práticas sustentáveis e inovação tecnológica, garantindo um futuro melhor para as próximas gerações.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Anos de Experiência', value: '35+' },
                  { label: 'Empresas Atendidas', value: '1000+' },
                  { label: 'Destinação Adequada', value: '99%' },
                  { label: 'Suporte Emergencial', value: '24/7' },
                ].map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="text-3xl font-bold text-green-300 mb-2">{m.value}</div>
                    <div className="text-sm text-green-100">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 flex items-center justify-center">
                <Leaf className="w-32 h-32 text-green-300" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pessoas & Cultura */}
      <section id="pessoas & Cultura" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Pessoas & <span style={{ color: '#c3cd86' }}>Cultura</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nossa equipe é nosso maior patrimônio. Investimos no desenvolvimento profissional e pessoal de cada colaborador, criando um ambiente de trabalho inclusivo e inovador.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all">
              <Users className="w-16 h-16 mx-auto mb-6 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Equipe Especializada</h3>
              <p className="text-gray-600">Profissionais qualificados e em constante capacitação técnica.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all">
              <Shield className="w-16 h-16 mx-auto mb-6 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Segurança em Primeiro</h3>
              <p className="text-gray-600">Protocolos rigorosos de segurança e saúde ocupacional.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all">
              <CheckCircle className="w-16 h-16 mx-auto mb-6 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Certificações</h3>
              <p className="text-gray-600">Equipe certificada pelos principais órgãos ambientais.</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() =>
                window.open(
                  'https://jobs.peixe30.com/carreiras/locar-saneamento-ambiental/vagas/',
                  '_blank'
                )
              }
              className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg"
            >
              <Briefcase className="w-5 h-5 mr-2 inline" />
              Ver Vagas Disponíveis
            </button>
          </div>
        </div>
      </section>

      {/* Comunicados */}
      <section id="comunicados" className="py-4 bg-white">
        <ComunicadosPage />
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Entre em <span style={{ color: '#c3cd86' }}>Contato</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Pronto para implementar soluções sustentáveis na sua empresa? Nossa equipe está à disposição para ajudar você.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-8">Informações de Contato</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Phone className="w-6 h-6 text-green-400 mr-4" />
                  <div>
                    <p className="text-gray-300">Telefone</p>
                    <p className="text-white font-semibold">(11) 4002-8922</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="w-6 h-6 text-green-400 mr-4" />
                  <div>
                    <p className="text-gray-300">E-mail</p>
                    <p className="text-white font-semibold">contato@locar.srv.br</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-6 h-6 text-green-400 mr-4" />
                  <div>
                    <p className="text-gray-300">Endereço</p>
                    <p className="text-white font-semibold">São Paulo, SP - Brasil</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Solicite um Orçamento</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Nome completo" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500" />
                <input type="email" placeholder="E-mail" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500" />
                <input type="tel" placeholder="Telefone" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500" />
                <textarea placeholder="Descreva suas necessidades" rows={4} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 resize-none" />
                <button
                  className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-lg hover:from-green-700 hover:to-green-800 transition-all"
                  onClick={() => alert('Formulário enviado! Em breve entraremos em contato.')}
                >
                  Enviar Solicitação
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="mb-6">
                <img src="/images/locar.png" alt="Locar Gestão de Resíduos" className="h-12 w-auto" />
              </div>
              <p className="text-gray-400">Soluções sustentáveis para um mundo melhor.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Serviços</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Coleta de Resíduos</li>
                <li>Tratamento</li>
                <li>Consultoria Ambiental</li>
                <li>Logística Reversa</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Grupo</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Locar Gestão e Residuos</li>
                <li>GTR Ambiental</li>
                <li>I9 Paulista</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Acesso Rápido</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => window.open('https://sistema.locar.srv.br', '_blank')}
                    className="text-gray-400 hover:text-green-400 transition-colors flex items-center"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Sistema de Acesso
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      window.open(
                        'https://jobs.peixe30.com/carreiras/locar-saneamento-ambiental/vagas/',
                        '_blank'
                      )
                    }
                    className="text-gray-400 hover:text-green-400 transition-colors flex items-center"
                  >
                    <Briefcase className="w-4 h-4 mr-2" />
                    Portal de Vagas
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} Execut Tecnologia Ltda. — Desenvolvido por{' '}
            <a href="mailto:desenvolvimento@execut.net.br" className="text-blue-400 hover:underline" title="desenvolvimento@execut.net.br">
              Execut Tecnologia
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LocarLanding;
