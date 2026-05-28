import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 성능 최적화 설정 */
  poweredByHeader: false,       // X-Powered-By 헤더 제거 (보안)
  compress: true,               // gzip 압축 활성화
  reactStrictMode: true,        // React 엄격 모드
};

export default nextConfig;
