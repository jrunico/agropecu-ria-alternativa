import React, { useState, useEffect } from 'react';
import Marquee from 'react-fast-marquee';
import {
  MapPin, Clock, Phone, MessageCircle, Star, Menu, X,
  Heart, Wrench, Sprout, Flower2, Dog, Package, ChevronRight
} from 'lucide-react';
import './App.css';

const WHATSAPP_NUMBER = '554232364378';
const WHATSAPP_MSG = encodeURIComponent('Olá! Gostaria de mais informações sobre a Agropecuária Alternativa.');
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;

// =================== NAVBAR ===================
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#sobre', label: 'Sobre' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#avaliacoes', label: 'Avaliações' },
    { href: '#localizacao', label: 'Localização' },
    { href: '#contato', label: 'Contato' },
  ];

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-stone-200' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <a href="#inicio" className="font-primary font-black text-xl md:text-2xl tracking-tighter text-stone-900" data-testid="logo">
          Agropecuária <span className="text-[#2D6A4F]">Alternativa</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm font-medium text-stone-600 hover:text-[#2D6A4F] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="nav-whatsapp-btn"
          className="hidden md:flex items-center gap-2 bg-[#2D6A4F] hover:bg-[#40916C] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-200"
        >
          <MessageCircle size={16} />
          WhatsApp
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-stone-600"
          data-testid="mobile-menu-btn"
          aria-label="Menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-stone-200 px-6 py-4 flex flex-col gap-2" data-testid="mobile-menu">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-body text-base font-medium text-stone-700 hover:text-[#2D6A4F] transition-colors duration-200 py-2.5 border-b border-stone-100 last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#2D6A4F] text-white text-sm font-medium px-5 py-3 rounded-full text-center justify-center mt-3"
          >
            <MessageCircle size={16} />
            Falar pelo WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
};

// =================== HERO ===================
const Hero = () => (
  <section
    data-testid="hero-section"
    id="inicio"
    className="min-h-screen bg-stone-50 flex items-center pt-16"
  >
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
      <div className="space-y-8 fade-up">
        <span className="font-body uppercase text-xs font-bold tracking-[0.2em] text-green-800 bg-green-50 border border-green-100 px-3 py-1.5 rounded-full inline-block">
          Ponta Grossa, PR
        </span>
        <h1 className="font-primary font-bold text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[1.05] text-stone-900">
          Tudo que o campo e o lar precisam.
        </h1>
        <p className="font-body text-base md:text-lg leading-relaxed text-stone-600 max-w-md">
          Referência em produtos agropecuários e pet no bairro Boa Vista. Rações, medicamentos, ferramentas e muito mais com ótimo atendimento.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-whatsapp-btn"
            className="flex items-center justify-center gap-2 bg-[#2D6A4F] hover:bg-[#40916C] text-white font-medium px-8 py-4 rounded-full transition-colors duration-200 text-base"
          >
            <MessageCircle size={20} />
            Falar pelo WhatsApp
          </a>
          <a
            href="#servicos"
            data-testid="hero-services-btn"
            className="flex items-center justify-center gap-2 border border-stone-300 hover:border-[#2D6A4F] hover:text-[#2D6A4F] text-stone-700 font-medium px-8 py-4 rounded-full transition-colors duration-200 text-base"
          >
            Nossos Serviços
            <ChevronRight size={18} />
          </a>
        </div>
        <div className="flex items-center gap-3 pt-2">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} size={15} className={i <= 4 ? 'fill-amber-400 text-amber-400' : 'fill-amber-200 text-amber-200'} />
            ))}
          </div>
          <span className="font-body text-sm text-stone-500">
            <strong className="text-stone-800">4.6</strong> · 255 avaliações no Google
          </span>
        </div>
      </div>

      <div className="relative fade-up" style={{ animationDelay: '0.15s' }}>
        <div className="aspect-[4/5] rounded-3xl overflow-hidden">
          <img
            src="https://static.prod-images.emergentagent.com/jobs/2bbb5d2d-2adb-4930-bf30-54c7e9eb16fd/images/31379729c49af65fc569bc2e9e3cf0b021800e2fe1107a728100059819ce64b9.png"
            alt="Campo verde ao amanhecer"
            className="w-full h-full object-cover"
            data-testid="hero-image"
          />
        </div>
        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-stone-100">
          <p className="font-body text-xs text-stone-400 uppercase tracking-wider mb-0.5">Aberto hoje até</p>
          <p className="font-primary font-bold text-stone-900 text-xl">19h30</p>
        </div>
        <div className="absolute top-6 right-6 bg-[#2D6A4F] rounded-2xl p-4 shadow-lg">
          <p className="font-body text-xs text-white/70 mb-0.5">Seg — Sáb</p>
          <p className="font-primary font-bold text-white text-base">8h às 19h30</p>
        </div>
      </div>
    </div>
  </section>
);

