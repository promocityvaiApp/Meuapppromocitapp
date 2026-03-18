import { useEffect, useState, useRef } from 'react';
import { 
  TrendingUp, 
  Users, 
  MessageCircle, 
  Truck, 
  CheckCircle2,
  Star,
  ArrowRight,
  Phone,
  Store,
  Zap,
  Clock,
  ChevronRight
} from 'lucide-react';

// WhatsApp number
const WHATSAPP_NUMBER = '42999067042';
const WHATSAPP_MESSAGE = 'Quero atrair mais clientes pro meu negócio 🚀';

// WhatsApp link generator
const getWhatsAppLink = (message: string = WHATSAPP_MESSAGE) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

// Scroll reveal hook
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

// Header Component
function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass shadow-lg py-3' : 'py-5 bg-transparent'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="PromoCity" 
              className="w-10 h-10 md:w-12 md:h-12 rounded-xl shadow-lg object-cover"
            />
            <span className="font-bold text-xl md:text-2xl text-[#1A1A2E]">
              Promo<span className="text-[#1E88E5]">City</span>
            </span>
          </div>
          
          {/* CTA Button (Desktop) */}
          <a 
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex btn-secondary text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="min-h-screen bg-gradient-hero pt-24 pb-16">
      <div className="section-container">
        <div className="section-inner">
          {/* Text Content - Top */}
          <div className="text-center mb-12">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md mb-6 animate-fade-in-up">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-gray-700">
                Novos comércios entrando todos os dias
              </span>
            </div>
            
            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1A1A2E] leading-tight mb-6 animate-fade-in-up delay-100 max-w-4xl mx-auto">
              Receba mais clientes todos os dias direto no seu{' '}
              <span className="text-gradient">WhatsApp</span> 🚀
            </h1>
            
            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-fade-in-up delay-200">
              Divulgue seus produtos, aumente suas vendas e alcance novos clientes na sua cidade. 
              Simples, rápido e sem complicação.
            </p>
            
            {/* CTA Button */}
            <div className="animate-fade-in-up delay-300">
              <a 
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-lg md:text-xl"
              >
                <MessageCircle className="w-6 h-6" />
                Quero atrair mais clientes
                <ArrowRight className="w-5 h-5" />
              </a>
              
              {/* Trust indicators */}
              <div className="flex items-center justify-center gap-6 mt-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>Cadastro gratuito</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>Sem mensalidade</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Phone Mockups - Side by Side */}
          <div className="flex justify-center items-center gap-4 sm:gap-8">
            {/* Phone 1 */}
            <div className="relative animate-float">
              <img 
                src="/print-app-1.jpg" 
                alt="PromoCity App - Pizza com desconto" 
                className="w-48 sm:w-56 md:w-64 lg:w-72 rounded-3xl shadow-2xl"
              />
            </div>
            
            {/* Phone 2 */}
            <div className="relative animate-float" style={{ animationDelay: '0.5s' }}>
              <img 
                src="/print-app-2.jpg" 
                alt="PromoCity App - Produtos em promoção" 
                className="w-48 sm:w-56 md:w-64 lg:w-72 rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Benefits Section
