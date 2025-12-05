import type { NextConfig } from "next";
// 导入 i18n 配置
import { i18n } from './next-i18next.config.js';

// Next.js 配置对象
const nextConfig: NextConfig = {
  /* config options here */
  // 启用 React 严格模式，有助于发现潜在问题
  reactStrictMode: true,
  // 集成国际化配置
  i18n,
};

// 导出配置
export default nextConfig;
