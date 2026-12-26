import React, { useEffect } from 'react';
import { Instagram, MapPin } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { LeadForm } from '../components/LeadForm';
import { SpotlightSurface } from '../components/MotionEffects';
import { updatePageSeo } from '../lib/seo';

export const AboutPage: React.FC = () => {
  const { tenantConfig } = useAppContext();

  useEffect(() => {
    updatePageSeo({
      title: `Sobre ${tenantConfig.brokerName} — ${tenantConfig.commercialName}`,
      description:
        tenantConfig.bio ||
        'Especialista em lançamentos imobiliários e atendimento consultivo.',
    });
  }, [tenantConfig]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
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
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-medium text-[var(--accent-primary)]">
              Perfil Profissional
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              {tenantConfig.brokerName}
            </h1>
            <div className="text-sm text-[var(--text-secondary)] flex flex-wrap items-center gap-2">
              <span>{tenantConfig.instagramHandle || '@corretor.abelardoferrari'}</span>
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

          <p className="text-lg text-[var(--text-primary)] leading-relaxed">
            {tenantConfig.bio}
          </p>

          {tenantConfig.story && (
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
              {tenantConfig.story}
            </p>
          )}

          {tenantConfig.regions && (
            <div className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[var(--radius-card)] text-sm">
              <span className="font-semibold">Regiões de atuação: </span>
              <span className="text-[var(--text-secondary)]">{tenantConfig.regions}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {tenantConfig.instagramUrl && (
              <a
                href={tenantConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-sm font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] rounded-[var(--radius-btn)] inline-flex items-center gap-2 hover:opacity-90"
              >
                <Instagram className="w-4 h-4" />
                <span>Acompanhar {tenantConfig.instagramHandle || '@corretor.abelardoferrari'}</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="font-display text-3xl font-semibold">
            Fale diretamente com {tenantConfig.brokerName}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Envie suas dúvidas sobre financiamento bancário, uso do FGTS ou agende um atendimento consultivo para conhecer lançamentos adequados ao seu orçamento.
          </p>
        </div>
        <SpotlightSurface className="lg:col-span-7 p-6 sm:p-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[var(--radius-card)]">
          <LeadForm ctaLabel="Enviar Mensagem" sourcePath="/sobre" />
        </SpotlightSurface>
      </section>
    </div>
  );
};
