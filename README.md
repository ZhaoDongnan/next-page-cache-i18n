# Next.js Page Cache i18n

## 📖 项目简介

Next.js Page Cache i18n 是一个基于 Next.js 16 实现的现代国际化方案，采用**浏览器缓存方式**管理语言切换，避免了传统 URL 前缀（如 `/en/page` 或 `/zh-CN/page`）的实现方式。

### 核心优势

- ✨ **无 URL 变更**: 语言切换时保持页面地址不变，提升用户体验
- 🚀 **高性能**: 利用浏览器缓存和 Next.js 页面缓存机制，减少重复请求
- 🌐 **完整国际化**: 基于 i18next 实现的成熟国际化解决方案
- 🎨 **类型安全**: TypeScript 全类型支持，提供完善的开发体验
- 🛠️ **开发友好**: 集成 VS Code i18n-ally 插件，支持实时翻译预览

## 🛠️ 技术栈

| 技术          | 版本       | 用途                          |
|-------------|----------|-----------------------------|
| Next.js     | 16.0.7   | React 框架，提供服务端渲染和页面缓存功能    |
| React       | 19.2.0   | UI 构建库                     |
| TypeScript  | 5.x      | 类型安全的 JavaScript 超集      |
| i18next     | 25.7.1   | 国际化框架                      |
| next-i18next| 15.4.3   | Next.js 与 i18next 的集成插件   |
| react-i18next| 16.3.5  | React 与 i18next 的集成库      |
| js-cookie   | 3.0.5    | Cookie 操作库                  |
| ahooks      | 3.9.6    | React 工具钩子库               |
| i18n-ally   | VS Code 插件 | 国际化开发辅助工具，提供实时翻译预览功能     |

## 🚀 快速上手

### 1. 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 2. 启动开发服务器

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看项目

### 3. 构建生产版本

```bash
npm run build
# 或
yarn build
# 或
pnpm build
```

### 4. 运行生产服务器

```bash
npm start
# 或
yarn start
# 或
pnpm start
```

## 📂 目录结构

```
├── .vscode/               # VS Code 配置
│   └── settings.json      # i18n-ally 插件配置
├── public/                # 静态资源
│   └── favicon.ico        # 网站图标
├── src/
│   ├── components/        # React 组件
│   │   └── I18nLngSelector.tsx  # 语言选择器组件
│   ├── i18n/              # 国际化配置
│   │   ├── hooks/         # 自定义钩子
│   │   │   └── useI18n.ts # 国际化钩子
│   │   ├── locales/       # 翻译资源文件
│   │   │   ├── en/        # 英文翻译
│   │   │   └── zh-CN/     # 中文翻译
│   │   ├── i18next.d.ts   # TypeScript 类型定义
│   │   ├── resources.ts   # 翻译资源导出
│   │   ├── type.ts        # 类型定义
│   │   └── utils.ts       # 工具函数
│   └── pages/             # Next.js 页面
│       ├── _app.tsx       # 应用入口组件
│       ├── _document.tsx  # 文档组件
│       └── index.tsx      # 首页
├── .gitignore             # Git 忽略文件
├── eslint.config.mjs      # ESLint 配置
├── next-i18next.config.js # next-i18next 配置
├── next.config.ts         # Next.js 配置
├── package.json           # 项目依赖
├── tsconfig.json          # TypeScript 配置
└── README.md              # 项目文档
```

## 🌍 国际化实现原理

### 传统国际化方案的问题

传统的 Next.js 国际化方案通常采用 URL 前缀方式（如 `/en/page` 或 `/zh-CN/page`），这种方式存在以下问题：

1. **URL 变更频繁**: 用户切换语言时，页面 URL 会发生变化
2. **SEO 分散**: 相同内容分散在不同 URL 下，影响搜索引擎优化
3. **用户体验不佳**: 复制链接时需要考虑语言前缀

### 本项目的解决方案

本项目采用**浏览器缓存 + Cookie**的方式管理语言切换：

1. **语言存储**: 将用户选择的语言存储在 Cookie 中
2. **页面缓存**: 利用 Next.js 页面缓存机制，避免重复渲染
3. **客户端切换**: 在客户端实现语言切换，不触发页面刷新
4. **服务端支持**: 服务端根据 Cookie 中的语言偏好返回正确的翻译内容

## 🛠️ next-i18next 配置

### 核心配置文件

项目使用 `next-i18next.config.js` 配置国际化核心参数：

```javascript
// next-i18next.config.js
// @ts-check
// next-i18next 配置文件

/**
 * @type {import('next-i18next').UserConfig}
 */
module.exports = {
  // 开发环境下启用调试模式
  debug: process.env.NODE_ENV === 'development',
  // 国际化配置
  i18n: {
    // 默认语言
    defaultLocale: 'zh-CN',
    // 支持的语言列表
    locales: ['zh-CN', 'en'],
    // 禁用自动语言检测，使用自定义逻辑
    localeDetection: false,
  },
  // 语言资源文件路径
  localePath: './src/i18n/locales',
  // 开发环境下在预渲染时重新加载语言资源
  reloadOnPrerender: process.env.NODE_ENV === 'development',
}
```

