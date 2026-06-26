import { Niche, Platform } from '@/types/kol';

export const PLATFORM_LABELS: Record<Platform, string> = {
  tiktok: 'TikTok',
  instagram: 'Instagram',
  youtube: 'YouTube',
  facebook: 'Facebook',
  threads: 'Threads',
};

export const PLATFORM_ICONS: Record<Platform, string> = {
  tiktok: 'ti-brand-tiktok',
  instagram: 'ti-brand-instagram',
  youtube: 'ti-brand-youtube',
  facebook: 'ti-brand-facebook',
  threads: 'ti-brand-threads',
};

export const NICHE_LABELS: Record<Niche, string> = {
  beauty: 'Beauty',
  food: 'Food',
  gaming: 'Gaming',
  fashion: 'Fashion',
  tech: 'Tech',
  travel: 'Travel',
  fitness: 'Fitness',
  parenting: 'Mẹ & bé',
  entertainment: 'Giải trí',
  lifestyle: 'Lifestyle',
  education: 'Giáo dục',
  finance: 'Tài chính',
};

export const NICHE_ICONS: Record<Niche, string> = {
  beauty: 'ti-sparkles',
  food: 'ti-soup',
  gaming: 'ti-device-gamepad-2',
  fashion: 'ti-shirt',
  tech: 'ti-cpu',
  travel: 'ti-plane',
  fitness: 'ti-barbell',
  parenting: 'ti-baby-carriage',
  entertainment: 'ti-movie',
  lifestyle: 'ti-coffee',
  education: 'ti-school',
  finance: 'ti-coin',
};

export function formatVnd(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}

export function formatFollowers(count: number): string {
  if (count >= 1000) {
    const k = count / 1000;
    return (Number.isInteger(k) ? k : k.toFixed(0)) + 'k';
  }
  return String(count);
}
