// app/[locale]/layout.tsx

import { getMessages } from 'next-intl/server'

import Providers from '../providers'

type Props = {
  children: React.ReactNode
  params: Promise<{
    locale: string
  }>
}

export default async function LocaleLayout({
  children,
  params,
}: Props) {
  const { locale } = await params

  const messages = await getMessages()

  return (
    <Providers locale={locale} messages={messages}>
      {children}
    </Providers>
  )
}