### 配置说明

| 配置项 | 说明 |
|--------|------|
| `debug` | 开发环境下启用调试模式，便于开发调试 |
| `i18n.defaultLocale` | 设置默认语言为中文（zh-CN） |
| `i18n.locales` | 配置支持的语言列表：中文和英文 |
| `i18n.localeDetection` | 禁用自动语言检测，使用自定义的语言检测和切换逻辑 |
| `localePath` | 指定语言资源文件的存放路径 |
| `reloadOnPrerender` | 开发环境下在预渲染时重新加载语言资源，确保修改的翻译能及时生效 |

## 🚀 应用入口初始化

在 `_app.tsx` 中实现了默认语言的初始化处理，确保页面刷新后能保持用户的语言选择：

```typescript
// src/pages/_app.tsx
// 导入应用组件类型定义
import type { AppProps } from 'next/app'
// 导入 i18n 应用包装组件
import { appWithTranslation } from 'next-i18next'
// 导入自定义的 i18n 语言钩子
import { useI18nLng } from '@/i18n/hooks/useI18n'
// 导入 React 副作用钩子
import { useEffect } from 'react'

/**
 * 主应用组件，所有页面的容器组件
 * @param Component 当前渲染的页面组件
 * @param pageProps 页面属性和初始数据
 */
const MyApp = ({ Component, pageProps }: AppProps) => {
  // 获取设置默认语言的方法
  const { setUserDefaultLng } = useI18nLng()

  // 组件挂载时设置默认语言
  useEffect(() => {
    setUserDefaultLng()
  }, [])

  // 渲染当前页面组件
  return <Component {...pageProps} />
}

// 使用 i18n 包装应用组件，提供国际化功能
export default appWithTranslation(MyApp)
```

### 语言初始化逻辑

`setUserDefaultLng` 方法实现了智能的语言初始化逻辑，确保页面刷新后不会丢失用户的语言选择：

```typescript
/**
 * 设置用户默认语言
 * @param forceGetDefaultLng 是否强制获取默认语言
 */
const setUserDefaultLng = (forceGetDefaultLng: boolean = false) => {
  // 确保在浏览器环境中运行
  if (!navigator || !localStorage) return;

  // 如果已经有存储的语言且不是强制获取，则使用存储的语言
  if (getLang() && !forceGetDefaultLng) return onChangeLng(getLang() as string);

  // 获取浏览器语言并映射到支持的语言
  const lang = languageMap[navigator.language] || 'en';

  // 切换到获取的语言
  return onChangeLng(lang);
};
```

### 核心实现代码

```typescript
// src/i18n/hooks/useI18n.ts
import { useTranslation } from 'next-i18next';
import { LangEnum } from '@/i18n/type';
import Cookies from "js-cookie";

// 语言存储的键名
const LANG_KEY = 'NEXT_LOCALE';

/**
 * 检查当前是否在 iframe 中
 */
const isInIframe = () => {
  try {
    return window.self !== window.top;
  } catch (e) {
    return true; // 发生异常时默认认为在 iframe 中
  }
};

/**
 * 设置语言到存储中
 */
const setLang = (value: string) => {
  if (isInIframe()) {
    // 在 iframe 中只使用 localStorage
    localStorage.setItem(LANG_KEY, value);
  } else {
    // 不在 iframe 中，同时使用 Cookie 和 localStorage
    Cookies.set(LANG_KEY, value, { expires: 30 }); // Cookie 有效期30天
    localStorage.setItem(LANG_KEY, value);
  }
};

/**
 * 从存储中获取语言
 */
const getLang = () => {
  return localStorage.getItem(LANG_KEY) || Cookies.get(LANG_KEY);
};

/**
 * 自定义 i18n 语言切换钩子
 */
export const useI18nLng = () => {
  // 获取 i18n 实例
  const { i18n } = useTranslation();
  
  // 语言映射表，确保语言代码的一致性
  const languageMap: Record<string, string> = {
    'zh-CN': LangEnum.zh_CN,
    en: LangEnum.en,
  };

  /**
   * 切换语言的方法
   */
  const onChangeLng = async (lng: string) => {
    // 确保语言代码的正确性
    const lang = languageMap[lng] || 'en';
    const prevLang = getLang();

    // 将语言保存到存储中
    setLang(lang);

    // 调用 i18n 实例切换语言
    await i18n?.changeLanguage?.(lang);

    // 如果没有资源包且语言发生了变化，则刷新页面
    if (!i18n?.hasResourceBundle?.(lang, 'common') && prevLang !== lang) {
      window?.location?.reload?.();
    }
  };

  /**
   * 设置用户默认语言
   */
  const setUserDefaultLng = (forceGetDefaultLng: boolean = false) => {
    // 确保在浏览器环境中运行
    if (!navigator || !localStorage) return;

    // 如果已经有存储的语言且不是强制获取，则使用存储的语言
    if (getLang() && !forceGetDefaultLng) return onChangeLng(getLang() as string);

    // 获取浏览器语言并映射到支持的语言
    const lang = languageMap[navigator.language] || 'en';

    // 切换到获取的语言
    return onChangeLng(lang);
  };

  // 返回钩子方法
  return {
    onChangeLng,  // 语言切换方法
    setUserDefaultLng // 设置默认语言方法
  };
};
```