function BenefitsSection() {
  const { ref, isVisible } = useScrollReveal();
  
  const benefits = [
    {
      icon: <TrendingUp className="w-7 h-7 text-[#1E88E5]" />,
      title: 'Mais visibilidade para seu negócio',
      description: 'Seu comércio aparece para milhares de pessoas na sua cidade que estão procurando produtos como os seus.'
    },
    {
      icon: <Users className="w-7 h-7 text-[#1E88E5]" />,
      title: 'Clientes prontos para comprar',
      description: 'Conectamos você com clientes que já têm interesse real nos seus produtos, aumentando suas chances de venda.'
    },
    {
      icon: <MessageCircle className="w-7 h-7 text-[#1E88E5]" />,
      title: 'Pedidos direto no WhatsApp',
      description: 'Receba pedidos e tirar dúvidas diretamente pelo WhatsApp, da forma que você já está acostumado.'
    },
    {
      icon: <Truck className="w-7 h-7 text-[#1E88E5]" />,
      title: 'Entregadores disponíveis',
      description: 'Conte com nossa rede de entregadores parceiros para fazer as entregas dos seus pedidos.'
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="section-container">
        <div className="section-inner">
          {/* Section Header */}
          <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-[#1E88E5] rounded-full text-sm font-semibold mb-4">
              Por que escolher a PromoApp
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4">
              Tudo que você precisa para{' '}
              <span className="text-gradient">vender mais</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Ferramentas simples e poderosas para impulsionar seu negócio
            </p>
          </div>
          
          {/* Benefits Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className={`benefit-card transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="icon-container">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-[#1A1A2E] mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// How It Works Section
function HowItWorksSection() {
  const { ref, isVisible } = useScrollReveal();
  
  const steps = [
    {
      number: '1',
      icon: <Store className="w-6 h-6 text-white" />,
      title: 'Você cadastra seu negócio',
      description: 'Preencha seus dados em menos de 2 minutos. É rápido e gratuito!'
    },
    {
      number: '2',
      icon: <Zap className="w-6 h-6 text-white" />,
      title: 'Publica suas promoções',
      description: 'Adicione seus produtos, preços e ofertas especiais.'
    },
    {
      number: '3',
      icon: <Phone className="w-6 h-6 text-white" />,
      title: 'Clientes entram em contato',
      description: 'Os clientes te encontram e falam direto no seu WhatsApp.'
    },
    {
      number: '4',
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      title: 'Você vende mais todos os dias',
      description: 'Receba pedidos, atenda seus clientes e veja seu faturamento crescer.'
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-[#F5F9FF]">
      <div className="section-container">
        <div className="section-inner">
          {/* Section Header */}
          <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-[#1E88E5] rounded-full text-sm font-semibold mb-4">
              Simples e Rápido
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4">
              Como funciona em{' '}
              <span className="text-gradient">4 passos</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comece a receber clientes em poucos minutos
            </p>
          </div>
          
          {/* Steps */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="bg-white rounded-2xl p-6 text-center h-full shadow-lg hover:shadow-xl transition-shadow">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-blue rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                    {step.number}
                  </div>
                  
                  {/* Icon */}
                  <div className="w-14 h-14 bg-gradient-blue rounded-xl flex items-center justify-center mx-auto mb-4 mt-2 shadow-lg">
                    {step.icon}
                  </div>
                  
                  <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                
                {/* Connector (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ChevronRight className="w-6 h-6 text-[#1E88E5]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Social Proof Section
function SocialProofSection() {
  const { ref, isVisible } = useScrollReveal();
  
  const testimonials = [
    {
      name: 'Lanchonete Sabor & Cia',
      type: 'Lanchonete',
      image: '🍔',
      quote: 'Em apenas uma semana, comecei a receber pedidos de clientes novos. Minhas vendas aumentaram 40%!',
      rating: 5
    },
    {
      name: 'Mercado do Bairro',
      type: 'Mercadinho',
      image: '🏪',
      quote: 'A facilidade de receber pedidos pelo WhatsApp mudou meu negócio. Agora atendo muito mais clientes.',
      rating: 5
    },
    {
      name: 'Padaria Pão Quente',
      type: 'Padaria',
      image: '🥖',
      quote: 'Consegui triplicar minha visibilidade na região. Os clientes me encontram com facilidade.',
      rating: 5
    }
  ];

  const stats = [
    { value: '500+', label: 'Comércios cadastrados' },
    { value: '50K+', label: 'Clientes atendidos' },
    { value: 'R$ 2M+', label: 'Em vendas geradas' },
    { value: '4.9', label: 'Avaliação média' }
  ];

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="section-container">
        <div className="section-inner">
          {/* Section Header */}
          <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-[#1E88E5] rounded-full text-sm font-semibold mb-4">
              Prova Social
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4">
              Comércios locais já estão{' '}
              <span className="text-gradient">vendendo mais</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Junte-se a centenas de comerciantes que já estão crescendo com a PromoCity
            </p>
          </div>
          
          {/* Stats */}
          <div className={`grid grid-cols-2 lg:grid-cols-4 gap-6 mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '100ms' }}>
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-[#F5F9FF] rounded-2xl">
                <div className="text-3xl sm:text-4xl font-extrabold text-gradient mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
          
          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className={`testimonial-card transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-blue rounded-full flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-semibold text-[#1A1A2E]">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.type}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Urgency Section
function UrgencySection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-20 bg-gradient-blue relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border-4 border-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 border-4 border-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-4 border-white rounded-full"></div>
      </div>
      
      <div className="section-container relative z-10">
        <div className="section-inner">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Urgency Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white mb-6 animate-pulse-soft">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-semibold">Oferta por tempo limitado</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Estamos liberando poucas vagas gratuitas para parceiros iniciais
            </h2>
            
            <p className="text-lg text-white/90 mb-8">
              Não perca a chance de ser um dos primeiros comércios da sua região. 
              As vagas gratuitas estão acabando rapidamente!
            </p>
            
            {/* Progress Bar */}
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-8">
              <div className="flex justify-between text-white text-sm mb-2">
                <span>Vagas preenchidas</span>
                <span className="font-bold">87%</span>
              </div>
              <div className="h-3 bg-white/30 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: '87%' }}></div>
              </div>
              <p className="text-white/80 text-sm mt-3">
                Apenas <span className="font-bold text-white">13 vagas</span> disponíveis na sua região
              </p>
            </div>
            
            {/* CTA */}
            <a 
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1E88E5] rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6" />
              Garantir minha vaga agora
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Final CTA Section
function FinalCTASection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-20 bg-[#F5F9FF]">
      <div className="section-container">
        <div className="section-inner">
          <div className={`bg-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A2E] mb-6">
                  Garanta sua vaga e comece a receber{' '}
                  <span className="text-gradient">clientes hoje</span>
                </h2>
                
                <p className="text-lg text-gray-600 mb-8">
                  Não deixe seus concorrentes levarem vantagem. Cadastre-se agora e comece 
                  a vender mais em poucos minutos.
                </p>
                
                {/* Benefits List */}
                <div className="space-y-4 mb-8">
                  {[
                    'Cadastro 100% gratuito',
                    'Sem taxa de adesão',
                    'Suporte humano no WhatsApp',
                    'Cancelamento a qualquer momento'
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
                
                {/* CTA Button */}
                <a 
                  href={getWhatsAppLink('Quero ser parceiro VIP 🚀')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-lg w-full sm:w-auto animate-pulse-soft"
                >
                  <Star className="w-5 h-5" />
                  Entrar como parceiro VIP
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
              
              {/* Right Content - Phone Mockup */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <img 
                    src="/print-app-2.jpg" 
                    alt="PromoCity App - Loja Boa Compra" 
                    className="w-64 sm:w-72 lg:w-80 rounded-3xl shadow-2xl"
                  />
                  
                  {/* Floating Badge */}
                  <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <MessageCircle className="w-5 h-5 text-green-500" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#1A1A2E]">Novo pedido!</div>
                        <div className="text-xs text-gray-500">Via WhatsApp</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-12 bg-[#1A1A2E]">
      <div className="section-container">
        <div className="section-inner">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img 
                src="/logo.png" 
                alt="PromoCity" 
                className="w-10 h-10 rounded-xl object-cover"
              />
              <span className="font-bold text-xl text-white">
                Promo<span className="text-[#1E88E5]">City</span>
              </span>
            </div>
            
            {/* Links */}
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Contato</a>
            </div>
            
            {/* Copyright */}
            <div className="text-sm text-gray-500">
              © 2026 PromoCity. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Floating WhatsApp Button
function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-[#25D366] text-white rounded-full shadow-whatsapp hover:shadow-2xl hover:scale-105 transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      <MessageCircle className="w-6 h-6" />
      <span className="font-semibold hidden sm:inline">Falar no WhatsApp</span>
    </a>
  );
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <BenefitsSection />
        <HowItWorksSection />
        <SocialProofSection />
        <UrgencySection />
        <FinalCTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
