import Image from 'next/image';
import Link from 'next/link';
import FilterSidebar from '@/components/FilterSidebar';
import KolCard from '@/components/KolCard';
import { getAllKols } from '@/lib/data';

export default function HomePage() {
  const allKols = getAllKols();

  return (
    <>
      {/* Hero — nền tối, logo lớn ở giữa, storytelling thương hiệu */}
      <section className="flex flex-col items-center bg-ink-900 px-6 py-16 text-center md:py-24">
        <nav className="mb-10 flex items-center gap-6 text-sm text-ink-300 md:gap-8">
          <Link href="/kol" className="transition hover:text-paper">
            Tổng quan
          </Link>
          <Link href="/#pricing" className="transition hover:text-paper">
            Dashboard
          </Link>
          <Link href="/#about" className="transition hover:text-paper">
            Về chúng tôi
          </Link>
        </nav>

        <Image
          src="/logo/kol2koc-logo.svg"
          alt="Kol2Koc"
          width={160}
          height={106}
          priority
          className="mb-8 h-24 w-auto md:h-28"
        />

        <p className="max-w-xl text-sm leading-[1.8] text-ink-300 md:text-[15px]">
          Mỗi điểm chạm nhỏ từ 1 KOL/KOC khi được kết nối đúng người, đúng thời điểm, sẽ tạo nên làn
          sóng lan tỏa mạnh mẽ. Tại Kol2Koc, chúng tôi kết nối những &quot;lần đập cánh&quot; tinh tế
          đó để biến chiến dịch truyền thông của bạn thành sức mạnh bứt phá.
        </p>
      </section>

      {/* Danh sách KOL — nối liền ngay dưới hero, không phải trang riêng */}
      <main className="bg-paper px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="mb-1 text-2xl font-medium text-ink-900">Tìm influencer phù hợp</h1>
            <p className="text-sm text-ink-500">{allKols.length} hồ sơ đã xác thực số liệu thực tế</p>
            <div className="mt-4 flex max-w-lg gap-2">
              <input
                type="text"
                placeholder="Tìm theo tên, lĩnh vực, từ khoá..."
                className="h-10 flex-1 rounded-md border border-ink-100 bg-white px-4 text-sm outline-none focus:border-brand-violet"
              />
              <button className="rounded-md bg-brand-violet px-5 text-sm font-medium text-paper transition hover:opacity-90">
                Tìm kiếm
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-8 md:flex-row">
            <FilterSidebar />
            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {allKols.map((kol) => (
                <KolCard key={kol.slug} kol={kol} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