## 🎨 使用 i18n-ally 提升开发体验

### i18n-ally 插件介绍

i18n-ally 是一款强大的 VS Code 国际化开发插件，提供以下功能：

- 🔍 **实时翻译预览**: 在代码中直接看到翻译结果
- 📝 **自动补全**: 支持翻译键的自动补全
- 🧹 **翻译检查**: 检查缺失的翻译键
- 🌐 **多语言支持**: 支持 100+ 种语言
- 🎯 **一键跳转**: 快速跳转到翻译文件

### 插件配置

项目已内置 i18n-ally 配置文件 (`/.vscode/settings.json`)：

```json
{
  "i18n-ally.localesPaths": [
    "src/i18n/locales"
  ],
  "i18n-ally.namespace": true,
  "i18n-ally.pathMatcher": "{locale}/{namespace}.json"
}
```

### 安装和使用

1. 在 VS Code 中搜索并安装 `i18n-ally` 插件
2. 打开项目，插件会自动识别配置
3. 在代码中使用翻译函数时，会自动显示翻译预览

**示例效果**:

```typescript
// 代码中显示:
const { t } = useTranslation('common');
const title = t('welcome'); // 自动显示: "欢迎" (根据设置的语言)
```

## 📖 使用指南

### 添加新的翻译

1. 在 `src/i18n/locales/{language}/` 目录下找到对应的翻译文件
2. 添加新的翻译键值对

**现有翻译示例：**

```json
// src/i18n/locales/zh-CN/common.json
{
  "change-locale": "切换到 {{changeTo}} 语言" // 支持变量插值
}
```

```json
// src/i18n/locales/en/common.json
{
  "change-locale": "Change locale to {{changeTo}}" // 支持变量插值
}
```

**添加新翻译示例：**

```json
// src/i18n/locales/zh-CN/common.json
{
  "change-locale": "切换到 {{changeTo}} 语言",
  "welcome": "欢迎来到项目首页" // 新增翻译
}
```

```json
// src/i18n/locales/en/common.json
{
  "change-locale": "Change locale to {{changeTo}}",
  "welcome": "Welcome to the project homepage" // 新增翻译
}
```

### 在组件中使用翻译

```typescript
import { useTranslation } from 'next-i18next';

const MyComponent = () => {
  // 获取指定命名空间的翻译函数
  const { t } = useTranslation('common');
  
  return (
    <div>
      <h1>{t('welcome')}</h1> {/* 使用common命名空间的welcome翻译 */}
      <p>{t('change-locale', { changeTo: '中文' })}</p> {/* 使用带变量插值的翻译 */}
    </div>
  );
};
```

### 切换语言

```typescript
// src/components/I18nLngSelector.tsx
import { useI18nLng } from '@/i18n/hooks/useI18n';
import { useTranslation } from 'next-i18next';
import { useMemo } from 'react';
import { langMap } from '@/i18n/type';

/**
 * 语言选择器组件
 * 提供UI界面让用户切换应用语言
 */
const I18nLngSelector = () => {
  // 获取 i18n 实例
  const { i18n } = useTranslation();
  // 获取语言切换方法
  const { onChangeLng } = useI18nLng();

  // 记忆化处理语言列表，避免重复计算
  const list = useMemo(() => {
    return Object.entries(langMap).map(([key, lang]) => ({
      label: lang.label, // 显示标签
      value: key         // 语言代码值
    }));
  }, []);

  return (
    // 语言选择下拉框
    <select 
      value={i18n.language} // 当前选中的语言
      onChange={(e) => onChangeLng(e.target.value)} // 语言变更处理
    >
      {/* 渲染语言选项列表 */}
      {list.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
  );
};
```

## 📝 注意事项

1. **Cookie 依赖**: 项目依赖 Cookie 存储用户语言偏好，请确保浏览器支持 Cookie
2. **服务端渲染**: 首次加载时，服务端会根据 Cookie 返回正确的翻译内容
3. **缓存策略**: 请根据项目需求调整页面缓存策略
4. **多命名空间**: 支持多命名空间管理翻译，便于模块化开发

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- [Next.js](https://nextjs.org/) - 现代化的 React 框架
- [i18next](https://www.i18next.com/) - 成熟的国际化框架
- [i18n-ally](https://github.com/lokalise/i18n-ally) - 优秀的国际化开发插件

---

如果这个项目对您有帮助，请给个 ⭐ 支持一下！ 🫶