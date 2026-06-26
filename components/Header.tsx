import Link from 'next/link';
import Logo from './Logo';

export default function Header() {
  return (
    <header className="border-b border-ink-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-ink-500 md:flex">
          <Link href="/kol" className="hover:text-ink-900">
            Tổng quan
          </Link>
          <Link href="/#pricing" className="hover:text-ink-900">
            Dashboard
          </Link>
          <Link href="/#about" className="hover:text-ink-900">
            Về chúng tôi
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-ink-100 px-4 py-2 text-sm text-ink-700 transition hover:bg-ink-100/50">
            Đăng nhập
          </button>
          <button className="rounded-md bg-ink-900 px-4 py-2 text-sm font-medium text-paper transition hover:bg-ink-700">
            Bắt đầu
          </button>
        </div>
      </div>
    </header>
  );
}
