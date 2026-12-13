/** @type {import('next').NextConfig} */
const nextConfig = {
  // 정적 HTML로 내보내기: 빌드하면 out 폴더에 완성된 페이지가 생깁니다.
  output: 'export',
  trailingSlash: true,
  // 도메인 없이 github.io/저장소이름 주소로 먼저 올릴 때만 값이 들어갑니다(자동).
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
