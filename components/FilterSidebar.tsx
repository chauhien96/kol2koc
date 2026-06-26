'use client';

import { useState } from 'react';
import { Niche, Platform } from '@/types/kol';
import { NICHE_ICONS, NICHE_LABELS, PLATFORM_ICONS, PLATFORM_LABELS } from '@/lib/constants';

const ALL_PLATFORMS: Platform[] = ['tiktok', 'instagram', 'youtube', 'facebook', 'threads'];
const ALL_NICHES: Niche[] = [
  'beauty',
  'food',
  'gaming',
  'fashion',
  'tech',
  'travel',
  'fitness',
  'parenting',
  'entertainment',
  'lifestyle',
  'education',
  'finance',
];

interface IconFilterButtonProps {
  label: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
  activeClassName: string;
  inactiveClassName: string;
  square?: boolean;
}

function IconFilterButton({
  label,
  icon,
  isActive,
  onClick,
  activeClassName,
  inactiveClassName,
  square = false,
}: IconFilterButtonProps) {
  return (
    <div className="group relative">
      <button
        type="button"
        aria-label={label}
        aria-pressed={isActive}
        onClick={onClick}
        className={`flex items-center justify-center rounded-md border transition ${
          square ? 'aspect-square w-full' : 'h-9 w-9'
        } ${isActive ? activeClassName : inactiveClassName}`}
      >
        <i className={`ti ${icon} text-base`} aria-hidden="true" />
      </button>
      <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded bg-ink-900 px-2 py-1 text-[11px] text-paper opacity-0 transition-opacity group-hover:opacity-100">
        {label}
      </span>
    </div>
  );
}

export default function FilterSidebar() {
  const [activePlatforms, setActivePlatforms] = useState<Set<Platform>>(new Set());
  const [activeNiches, setActiveNiches] = useState<Set<Niche>>(new Set());
  const [activeRating, setActiveRating] = useState<'good' | 'caution' | null>(null);

  function toggle<T>(set: Set<T>, value: T, setter: (s: Set<T>) => void) {
    const next = new Set(set);
    if (next.has(value)) {
      next.delete(value);
    } else {
      next.add(value);
    }
    setter(next);
  }

  return (
    <aside className="w-full md:w-56">
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink-300">Nền tảng</p>
      <div className="mb-6 flex flex-wrap gap-2">
        {ALL_PLATFORMS.map((platform) => (
          <IconFilterButton
            key={platform}
            label={PLATFORM_LABELS[platform]}
            icon={PLATFORM_ICONS[platform]}
            isActive={activePlatforms.has(platform)}
            onClick={() => toggle(activePlatforms, platform, setActivePlatforms)}
            activeClassName="border-ink-900 bg-ink-900 text-paper"
            inactiveClassName="border-ink-100 bg-white text-ink-700 hover:border-ink-300"
          />
        ))}
      </div>

      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink-300">Lĩnh vực</p>
      <div className="mb-6 grid grid-cols-4 gap-2">
        {ALL_NICHES.map((niche) => (
          <IconFilterButton
            key={niche}
            label={NICHE_LABELS[niche]}
            icon={NICHE_ICONS[niche]}
            isActive={activeNiches.has(niche)}
            onClick={() => toggle(activeNiches, niche, setActiveNiches)}
            activeClassName="border-ink-900 bg-ink-900 text-paper"
            inactiveClassName="border-ink-100 bg-white text-ink-700 hover:border-ink-300"
            square
          />
        ))}
      </div>

      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink-300">Follower</p>
      <input
        type="range"
        min={0}
        max={1000}
        step={10}
        defaultValue={200}
        className="mb-6 w-full accent-brand-violet"
        aria-label="Lọc theo số follower"
      />

      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink-300">
        Độ ảnh hưởng thực tế
      </p>
      <div className="flex gap-2">
        <IconFilterButton
          label="Tốt"
          icon="ti-thumb-up"
          isActive={activeRating === 'good'}
          onClick={() => setActiveRating(activeRating === 'good' ? null : 'good')}
          activeClassName="border-good bg-good text-paper"
          inactiveClassName="border-ink-100 bg-white text-good hover:border-ink-300"
        />
        <IconFilterButton
          label="Cần lưu ý"
          icon="ti-thumb-down"
          isActive={activeRating === 'caution'}
          onClick={() => setActiveRating(activeRating === 'caution' ? null : 'caution')}
          activeClassName="border-warn bg-warn text-paper"
          inactiveClassName="border-ink-100 bg-white text-warn hover:border-ink-300"
        />
      </div>
    </aside>
  );
}