// =================== ABOUT ===================
const About = () => (
  <section
    data-testid="about-section"
    id="sobre"
    className="py-24 md:py-32 bg-white"
  >
    <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div className="aspect-[4/3] rounded-3xl overflow-hidden">
        <img
          src="https://images.pexels.com/photos/1382102/pexels-photo-1382102.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Campo cultivado de Ponta Grossa"
          className="w-full h-full object-cover"
          data-testid="about-image"
        />
      </div>

      <div className="space-y-6">
        <span className="font-body uppercase text-xs font-bold tracking-[0.2em] text-green-800">Sobre nós</span>
        <h2 className="font-primary font-bold text-3xl md:text-5xl tracking-tight leading-tight text-stone-900">
          Referência em Ponta Grossa há anos.
        </h2>
        <p className="font-body text-base md:text-lg leading-relaxed text-stone-600">
          A Agropecuária Alternativa é uma loja especializada em produtos agropecuários no bairro Boa Vista, em Ponta Grossa, Paraná. Atendemos produtores rurais, criadores e jardineiros da região, servindo tanto pequenas propriedades quanto consumidores urbanos.
        </p>
        <p className="font-body text-base leading-relaxed text-stone-500">
          Nossa missão é oferecer soluções rápidas e confiáveis para o manejo rural e doméstico, com excelente atendimento e os melhores preços da cidade.
        </p>

        <div className="grid grid-cols-3 gap-6 pt-6 border-t border-stone-100">
          <div>
            <p className="font-primary font-bold text-3xl text-[#2D6A4F]">4.6</p>
            <p className="font-body text-sm text-stone-500 mt-0.5">Nota Google</p>
          </div>
          <div>
            <p className="font-primary font-bold text-3xl text-[#2D6A4F]">255+</p>
            <p className="font-body text-sm text-stone-500 mt-0.5">Avaliações</p>
          </div>
          <div>
            <p className="font-primary font-bold text-3xl text-[#2D6A4F]">6 dias</p>
            <p className="font-body text-sm text-stone-500 mt-0.5">Por semana</p>
          </div>
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="about-whatsapp-btn"
          className="inline-flex items-center gap-2 border border-[#2D6A4F] text-[#2D6A4F] hover:bg-[#2D6A4F] hover:text-white font-medium px-6 py-3 rounded-full transition-colors duration-200 text-sm"
        >
          <MessageCircle size={16} />
          Entre em contato
        </a>
      </div>
    </div>
  </section>
);

// =================== SERVICES ===================
const services = [
  {
    icon: Package,
    title: 'Rações',
    description: 'Rações para cães, gatos, pássaros e outros animais das melhores marcas do mercado.',
    image: 'https://static.prod-images.emergentagent.com/jobs/2bbb5d2d-2adb-4930-bf30-54c7e9eb16fd/images/e0ede6c10edc83483e1c6ed7c8537413067c32a7eb366baac994961ef56a2b43.png',
    span: 'md:col-span-6',
    tall: true,
  },
  {
    icon: Heart,
    title: 'Medicamentos Veterinários',
    description: 'Medicamentos, vacinas e suplementos para a saúde dos seus animais.',
    span: 'md:col-span-3',
    bg: 'bg-[#2D6A4F]',
    textColor: 'text-white',
    textSecColor: 'text-white/70',
    iconColor: 'text-white/80',
  },
  {
    icon: Wrench,
    title: 'Ferramentas Agrícolas',
    description: 'Ferramentas e equipamentos para o trabalho no campo e no jardim.',
    span: 'md:col-span-3',
    bg: 'bg-stone-100',
    textColor: 'text-stone-900',
    textSecColor: 'text-stone-500',
    iconColor: 'text-[#2D6A4F]',
  },
  {
    icon: Sprout,
    title: 'Sementes & Insumos',
    description: 'Sementes de qualidade e insumos agrícolas para sua produção.',
    image: 'https://images.pexels.com/photos/7782153/pexels-photo-7782153.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    span: 'md:col-span-4',
  },
  {
    icon: Flower2,
    title: 'Jardinagem',
    description: 'Tudo para deixar seu jardim sempre bonito e em dia.',
    image: 'https://static.prod-images.emergentagent.com/jobs/2bbb5d2d-2adb-4930-bf30-54c7e9eb16fd/images/868cff51f7db8637e5af7c60cbb0164bafed812dbe4e9f17dc56539975132a94.png',
    span: 'md:col-span-4',
  },
  {
    icon: Dog,
    title: 'Acessórios Pet',
    description: 'Coleiras, brinquedos, comedouros e acessórios para o seu animal de estimação.',
    span: 'md:col-span-4',
    bg: 'bg-stone-900',
    textColor: 'text-white',
    textSecColor: 'text-white/60',
    iconColor: 'text-white/80',
  },
];

