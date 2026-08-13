// routing.ts
import { locales, defaultLocale } from './i18n'
import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'always'
})
