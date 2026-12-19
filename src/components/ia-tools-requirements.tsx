'use client';

import { useEffect, useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Cpu,
  Globe,
  HardDrive,
  Laptop,
  Mail,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  IA_COUNTRY_TOOL_PRICING,
  IA_NO_PRO_EDITOR_NOTICE,
  IA_REQUIRED_TOOLS,
  type IaCountryToolPricing,
} from '@/lib/ia-curriculum';
import { useRegional } from '@/components/regional-context';
import { cn } from '@/lib/utils';

const toolIcons = {
  'google-account': Mail,
  computer: Laptop,
  mobile: Smartphone,
  antigravity: Bot,
  'google-ai-pro': HardDrive,
  'claude-ai': Sparkles,
  'other-tools': Cpu,
} as const;

const badgeStyles: Record<string, string> = {
  Necesario: 'bg-primary/20 text-primary border-primary/40',
  Gratuito: 'bg-emerald-500 text-black border-emerald-400',
  Opcional: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  'Modo gratuito': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
};

export function IaToolsRequirementsSection({ className }: { className?: string }) {
  const { countryCode } = useRegional();
  const [selectedCode, setSelectedCode] = useState<IaCountryToolPricing['code']>('CO');

  useEffect(() => {
    if (!countryCode) return;
    const match = IA_COUNTRY_TOOL_PRICING.find((c) => c.code === countryCode);
    if (match) {
      setSelectedCode(match.code);
    }
  }, [countryCode]);

  const selectedCountry =
    IA_COUNTRY_TOOL_PRICING.find((c) => c.code === selectedCode) ?? IA_COUNTRY_TOOL_PRICING[0];
  const usdReference =
    IA_COUNTRY_TOOL_PRICING.find((c) => c.code === 'US') ?? IA_COUNTRY_TOOL_PRICING[1];

  return (
    <section
      id="herramientas"
      className={cn('scroll-mt-24 space-y-8', className)}
    >
      {/* Encabezado */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <Badge className="bg-primary/20 text-primary border border-primary/35 font-black uppercase tracking-widest text-[10px] px-3.5 py-1">
          HERRAMIENTAS NECESARIAS Y OPCIONALES
        </Badge>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter text-white">
          ¿Qué herramientas necesitas para el curso?
        </h2>
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-200 leading-relaxed">
          {IA_NO_PRO_EDITOR_NOTICE}.
        </div>
      </div>

      {/* Lista específica de los 7 puntos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {IA_REQUIRED_TOOLS.map((tool) => {
          const Icon = toolIcons[tool.id];
          const isLastFullWidth = tool.id === 'other-tools';
          return (
            <Card
              key={tool.id}
              className={cn(
                'rounded-2xl border border-white/10 bg-[#070d1d] p-5 space-y-3 flex flex-col justify-between',
                isLastFullWidth && 'md:col-span-2 border-emerald-500/30 bg-emerald-500/[0.04]'
              )}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="h-8 w-8 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] font-black uppercase tracking-widest text-gray-400">
                      Paso {tool.order}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      'font-black uppercase text-[10px] tracking-wider',
                      badgeStyles[tool.requirementType] || 'border-white/20 text-gray-200'
                    )}
                  >
                    {tool.requirementType}
                  </Badge>
                </div>

                <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                  {tool.name}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {tool.summary}
                </p>
              </div>

              <ul className="space-y-1.5 pt-1 border-t border-white/5">
                {tool.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-emerald-200/95 font-medium"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>

      {/* Precios promocionales por país y en dólares para cuentas opcionales */}
      <Card className="rounded-3xl border border-primary/35 bg-gradient-to-br from-[#081329] via-[#070d1d] to-[#040915] p-5 sm:p-7 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest">
              <Globe className="h-4 w-4" />
              <span>Cuentas Opcionales · Precios Promocionales por País y en USD</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white">
              Google AI Pro (1 mes promo) y Claude AI (valor más barato)
            </h3>
            <p className="text-xs text-gray-400">
              Ninguna de estas dos cuentas es obligatoria. Las demás herramientas del curso son 100% gratuitas.
            </p>
          </div>
        </div>

        {/* Selector rápido de país */}
        <div className="flex flex-wrap gap-2">
          {IA_COUNTRY_TOOL_PRICING.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setSelectedCode(item.code)}
              className={cn(
                'px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer',
                selectedCode === item.code
                  ? 'bg-primary text-white border-primary shadow-lg'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10'
              )}
            >
              {item.country}
            </button>
          ))}
        </div>

        {/* Tarjetas del país seleccionado + referencia USD */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-sky-400/35 bg-sky-500/[0.07] p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-sky-300">
                Google AI Pro (Antigravity Pro · 5 TB Drive)
              </span>
              <Badge className="bg-sky-500/20 text-sky-200 border border-sky-400/40 text-[10px]">
                {selectedCountry.country}
              </Badge>
            </div>
            <p className="text-base sm:text-lg font-black text-white">
              1 mes con promoción del primer mes: {selectedCountry.googleAiProFirstMonth}
            </p>
            {selectedCountry.code !== 'US' && (
              <p className="text-xs font-semibold text-sky-200">
                Referencia en dólares: {usdReference.googleAiProFirstMonth} (regular {usdReference.googleAiProRegular})
              </p>
            )}
            <p className="text-xs text-gray-300 leading-relaxed">
              Precio regular en {selectedCountry.country}: {selectedCountry.googleAiProRegular}. Incluye también el{' '}
              <strong className="text-white">plan Pro de Google Antigravity</strong>, más créditos en{' '}
              <strong className="text-white">Google Flow</strong>,{' '}
              <strong className="text-white">acceso ilimitado a Nano Banana</strong> y{' '}
              <strong className="text-white">5 TB de almacenamiento en Google Drive</strong>.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-400/35 bg-amber-500/[0.07] p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                Claude AI / Claude Pro (Opcional · No obligatorio)
              </span>
              <Badge className="bg-amber-500/20 text-amber-200 border border-amber-400/40 text-[10px]">
                {selectedCountry.country}
              </Badge>
            </div>
            <p className="text-base sm:text-lg font-black text-white">
              Valor más barato con descuento: {selectedCountry.claudeAiCheapest}
            </p>
            {selectedCountry.code !== 'US' && (
              <p className="text-xs font-semibold text-amber-200">
                Referencia oficial en dólares: {usdReference.claudeAiCheapest} · Mensual: {usdReference.claudeAiMonthly}
              </p>
            )}
            <p className="text-xs text-gray-300 leading-relaxed">
              Plan mensual (1 mes) en {selectedCountry.country}: {selectedCountry.claudeAiMonthly}. Anthropic no maneja cupones públicos de primer mes; el mayor descuento vigente es el plan anual (~17% dto.) o usar Claude AI en su{' '}
              <strong className="text-white">plan gratuito</strong>.
            </p>
          </div>
        </div>

        {/* Tabla resumen para todos los países */}
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/[0.05] text-gray-300 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="px-3.5 py-2.5">País / Moneda</th>
                <th className="px-3.5 py-2.5">Google AI Pro (1 mes promo)</th>
                <th className="px-3.5 py-2.5">Claude AI (más barato c/ dto.)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-gray-200">
              {IA_COUNTRY_TOOL_PRICING.map((row) => (
                <tr
                  key={row.code}
                  className={cn(
                    'transition-colors',
                    row.code === selectedCode ? 'bg-primary/15' : 'hover:bg-white/[0.03]'
                  )}
                >
                  <td className="px-3.5 py-2.5 font-bold text-white whitespace-nowrap">
                    {row.country}
                  </td>
                  <td className="px-3.5 py-2.5">{row.googleAiProFirstMonth}</td>
                  <td className="px-3.5 py-2.5">{row.claudeAiCheapest}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </section>
  );
}
