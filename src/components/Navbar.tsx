import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { trackAnalyticsEvent } from '../lib/firestoreService';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const { tenantConfig, tenantId } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  const cleanWhatsapp = (tenantConfig.whatsapp || '').replace(/\D/g, '');
  const hasWhatsapp = cleanWhatsapp.length >= 10;

  const handlePrimaryAction = () => {
    if (hasWhatsapp) {
      trackAnalyticsEvent(
        tenantId,
        tenantConfig.ownerUid,
        'whatsapp_click',
        'navbar_cta',
      );
      const msg = encodeURIComponent(
        `Olá! Vim pelo site ${tenantConfig.commercialName} e gostaria de informações sobre os lançamentos imobiliários.`,
      );
      window.open(`https://wa.me/55${cleanWhatsapp}?text=${msg}`, '_blank', 'noopener,noreferrer');
    } else {
      onNavigate('/#atendimento');
    }
  };

  const navItems = [
    { label: 'Início', path: '/' },
    { label: 'Lançamentos', path: '/lancamentos' },
    { label: 'Simulador', path: '/#simulador' },
    { label: 'Sobre', path: '/sobre' },
    { label: 'Painel', path: '/admin' },
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Single brand element with transparent architectural monogram */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          aria-label={tenantConfig.commercialName || 'Abelardo Ferrari — Imóveis & Lançamentos'}
          className="flex items-center shrink-0 bg-transparent hover:opacity-85 transition-opacity cursor-pointer"
        >
          <BrandLogo
            customLogoUrl={tenantConfig.logoUrl}
            commercialName={tenantConfig.commercialName}
            subtitle="Imóveis & Lançamentos"
            size="md"
          />
        </button>

        {/* Zone 2: Clean single-line text links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-secondary)]">
          {navItems.map((item) => {
            const active =
              item.path === '/'
                ? currentPath === '/'
                : !item.path.includes('#') && currentPath.startsWith(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer border-b ${
                  active
                    ? 'text-[var(--text-primary)] border-[var(--accent-primary)]'
                    : 'border-transparent hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="px-4 py-2 text-xs font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] rounded-[var(--radius-btn)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            {hasWhatsapp ? 'Falar no WhatsApp' : 'Solicitar Simulação'}
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-[var(--text-primary)] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => handleNav(item.path)}
              className="block w-full text-left py-2.5 text-sm font-medium text-[var(--text-primary)] border-b border-[var(--border-hairline)] last:border-b-0"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              handlePrimaryAction();
            }}
            className="w-full mt-3 py-2.5 px-4 text-sm font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] rounded-[var(--radius-btn)]"
          >
            {hasWhatsapp ? 'Falar no WhatsApp' : 'Solicitar Simulação'}
          </button>
        </div>
      )}
    </header>
  );
};
