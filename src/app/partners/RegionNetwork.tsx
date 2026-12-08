import { motion, useReducedMotion } from 'motion/react';

type MarketStatus = 'live' | 'next' | 'open';

interface Market {
  name: string;
  x: number;
  y: number;
  status: MarketStatus;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'middle' | 'end';
}

const HUB = { x: 185, y: 309 };

export const MARKETS: Market[] = [
  { name: 'Singapore', x: 185, y: 309, status: 'live', labelX: 201, labelY: 314, anchor: 'start' },
  { name: 'Philippines', x: 426, y: 124, status: 'next', labelX: 426, labelY: 154, anchor: 'middle' },
  { name: 'Malaysia', x: 156, y: 285, status: 'open', labelX: 142, labelY: 280, anchor: 'end' },
  { name: 'Thailand', x: 139, y: 135, status: 'open', labelX: 139, labelY: 117, anchor: 'middle' },
  { name: 'Vietnam', x: 226, y: 177, status: 'open', labelX: 240, labelY: 182, anchor: 'start' },
  { name: 'Indonesia', x: 227, y: 415, status: 'open', labelX: 241, labelY: 420, anchor: 'start' },
];

const STATUS_LABEL: Record<MarketStatus, string> = {
  live: 'Live',
  next: 'Next',
  open: 'Open for partners',
};

function arcPath(target: Market): string {
  const cx = (HUB.x + target.x) / 2;
  const cy = (HUB.y + target.y) / 2 - 60;
  return `M ${HUB.x} ${HUB.y} Q ${cx} ${cy} ${target.x} ${target.y}`;
}

function mapLabel(): string {
  return `NICHEmash markets: ${MARKETS.map((m) => `${m.name} ${STATUS_LABEL[m.status].toLowerCase()}`).join(', ')}.`;
}

export function RegionNetwork() {
  const reduceMotion = useReducedMotion();
  const targets = MARKETS.filter((m) => m.status !== 'live');

  return (
    <figure className="mx-auto w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm md:p-6">
      <svg viewBox="0 0 480 440" role="img" aria-label={mapLabel()} className="h-auto w-full">
        <defs>
          <pattern id="partner-map-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.12)" />
          </pattern>
        </defs>
        <rect width="480" height="440" fill="url(#partner-map-dots)" rx="16" />

        {targets.map((market, index) => (
          <motion.path
            key={`arc-${market.name}`}
            d={arcPath(market)}
            fill="none"
            stroke={market.status === 'next' ? '#5fc4d4' : 'rgba(255,255,255,0.3)'}
            strokeWidth={market.status === 'next' ? 2 : 1.25}
            strokeDasharray={market.status === 'next' ? undefined : '4 6'}
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 + index * 0.15, ease: 'easeOut' }}
          />
        ))}

        {MARKETS.map((market) => (
          <g key={market.name}>
            {market.status !== 'open' && !reduceMotion && (
              <motion.circle
                cx={market.x}
                cy={market.y}
                fill="none"
                stroke={market.status === 'live' ? '#D4AF37' : '#5fc4d4'}
                strokeWidth={2}
                initial={{ r: 8, opacity: 0.7 }}
                animate={{ r: 26, opacity: 0 }}
                transition={{ duration: market.status === 'live' ? 2 : 2.6, repeat: Infinity, ease: 'easeOut' }}
              />
            )}
            <circle
              cx={market.x}
              cy={market.y}
              r={market.status === 'open' ? 5 : 8}
              fill={market.status === 'live' ? '#D4AF37' : market.status === 'next' ? '#5fc4d4' : 'rgba(255,255,255,0.55)'}
            />
            <text
              x={market.labelX}
              y={market.labelY}
              textAnchor={market.anchor}
              fill="rgba(255,255,255,0.9)"
              fontSize="13"
              fontWeight="600"
            >
              {market.name}
            </text>
          </g>
        ))}
      </svg>

      <figcaption className="mt-4 space-y-3">
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-white/80">
          <li className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D4AF37]" />
            Live
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#5fc4d4]" />
            Next
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/55" />
            Open for partners
          </li>
        </ul>
        <p className="text-center text-sm text-white/60">
          Starting in Southeast Asia. Open to partners worldwide.
        </p>
      </figcaption>
    </figure>
  );
}
