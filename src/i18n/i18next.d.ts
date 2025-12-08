/**
 * If you want to enable locale keys typechecking and enhance IDE experience.
 *
 * Requires `resolveJsonModule:true` in your tsconfig.json.
 *
 * @link https://www.i18next.com/overview/typescript
 */
import 'i18next'

// resources.ts file is generated with `npm run toc`
import { I18nNamespaces, I18nNsType } from './type'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: I18nNsType;
    resources: I18nNamespaces
  }
}