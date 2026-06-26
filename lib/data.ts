import { Kol } from '@/types/kol';

export const kols: Kol[] = [
  {
    slug: 'linh-trang',
    name: 'Linh Trang',
    initials: 'LT',
    niche: 'beauty',
    niches: ['beauty', 'lifestyle'],
    platform: 'tiktok',
    platforms: ['tiktok', 'instagram'],
    location: 'TP. Hồ Chí Minh',
    followers: 320000,
    engagementRate: 6.2,
    avgViews: 85000,
    verified: true,
    bio: 'Sáng tạo nội dung làm đẹp và đời sống, tập trung vào review sản phẩm chân thực và mẹo chăm da hàng ngày. Đã hợp tác với nhiều thương hiệu mỹ phẩm trong và ngoài nước.',
    influenceReview: {
      rating: 'good',
      summary:
        'Nội dung chân thực, tương tác đều, ít phản hồi tiêu cực từ người xem. Phù hợp cho các chiến dịch dài hạn cần độ tin cậy cao.',
    },
    caseStudies: [
      { title: 'Chiến dịch ra mắt serum dưỡng da', views: '1.2M view' },
      { title: 'Review bộ trang điểm mùa hè', views: '890k view' },
    ],
    prices: [
      { label: '1 video TikTok', price: 3500000 },
      { label: 'Story + post', price: 5800000 },
      { label: 'Livestream 1 giờ', price: 9000000 },
    ],
    startingPrice: 3500000,
  },
  {
    slug: 'duc-khai',
    name: 'Đức Khải',
    initials: 'DK',
    niche: 'gaming',
    niches: ['gaming', 'tech'],
    platform: 'youtube',
    platforms: ['youtube', 'facebook'],
    location: 'Hà Nội',
    followers: 850000,
    engagementRate: 4.8,
    avgViews: 210000,
    verified: true,
    bio: 'Creator gaming và công nghệ, chuyên review thiết bị chơi game và trải nghiệm game mới. Cộng đồng người xem trẻ, gắn bó lâu năm.',
    influenceReview: {
      rating: 'good',
      summary:
        'Cộng đồng trung thành, ít drama, nội dung tập trung chuyên môn. Thích hợp cho nhãn hàng công nghệ và gaming gear.',
    },
    caseStudies: [
      { title: 'Review tai nghe gaming flagship', views: '2.4M view' },
      { title: 'Trải nghiệm game AAA mới ra mắt', views: '1.8M view' },
    ],
    prices: [
      { label: '1 video YouTube', price: 12000000 },
      { label: 'Tích hợp sản phẩm trong video', price: 8000000 },
      { label: 'Livestream 2 giờ', price: 15000000 },
    ],
    startingPrice: 8000000,
  },
  {
    slug: 'minh-anh',
    name: 'Minh Anh',
    initials: 'MA',
    niche: 'food',
    niches: ['food', 'lifestyle'],
    platform: 'instagram',
    platforms: ['instagram', 'tiktok'],
    location: 'TP. Hồ Chí Minh',
    followers: 145000,
    engagementRate: 7.5,
    avgViews: 42000,
    verified: true,
    bio: 'Food blogger chuyên review quán ăn và công thức nấu ăn tại nhà. Phong cách gần gũi, hình ảnh đẹp mắt.',
    influenceReview: {
      rating: 'good',
      summary:
        'Tỉ lệ tương tác cao so với follower, phản hồi tích cực ổn định. Phù hợp các chiến dịch F&B quy mô vừa và nhỏ.',
    },
    caseStudies: [{ title: 'Chiến dịch ra mắt menu mới chuỗi cà phê', views: '650k view' }],
    prices: [
      { label: '1 bài post Instagram', price: 2000000 },
      { label: 'Reel + story', price: 3200000 },
    ],
    startingPrice: 2000000,
  },
  {
    slug: 'thuy-dung',
    name: 'Thuỳ Dung',
    initials: 'TD',
    niche: 'fashion',
    niches: ['fashion', 'beauty'],
    platform: 'instagram',
    platforms: ['instagram'],
    location: 'TP. Hồ Chí Minh',
    followers: 410000,
    engagementRate: 5.1,
    avgViews: 95000,
    verified: true,
    bio: 'Fashion creator tập trung vào phong cách thường ngày và phối đồ tiết kiệm. Hợp tác đa dạng thương hiệu thời trang nội địa.',
    influenceReview: {
      rating: 'neutral',
      summary:
        'Tương tác ổn định nhưng từng có một vài phản hồi trái chiều về quảng cáo quá dày. Nên thống nhất rõ tần suất nội dung trước khi booking.',
    },
    caseStudies: [{ title: 'Lookbook bộ sưu tập thu đông', views: '540k view' }],
    prices: [
      { label: '1 bài post Instagram', price: 5500000 },
      { label: 'Reel quảng cáo', price: 7800000 },
    ],
    startingPrice: 5500000,
  },
  {
    slug: 'nam-phong',
    name: 'Nam Phong',
    initials: 'NP',
    niche: 'tech',
    niches: ['tech'],
    platform: 'youtube',
    platforms: ['youtube'],
    location: 'Hà Nội',
    followers: 530000,
    engagementRate: 4.4,
    avgViews: 130000,
    verified: true,
    bio: 'Reviewer công nghệ, chuyên các dòng điện thoại và laptop tầm trung. Nội dung chi tiết, có số liệu benchmark rõ ràng.',
    influenceReview: {
      rating: 'good',
      summary:
        'Đánh giá khách quan, được người xem tin tưởng cao. Phù hợp các chiến dịch ra mắt sản phẩm công nghệ cần độ tin cậy.',
    },
    caseStudies: [{ title: 'So sánh hiệu năng dòng máy tầm trung', views: '1.1M view' }],
    prices: [
      { label: '1 video review', price: 9000000 },
      { label: 'Video so sánh sản phẩm', price: 11000000 },
    ],
    startingPrice: 9000000,
  },
  {
    slug: 'bao-ngoc',
    name: 'Bảo Ngọc',
    initials: 'BN',
    niche: 'lifestyle',
    niches: ['lifestyle', 'travel'],
    platform: 'tiktok',
    platforms: ['tiktok', 'instagram'],
    location: 'Đà Nẵng',
    followers: 280000,
    engagementRate: 6.9,
    avgViews: 78000,
    verified: true,
    bio: 'Content creator du lịch và đời sống, ghi lại hành trình khám phá các điểm đến trong nước theo phong cách nhẹ nhàng, chân thực.',
    influenceReview: {
      rating: 'good',
      summary:
        'Tỉ lệ tương tác cao, lượng bình luận tích cực ổn định qua nhiều chiến dịch. Phù hợp ngành du lịch, F&B địa phương.',
    },
    caseStudies: [{ title: 'Chiến dịch quảng bá resort ven biển', views: '780k view' }],
    prices: [
      { label: '1 video TikTok', price: 4200000 },
      { label: 'Trọn gói 3 video', price: 11000000 },
    ],
    startingPrice: 4200000,
  },
];

export function getAllKols(): Kol[] {
  return kols;
}

export function getKolBySlug(slug: string): Kol | undefined {
  return kols.find((k) => k.slug === slug);
}
