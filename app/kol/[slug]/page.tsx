import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import { getAllKols, getKolBySlug } from '@/lib/data';
import { NICHE_LABELS, PLATFORM_LABELS, formatFollowers, formatVnd } from '@/lib/constants';

interface KolDetailPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllKols().map((kol) => ({ slug: kol.slug }));
}

export function generateMetadata({ params }: KolDetailPageProps): Metadata {
  const kol = getKolBySlug(params.slug);
  if (!kol) return {};

  const title = `${kol.name} — ${NICHE_LABELS[kol.niche]} influencer`;
  const description = `${kol.name}, ${formatFollowers(kol.followers)} follower trên ${
    PLATFORM_LABELS[kol.platform]
  }, tỉ lệ tương tác ${kol.engagementRate}%. ${kol.bio}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'profile',
    },
  };
}

const ratingDisplay = {
  good: { icon: 'ti-thumb-up', label: 'Tốt', className: 'text-good' },
  neutral: { icon: 'ti-minus', label: 'Trung bình', className: 'text-ink-500' },
  caution: { icon: 'ti-thumb-down', label: 'Cần lưu ý', className: 'text-warn' },
};

export default function KolDetailPage({ params }: KolDetailPageProps) {
  const kol = getKolBySlug(params.slug);
  if (!kol) notFound();

  const rating = ratingDisplay[kol.influenceReview.rating];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: kol.name,
    jobTitle: `${NICHE_LABELS[kol.niche]} influencer`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: kol.location,
      addressCountry: 'VN',
    },
    description: kol.bio,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <a
          href="/"
          className="mb-6 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900"
        >
          <i className="ti ti-arrow-left text-sm" aria-hidden="true" />
          Danh sách
        </a>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[2fr_1fr]">
          <div>
            <div className="mb-4 flex gap-4">
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-ink-100 text-lg font-medium text-ink-700">
                {kol.initials}
              </div>
              <div>
                <h1 className="text-xl font-medium text-ink-900">{kol.name}</h1>
                <p className="mb-2 text-sm text-ink-500">
                  {NICHE_LABELS[kol.niche]} creator · {kol.location}
                </p>
                <div className="flex gap-2">
                  <span className="rounded-md bg-ink-100 px-2.5 py-1 text-xs text-ink-700">
                    {PLATFORM_LABELS[kol.platform]}
                  </span>
                  {kol.verified && (
                    <span className="flex items-center gap-1 rounded-md bg-good/10 px-2.5 py-1 text-xs text-good">
                      <i className="ti ti-check text-xs" aria-hidden="true" />
                      Đã xác thực
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mb-6 grid grid-cols-3 gap-3">
              <div className="rounded-md bg-ink-100/60 p-4">
                <p className="mb-1 text-xs text-ink-500">Follower</p>
                <p className="text-xl font-medium text-ink-900">{formatFollowers(kol.followers)}</p>
              </div>
              <div className="rounded-md bg-ink-100/60 p-4">
                <p className="mb-1 text-xs text-ink-500">Engagement</p>
                <p className="text-xl font-medium text-ink-900">{kol.engagementRate}%</p>
              </div>
              <div className="rounded-md bg-ink-100/60 p-4">
                <p className="mb-1 text-xs text-ink-500">View TB/video</p>
                <p className="text-xl font-medium text-ink-900">{formatFollowers(kol.avgViews)}</p>
              </div>
            </div>

            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-500">
              Đánh giá thực tế về độ ảnh hưởng
            </p>
            <div className="mb-6 rounded-md border border-ink-100 p-4">
              <div className={`mb-2 flex items-center gap-2 ${rating.className}`}>
                <i className={`ti ${rating.icon} text-base`} aria-hidden="true" />
                <span className="text-sm font-medium">{rating.label}</span>
              </div>
              <p className="text-sm leading-relaxed text-ink-500">{kol.influenceReview.summary}</p>
            </div>

            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-500">
              Giới thiệu
            </p>
            <p className="mb-6 text-sm leading-relaxed text-ink-900">{kol.bio}</p>

            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-500">
              Case study trước đó
            </p>
            <div className="flex flex-col gap-2">
              {kol.caseStudies.map((cs) => (
                <div
                  key={cs.title}
                  className="flex items-center justify-between rounded-md border border-ink-100 px-4 py-3"
                >
                  <span className="text-sm text-ink-900">{cs.title}</span>
                  <span className="text-xs text-ink-500">{cs.views}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-fit rounded-lg border border-ink-100 bg-white p-5">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink-500">
              Bảng giá dịch vụ
            </p>
            {kol.prices.map((item, i) => (
              <div
                key={item.label}
                className={`flex justify-between py-2.5 text-sm ${
                  i < kol.prices.length - 1 ? 'border-b border-ink-100' : 'mb-4'
                }`}
              >
                <span className="text-ink-900">{item.label}</span>
                <span className="font-medium text-ink-900">{formatVnd(item.price)}</span>
              </div>
            ))}
            <button className="mb-2 w-full rounded-md bg-gradient-to-r from-brand-blue via-brand-violet to-brand-pink py-2.5 text-sm font-medium text-paper transition hover:opacity-90">
              Gửi yêu cầu booking
            </button>
            <button className="flex w-full items-center justify-center gap-2 rounded-md border border-ink-100 py-2.5 text-sm text-ink-700 transition hover:bg-ink-100/50">
              <i className="ti ti-headset text-base" aria-hidden="true" />
              Tư vấn miễn phí
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
