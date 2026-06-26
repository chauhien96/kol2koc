# Kol2Koc

Nền tảng booking KOL/Influencer — xây bằng Next.js 14 (App Router), TypeScript, Tailwind CSS.

## Tính năng đã có trong bản demo này

- Trang chủ (`/`) — hero tìm kiếm + influencer nổi bật
- Trang danh sách KOL (`/kol`) — filter dạng icon (nền tảng, lĩnh vực, follower, độ ảnh hưởng)
- Trang chi tiết hồ sơ KOL (`/kol/[slug]`) — số liệu, đánh giá độ ảnh hưởng, bảng giá, nút booking
- SSR/SSG: trang chi tiết dùng `generateStaticParams` để render tĩnh tại build time
- SEO: metadata động theo từng trang (`generateMetadata`), JSON-LD schema cho hồ sơ KOL, `sitemap.ts` và `robots.ts` tự sinh
- Logo Kol2Koc dùng file SVG gốc (`public/logo/kol2koc-logo.svg`)

## Cài đặt & chạy thử

Yêu cầu Node.js 18.17 trở lên.

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Build production

```bash
npm run build
npm run start
```

## Cấu trúc thư mục

```
app/
  layout.tsx          # Root layout, metadata mặc định, font
  page.tsx             # Trang chủ
  globals.css          # Tailwind + Tabler icon font
  sitemap.ts           # Sitemap động
  robots.ts            # Robots.txt động
  kol/
    page.tsx           # Trang danh sách KOL
    [slug]/page.tsx     # Trang chi tiết hồ sơ KOL
components/
  Header.tsx
  Logo.tsx
  KolCard.tsx
  FilterSidebar.tsx     # Client component (filter tương tác)
lib/
  data.ts               # Dữ liệu mẫu KOL — THAY BẰNG DATABASE/API THẬT
  constants.ts           # Label, icon, hàm format tiền/follower
types/
  kol.ts                 # Type definitions
public/
  logo/kol2koc-logo.svg   # Logo gốc
```

## Việc cần làm tiếp (gợi ý)

1. **Database thật**: thay `lib/data.ts` bằng kết nối Postgres/Supabase/MongoDB. Giữ nguyên các hàm `getAllKols()` và `getKolBySlug()` để không phải sửa lại component.
2. **Filter hoạt động thật**: `FilterSidebar` hiện chỉ lưu state UI, chưa lọc dữ liệu thực — cần nối state filter với query API hoặc URL search params (`useSearchParams`) để filter ảnh hưởng đến danh sách hiển thị.
3. **Form booking & tư vấn**: 2 nút trong trang chi tiết hiện chưa có hành động — cần modal hoặc trang riêng để brand điền yêu cầu.
4. **Đăng ký/đăng nhập**: trang `/dang-nhap`, `/dang-ky` cho cả KOL và brand.
5. **Xác thực số liệu**: tích hợp API TikTok/Meta hoặc bên thứ ba để số liệu follower/engagement đáng tin hơn dữ liệu tự khai.
6. **Domain thật**: đổi `https://kol2koc.vn` trong `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts` thành domain thật khi deploy.
