import Link from 'next/link';
import { Kol } from '@/types/kol';
import { NICHE_LABELS, PLATFORM_LABELS, formatFollowers, formatVnd } from '@/lib/constants';

interface KolCardProps {
  kol: Kol;
}

const ratingDisplay = {
  good: { icon: 'ti-thumb-up', label: 'Tốt', className: 'text-good' },
  neutral: { icon: 'ti-minus', label: 'Trung bình', className: 'text-ink-500' },
  caution: { icon: 'ti-thumb-down', label: 'Cần lưu ý', className: 'text-warn' },
};

export default function KolCard({ kol }: KolCardProps) {
  const rating = ratingDisplay[kol.influenceReview.rating];

  return (
    <Link
      href={`/kol/${kol.slug}`}
      className="block rounded-lg border border-ink-100 bg-white p-4 transition hover:border-ink-300"
    >
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-ink-100 text-sm font-medium text-ink-700">
          {kol.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink-900">{kol.name}</p>
          <p className="text-xs text-ink-500">
            {NICHE_LABELS[kol.niche]} · {PLATFORM_LABELS[kol.platform]}
          </p>
        </div>
      </div>
      <div className="mb-3 flex gap-3 text-xs text-ink-500">
        <span className="flex items-center gap-1">
          <i className="ti ti-users text-sm" aria-hidden="true" />
          {formatFollowers(kol.followers)}
        </span>
        <span className="flex items-center gap-1">
          <i className="ti ti-chart-bar text-sm" aria-hidden="true" />
          {kol.engagementRate}%
        </span>
        <span className={`flex items-center gap-1 ${rating.className}`}>
          <i className={`ti ${rating.icon} text-sm`} aria-hidden="true" />
          {rating.label}
        </span>
      </div>
      <p className="text-sm font-medium text-ink-900">Từ {formatVnd(kol.startingPrice)}</p>
    </Link>
  );
}
