// 导入文档相关组件和类型
import { Html, Head, Main, NextScript, DocumentProps } from "next/document";

/**
 * 自定义文档组件
 * 用于自定义 HTML 文档结构
 */
export default async function Document() {
  return (
    <Html> {/* HTML 根元素 */}
      <Head /> {/* 头部元素，用于添加元信息等 */}
      <body> {/* 主体元素 */}
        <Main /> {/* 主应用内容 */}
        <NextScript /> {/* 加载 Next.js 脚本 */}
      </body>
    </Html>
  );
}