const ServiceCard = ({ service, idx }) => {
  const Icon = service.icon;

  if (service.image) {
    const isLarge = service.tall;
    return (
      <div
        data-testid={`service-card-${idx}`}
        className={`${service.span} relative rounded-3xl overflow-hidden group cursor-pointer ${isLarge ? 'min-h-[420px]' : 'min-h-[260px]'}`}
      >
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/85 via-stone-900/20 to-transparent" />
        <div className={`absolute bottom-0 left-0 ${isLarge ? 'p-8' : 'p-6'} text-white`}>
          <Icon size={isLarge ? 28 : 22} className="mb-2 opacity-90" />
          <h3 className={`font-primary font-semibold ${isLarge ? 'text-2xl' : 'text-xl'} mb-1.5`}>{service.title}</h3>
          <p className={`font-body ${isLarge ? 'text-sm' : 'text-xs'} text-white/75 max-w-xs`}>{service.description}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid={`service-card-${idx}`}
      className={`${service.span} ${service.bg || 'bg-white border border-stone-200'} rounded-3xl p-8 min-h-[200px] flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 cursor-pointer`}
    >
      <Icon size={30} className={service.iconColor || 'text-[#2D6A4F]'} />
      <div>
        <h3 className={`font-primary font-semibold text-xl mb-2 ${service.textColor || 'text-stone-900'}`}>{service.title}</h3>
        <p className={`font-body text-sm leading-relaxed ${service.textSecColor || 'text-stone-600'}`}>{service.description}</p>
      </div>
    </div>
  );
};

const Services = () => (
  <section
    data-testid="services-section"
    id="servicos"
    className="py-24 md:py-32 bg-stone-50"
  >
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="mb-12 md:mb-16">
        <span className="font-body uppercase text-xs font-bold tracking-[0.2em] text-green-800">Serviços</span>
        <h2 className="font-primary font-bold text-3xl md:text-5xl tracking-tight leading-tight text-stone-900 mt-3">
          O que você encontra aqui.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {services.map((service, idx) => (
          <ServiceCard key={idx} service={service} idx={idx} />
        ))}
      </div>

      <div className="mt-14 text-center">
        <p className="font-body text-stone-500 mb-5 text-base">Quer saber mais sobre produtos e disponibilidade?</p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="services-whatsapp-btn"
          className="inline-flex items-center gap-2 bg-[#2D6A4F] hover:bg-[#40916C] text-white font-medium px-8 py-4 rounded-full transition-colors duration-200 text-base"
        >
          <MessageCircle size={20} />
          Consultar pelo WhatsApp
        </a>
      </div>
    </div>
  </section>
);

// =================== REVIEWS ===================
const reviews = [
  { name: 'Duda Cezar', text: 'Excelente atendimento, produtos de qualidade e preços incríveis. Sem dúvidas a melhor!', stars: 5 },
  { name: 'Rafael Krainski', text: 'Excelente loja, ótimo atendimento, grande variedade de produtos. Quando não tem, sempre ajudam encomendando ou indicando onde encontrar.', stars: 5 },
  { name: 'Joao Michel', text: 'Atendimento ótimo, preço bom. Sempre que preciso, encontro tudo aqui.', stars: 5 },
  { name: 'Cliente', text: 'Melhor lugar para comprar ração e comida para pássaros na cidade.', stars: 5 },
  { name: 'Cliente', text: 'Recomendo! Preço bom e tem tudo — medicamentos, rações e muito mais.', stars: 5 },
  { name: 'Cliente', text: 'Produtos com ótimos preços e atendimento excepcional.', stars: 5 },
  { name: 'Cliente', text: 'A agropecuária com o melhor preço em todos os produtos. Indico pra todos.', stars: 5 },
  { name: 'Cliente', text: 'Atendimento rápido, loja bem organizada e preços justos.', stars: 5 },
];

const ReviewCard = ({ review }) => (
  <div className="bg-white border border-stone-200 rounded-2xl p-6 mx-3 w-72 flex-shrink-0">
    <div className="flex gap-0.5 mb-3">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
    <p className="font-body text-sm text-stone-700 leading-relaxed mb-5 line-clamp-3">"{review.text}"</p>
    <div className="flex items-center gap-2">
      <div className="w-7 h-7 bg-[#2D6A4F]/10 rounded-full flex items-center justify-center">
        <span className="font-primary font-bold text-[#2D6A4F] text-xs">{review.name[0]}</span>
      </div>
      <p className="font-body text-xs font-semibold text-stone-500">{review.name}</p>
    </div>
  </div>
);

const Reviews = () => (
  <section
    data-testid="reviews-section"
    id="avaliacoes"
    className="py-24 md:py-32 bg-white overflow-hidden"
  >
    <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
      <span className="font-body uppercase text-xs font-bold tracking-[0.2em] text-green-800">Avaliações</span>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mt-3 gap-6">
        <h2 className="font-primary font-bold text-3xl md:text-5xl tracking-tight leading-tight text-stone-900">
          O que nossos clientes dizem.
        </h2>
        <div className="flex items-center gap-4 bg-stone-50 border border-stone-100 rounded-2xl px-5 py-4 flex-shrink-0">
          <Star size={28} className="fill-amber-400 text-amber-400" />
          <div>
            <p className="font-primary font-bold text-3xl text-stone-900 leading-none">4.6</p>
            <p className="font-body text-xs text-stone-400 mt-0.5">255 avaliações no Google</p>
          </div>
        </div>
      </div>
    </div>

    <Marquee speed={38} gradient gradientColor="#ffffff" gradientWidth={80} pauseOnHover>
      {reviews.map((review, idx) => (
        <ReviewCard key={idx} review={review} />
      ))}
    </Marquee>
  </section>
);

// =================== LOCATION ===================
const HOURS = [
  { day: 'Segunda', time: '8:00 - 19:30' },
  { day: 'Terça', time: '8:00 - 19:30' },
  { day: 'Quarta', time: '8:00 - 19:30' },
  { day: 'Quinta', time: '8:00 - 19:30' },
  { day: 'Sexta', time: '8:00 - 19:30' },
  { day: 'Sábado', time: '8:00 - 19:30' },
  { day: 'Domingo', time: 'Fechado' },
];

const Location = () => {
  const today = new Date().getDay();
  const dayIndex = today === 0 ? 6 : today - 1;

  return (
    <section
      data-testid="location-section"
      id="localizacao"
      className="py-24 md:py-32 bg-stone-50"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <span className="font-body uppercase text-xs font-bold tracking-[0.2em] text-green-800">Localização</span>
          <h2 className="font-primary font-bold text-3xl md:text-5xl tracking-tight leading-tight text-stone-900 mt-3">
            Como nos encontrar.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#2D6A4F]/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin size={20} className="text-[#2D6A4F]" />
              </div>
              <div>
                <p className="font-body font-semibold text-stone-900 mb-1">Endereço</p>
                <p className="font-body text-stone-500 text-sm leading-relaxed">
                  R. João Batista França e Silva, 948<br />
                  Boa Vista — Ponta Grossa, PR<br />
                  CEP: 84072-000
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#2D6A4F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone size={20} className="text-[#2D6A4F]" />
              </div>
              <div>
                <p className="font-body font-semibold text-stone-900 mb-1">Telefone</p>
                <a
                  href="tel:4232364378"
                  className="font-body text-stone-500 text-sm hover:text-[#2D6A4F] transition-colors duration-200"
                  data-testid="phone-link"
                >
                  (42) 3236-4378
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#2D6A4F]/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <Clock size={20} className="text-[#2D6A4F]" />
              </div>
              <div className="flex-1">
                <p className="font-body font-semibold text-stone-900 mb-4">Horário de Funcionamento</p>
                <div className="space-y-1">
                  {HOURS.map((h, i) => (
                    <div
                      key={h.day}
                      className={`flex justify-between text-sm py-2 px-3 rounded-lg ${
                        i === dayIndex ? 'bg-[#2D6A4F]/10' : ''
                      }`}
                    >
                      <span className={`font-body ${i === dayIndex ? 'text-[#2D6A4F] font-semibold' : 'text-stone-500'}`}>
                        {h.day}
                      </span>
                      <span className={`font-body font-medium ${
                        h.time === 'Fechado'
                          ? 'text-red-400'
                          : i === dayIndex
                          ? 'text-[#2D6A4F] font-semibold'
                          : 'text-stone-700'
                      }`}>
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="location-whatsapp-btn"
              className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20c55d] text-white font-medium px-6 py-4 rounded-2xl transition-colors duration-200 w-full justify-center"
            >
              <MessageCircle size={20} />
              Falar pelo WhatsApp
            </a>
          </div>

          <div
            className="rounded-3xl overflow-hidden border border-stone-200 shadow-sm"
            style={{ minHeight: '480px' }}
            data-testid="map-container"
          >
            <iframe
              title="Localização Agropecuária Alternativa"
              src="https://maps.google.com/maps?q=R.+Jo%C3%A3o+Batista+Fran%C3%A7a+e+Silva%2C+948%2C+Boa+Vista%2C+Ponta+Grossa%2C+PR%2C+Brazil&output=embed"
              width="100%"
              height="100%"
              style={{ minHeight: '480px', border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// =================== FOOTER ===================
const Footer = () => (
  <footer
    data-testid="footer"
    id="contato"
    className="bg-[#2D6A4F] text-white py-16 md:py-20 overflow-hidden"
  >
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 border-b border-white/15 pb-14">
        <div className="space-y-4">
          <h3 className="font-primary font-black text-2xl tracking-tighter">
            Agropecuária<br />Alternativa
          </h3>
          <p className="font-body text-sm text-white/60 leading-relaxed max-w-xs">
            Referência em produtos agropecuários e pet no bairro Boa Vista, Ponta Grossa — PR.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-whatsapp-btn"
            className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-200 mt-2"
          >
            <MessageCircle size={15} />
            WhatsApp
          </a>
        </div>

        <div>
          <p className="font-body uppercase text-xs font-bold tracking-[0.2em] text-white/40 mb-5">Navegação</p>
          <ul className="space-y-2.5">
            {[
              { href: '#inicio', label: 'Início' },
              { href: '#sobre', label: 'Sobre' },
              { href: '#servicos', label: 'Serviços' },
              { href: '#avaliacoes', label: 'Avaliações' },
              { href: '#localizacao', label: 'Localização' },
            ].map(item => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-body text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-body uppercase text-xs font-bold tracking-[0.2em] text-white/40 mb-5">Contato</p>
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <MapPin size={15} className="text-white/40 mt-0.5 flex-shrink-0" />
              <p className="font-body text-sm text-white/60 leading-relaxed">
                R. João Batista França e Silva, 948<br />Boa Vista — Ponta Grossa, PR
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <Phone size={15} className="text-white/40 flex-shrink-0" />
              <a href="tel:4232364378" className="font-body text-sm text-white/60 hover:text-white transition-colors duration-200">
                (42) 3236-4378
              </a>
            </div>
            <div className="flex gap-3 items-center">
              <Clock size={15} className="text-white/40 flex-shrink-0" />
              <p className="font-body text-sm text-white/60">Seg — Sáb: 8h00 às 19h30</p>
            </div>
          </div>
        </div>
      </div>

      <p className="font-body text-xs text-white/30">© 2025 Agropecuária Alternativa. Todos os direitos reservados.</p>

      <div className="mt-10 -mx-6 md:-mx-12">
        <p className="font-primary font-black text-[14vw] leading-none tracking-tighter text-white/[0.07] whitespace-nowrap px-6 md:px-12 select-none">
          Alternativa
        </p>
      </div>
    </div>
  </footer>
);

// =================== FLOATING WHATSAPP ===================
const FloatingWhatsApp = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    data-testid="whatsapp-floating-button"
    className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-[#25D366] hover:bg-[#20c55d] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 whatsapp-pulse"
    aria-label="Contate pelo WhatsApp"
  >
    <MessageCircle size={26} className="text-white" />
  </a>
);

// =================== APP ===================
function App() {
  return (
    <div className="bg-stone-50">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Reviews />
      <Location />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
