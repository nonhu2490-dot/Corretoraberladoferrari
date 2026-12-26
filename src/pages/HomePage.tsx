import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion } from 'motion/react';
import {
  Search,
  ArrowRight,
  Instagram,
  MapPin,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { LaunchCard } from '../components/LaunchCard';
import { LeadForm } from '../components/LeadForm';
import { SpotlightSurface, VelocityMarquee } from '../components/MotionEffects';
import { McmvSimulatorStudio } from '../components/McmvSimulatorStudio';
import { McmvJourneyAndFaq } from '../components/McmvJourneyAndFaq';
import { updatePageSeo } from '../lib/seo';
import { trackAnalyticsEvent } from '../lib/firestoreService';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { tenantConfig, tenantId, launches, isShowingDemoLaunches, testimonials, loadingPublic } = useAppContext();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroBgRef = useRef<HTMLImageElement | null>(null);

  // Quick Hero Search state
  const [searchCity, setSearchCity] = useState('');
  const [searchStatus, setSearchStatus] = useState('');
  const [searchMaxPrice, setSearchMaxPrice] = useState('');

  // Simulator prefill state
  const [prefillIncome, setPrefillIncome] = useState('');
  const [prefillFgts, setPrefillFgts] = useState('');
  const [prefillNote, setPrefillNote] = useState('');

  useEffect(() => {
    updatePageSeo({
      title: `${tenantConfig.commercialName} — Corretor de Imóveis & Lançamentos`,
      description:
        tenantConfig.bio ||
        'Seleção de lançamentos residenciais e atendimento consultivo por Abelardo Ferrari (@corretor.abelardoferrari).',
      imageUrl: tenantConfig.heroImageUrl,
    });
  }, [tenantConfig]);

  // Lenis + GSAP ScrollTrigger cinematic choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
      });

      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          scale: 1.09,
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  const featuredLaunches = useMemo(() => {
    const featured = launches.filter((l) => l.featured);
    return (featured.length > 0 ? featured : launches).slice(0, 6);
  }, [launches]);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCity.trim()) params.set('local', searchCity.trim());
    if (searchStatus) params.set('status', searchStatus);
    if (searchMaxPrice) params.set('maxPrice', searchMaxPrice);
    const qs = params.toString();
    onNavigate(qs ? `/lancamentos?${qs}` : '/lancamentos');
  };

  const handleApplySimulation = (income: string, fgts: string, note: string) => {
    setPrefillIncome(income);
    setPrefillFgts(fgts);
    setPrefillNote(note);
    document.getElementById('atendimento')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToForm = () => {
    document.getElementById('atendimento')?.scrollIntoView({ behavior: 'smooth' });
  };

  const cleanWa = (tenantConfig.whatsapp || '').replace(/\D/g, '');
  const hasWa = cleanWa.length >= 10;

  return (
    <div ref={rootRef} className="bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* 1. Architectural Cinema Hero */}
      <section className="hero-section relative min-h-[88vh] flex items-end overflow-hidden bg-zinc-950 text-white">
        <img
          ref={heroBgRef}
          src={
            tenantConfig.heroImageUrl ||
            '/src/assets/images/hero_abelardo_residence_1798307482025.jpg'
          }
          alt="Empreendimento residencial contemporâneo ao entardecer"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
        />

        {/* Subtle architectural drafting grid overlay + measured contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07] pointer-events-none bg-[linear-gradient(to_right,rgba(255,255,255,0.28)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.28)_1px,transparent_1px)] bg-[size:64px_64px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/48 to-black/25" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-10 sm:pb-14 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="hero-stagger text-xs sm:text-sm tracking-wide text-white/80">
                {tenantConfig.brokerName} · {tenantConfig.instagramHandle || '@corretor.abelardoferrari'} · Corretor de Imóveis &amp; Lançamentos
              </p>
              <h1 className="hero-stagger font-display text-[clamp(2.35rem,4.6vw,4.15rem)] font-semibold leading-[1.06] tracking-tight headline-balance">
                {tenantConfig.heroTitle}
              </h1>
              <p className="hero-stagger text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                {tenantConfig.heroSubtitle}
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/lancamentos')}
                  className="px-6 py-3 text-sm font-medium bg-white text-zinc-950 rounded-[var(--radius-btn)] hover:bg-white/90 transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Explorar Lançamentos</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {hasWa && (
                  <a
                    href={`https://wa.me/55${cleanWa}?text=${encodeURIComponent(
                      `Olá! Vi o site ${tenantConfig.commercialName} e quero simular um financiamento.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackAnalyticsEvent(
                        tenantId,
                        tenantConfig.ownerUid,
                        'whatsapp_click',
                        'hero_cta',
                      )
                    }
                    className="px-5 py-3 text-sm font-medium border border-white/35 text-white rounded-[var(--radius-btn)] hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    WhatsApp Direto
                  </a>
                )}
              </div>
            </div>

            {/* Quiet Architectural Highlight Frame on Desktop */}
            <div className="hidden lg:flex lg:col-span-4 justify-end hero-stagger">
              <div className="w-full max-w-xs border border-white/15 bg-black/55 backdrop-blur-md rounded-[var(--radius-card)] p-5 space-y-3">
                <div className="text-xs font-medium text-amber-300">
                  Atendimento Consultivo
                </div>
                <div className="text-sm font-medium text-white leading-snug">
                  Planejamento completo de entrada parcelada, FGTS e financiamento habitacional.
                </div>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-xs font-medium text-white/90 hover:text-amber-300 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Abrir Simulador Interativo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Floating Quick Search Dock */}
          <form
            onSubmit={handleQuickSearch}
            className="hero-stagger bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)] rounded-[var(--radius-card)] p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
          >
            <div className="lg:col-span-4">
              <label className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                Cidade ou Bairro
              </label>
              <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                placeholder="Ex.: Centro, Zona Sul..."
                className="w-full px-3 py-2 text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-[var(--radius-btn)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                Fase do Lançamento
              </label>
              <select
                value={searchStatus}
                onChange={(e) => setSearchStatus(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-[var(--radius-btn)] focus:outline-none focus:border-[var(--accent-primary)]"
              >
                <option value="">Todas as fases</option>
                <option value="lancamento">Lançamento</option>
                <option value="em_obras">Em Obras</option>
                <option value="entrega_prevista">Entrega Prevista</option>
                <option value="pronto">Pronto para Morar</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                Valor máximo (R$)
              </label>
              <select
                value={searchMaxPrice}
                onChange={(e) => setSearchMaxPrice(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono-num bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-[var(--radius-btn)] focus:outline-none focus:border-[var(--accent-primary)]"
              >
                <option value="">Qualquer faixa</option>
                <option value="220000">Até R$ 220.000</option>
                <option value="280000">Até R$ 280.000</option>
                <option value="350000">Até R$ 350.000</option>
                <option value="500000">Até R$ 500.000</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full py-2.5 px-4 text-sm font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] rounded-[var(--radius-btn)] hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Filtrar</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Architectural Value Ribbon */}
      <VelocityMarquee
        items={[
          'Lançamentos Residenciais',
          'Entrada Parcelada Durante a Obra',
          'Uso Estratégico do FGTS',
          'Atendimento Consultivo Completo',
          'Atendimento @corretor.abelardoferrari',
        ]}
      />

      {/* 3. Interactive MCMV Planning Studio */}
      <McmvSimulatorStudio
        whatsapp={tenantConfig.whatsapp}
        commercialName={tenantConfig.commercialName}
        onApplyToLeadForm={handleApplySimulation}
        onTrackWhatsapp={() =>
          trackAnalyticsEvent(tenantId, tenantConfig.ownerUid, 'whatsapp_click', 'simulator_cta')
        }
      />

      {/* 4. Featured Launches Catalog */}
      <section className="reveal-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-[var(--accent-primary)]">
              Lançamentos em Destaque
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight headline-balance">
              Empreendimentos selecionados para você sair do aluguel
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/lancamentos')}
            className="text-sm font-medium text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loadingPublic ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-96 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[var(--radius-card)] animate-pulse"
              />
            ))}
          </div>
        ) : featuredLaunches.length > 0 ? (
          <div className="space-y-5">
            {isShowingDemoLaunches && (
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] rounded-[var(--radius-btn)] text-xs text-[var(--text-secondary)]">
                <span>
                  Exibindo 3 imóveis de demonstração · Eles desaparecem automaticamente ao cadastrar o primeiro imóvel real.
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/admin')}
                  className="font-medium text-[var(--accent-primary)] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Acessar painel
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredLaunches.map((launch, idx) => (
              <motion.div
                key={launch.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <LaunchCard
                  launch={launch}
                  whatsapp={tenantConfig.whatsapp}
                  onOpenDetail={(slug) => onNavigate(`/lancamento/${slug}`)}
                  onTrackWhatsapp={(id) =>
                    trackAnalyticsEvent(tenantId, tenantConfig.ownerUid, 'whatsapp_click', id)
                  }
                />
              </motion.div>
            ))}
            </div>
          </div>
        ) : (
          <SpotlightSurface className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[var(--radius-card)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 grid grid-cols-2 gap-1 bg-[var(--bg-subtle)] min-h-[300px]">
                <img
                  src="/src/assets/images/interior_ape_decorado_1795725924662.jpg"
                  alt="Apartamento decorado de lançamento residencial"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/src/assets/images/lazer_condominio_piscina_1795725925027.jpg"
                  alt="Condomínio clube com área de lazer"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center space-y-5">
                <div className="text-xs font-medium text-[var(--accent-primary)]">
                  Vitrine Autêntica em Preparação
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold headline-balance">
                  Nenhum lançamento publicado ainda
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Para manter a credibilidade absoluta do atendimento, não exibimos empreendimentos fictícios. Acesse o Painel Administrativo para subir fotos reais, gerar descrições com IA e publicar seus lançamentos.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/admin')}
                    className="px-5 py-2.5 text-sm font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] rounded-[var(--radius-btn)] hover:opacity-90 cursor-pointer"
                  >
                    Cadastrar Primeiro Lançamento
                  </button>
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="px-5 py-2.5 text-sm font-medium border border-[var(--border-hairline)] rounded-[var(--radius-btn)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                  >
                    Solicitar Atendimento
                  </button>
                </div>
              </div>
            </div>
          </SpotlightSurface>
        )}
      </section>

      {/* 5. Interactive 4-Step Journey + FAQ Accordion */}
      <McmvJourneyAndFaq onScrollToForm={scrollToForm} />

      {/* 7. Broker Presentation (@corretor.abelardoferrari) */}
      <section className="reveal-section border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="w-full max-w-[460px] aspect-[755/800] rounded-[var(--radius-card)] overflow-hidden bg-[#161513] border border-[var(--border-hairline)] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.32)]">
              <img
                src={
                  tenantConfig.brokerPhotoUrl &&
                  tenantConfig.brokerPhotoUrl !== '/src/assets/images/corretora_editorial_bg_1795725925535.jpg' &&
                  tenantConfig.brokerPhotoUrl !== '/corretora-dilciane.png' &&
                  tenantConfig.brokerPhotoUrl !== '/corretor-abelardo.jpg'
                    ? tenantConfig.brokerPhotoUrl
                    : '/corretor-abelardo.png'
                }
                alt={tenantConfig.brokerName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain block"
              />
            </div>
            <p className="mt-3 text-xs text-[var(--text-secondary)]">
              {tenantConfig.brokerName} · Atendimento consultivo {tenantConfig.instagramHandle || '@corretor.abelardoferrari'}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-2.5 border-b border-[var(--border-hairline)] pb-6">
              <div className="text-xs font-medium text-[var(--accent-primary)]">
                Corretor Responsável
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight headline-balance">
                {tenantConfig.brokerName}
              </h2>
              <div className="text-sm text-[var(--text-secondary)] flex flex-wrap items-center gap-2">
                <span className="font-medium text-[var(--text-primary)]">
                  {tenantConfig.instagramHandle || '@corretor.abelardoferrari'}
                </span>
                {tenantConfig.creci && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>CRECI {tenantConfig.creci}</span>
                  </>
                )}
                {tenantConfig.city && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {tenantConfig.city}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-base sm:text-lg font-medium text-[var(--text-primary)] leading-relaxed">
                {tenantConfig.bio}
              </p>
              {tenantConfig.story && (
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {tenantConfig.story}
                </p>
              )}
            </div>

            {/* 3-Column Consultation Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <SpotlightSurface className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] rounded-[var(--radius-card)]">
                <div className="space-y-1.5">
                  <div className="font-mono-num text-xs font-semibold text-[var(--accent-primary)]">
                    01. Análise de Crédito & FGTS
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Verificação de capacidade de financiamento, condições bancárias e uso estratégico do FGTS.
                  </p>
                </div>
              </SpotlightSurface>

              <SpotlightSurface className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] rounded-[var(--radius-card)]">
                <div className="space-y-1.5">
                  <div className="font-mono-num text-xs font-semibold text-[var(--accent-primary)]">
                    02. Entrada Flexível
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Seleção de lançamentos com parcelamento planejado durante o cronograma da obra.
                  </p>
                </div>
              </SpotlightSurface>

              <SpotlightSurface className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] rounded-[var(--radius-card)]">
                <div className="space-y-1.5">
                  <div className="font-mono-num text-xs font-semibold text-[var(--accent-primary)]">
                    03. Segurança Jurídica
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Acompanhamento transparente em documentação, contrato e entrega das chaves.
                  </p>
                </div>
              </SpotlightSurface>
            </div>

            {tenantConfig.regions && (
              <div className="pt-3 border-t border-[var(--border-hairline)] text-sm">
                <span className="font-medium text-[var(--text-primary)]">Regiões atendidas: </span>
                <span className="text-[var(--text-secondary)]">{tenantConfig.regions}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={scrollToForm}
                className="px-6 py-2.5 text-sm font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] rounded-[var(--radius-btn)] hover:opacity-90 transition-opacity inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Agendar Atendimento</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/sobre')}
                className="px-5 py-2.5 text-sm font-medium border border-[var(--border-hairline)] rounded-[var(--radius-btn)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
              >
                Conhecer Trajetória
              </button>

              {tenantConfig.instagramUrl && (
                <a
                  href={tenantConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-sm font-medium bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-[var(--radius-btn)] hover:bg-[var(--bg-subtle)] inline-flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{tenantConfig.instagramHandle || '@corretor.abelardoferrari'}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Real Testimonials (only rendered when published in Firestore) */}
      {testimonials.length > 0 && (
        <section className="reveal-section border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
            <div className="space-y-1">
              <div className="text-xs font-medium text-[var(--accent-primary)]">
                Histórias Reais
              </div>
              <h2 className="font-display text-3xl font-semibold">
                Clientes atendidos
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <SpotlightSurface
                  key={t.id}
                  className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[var(--radius-card)] flex flex-col justify-between gap-4"
                >
                  <blockquote className="flex flex-col justify-between gap-4 h-full">
                    <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                      “{t.quote}”
                    </p>
                    <footer className="text-xs text-[var(--text-secondary)]">
                      <div className="font-semibold text-[var(--text-primary)]">
                        {t.clientName}
                      </div>
                      {t.context && <div>{t.context}</div>}
                    </footer>
                  </blockquote>
                </SpotlightSurface>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Lead Capture / Simulação */}
      <section
        id="atendimento"
        className="reveal-section border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-medium text-[var(--accent-primary)]">
              Atendimento Personalizado
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight headline-balance">
              Solicite sua simulação ou agende uma visita
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Informe sua faixa de renda e disponibilidade de FGTS para receber opções de lançamentos compatíveis com o seu momento.
            </p>
          </div>

          <SpotlightSurface className="lg:col-span-7 p-6 sm:p-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[var(--radius-card)]">
            <LeadForm
              key={`${prefillIncome}-${prefillFgts}-${prefillNote}`}
              defaultIncome={prefillIncome}
              defaultFgts={prefillFgts}
              defaultMessage={prefillNote}
              ctaLabel="Solicitar Simulação Gratuita"
            />
          </SpotlightSurface>
        </div>
      </section>
    </div>
  );
};
