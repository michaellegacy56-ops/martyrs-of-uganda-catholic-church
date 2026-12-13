
import React from 'react'
import type { Metadata } from 'next'
import Script from 'next/script'
import {
  BodyCustomCode,
  renderHeadCustomCode,
} from '@/lib/make-custom-code'
import {
  makeSiteSettings,
  sanitizeHtmlAttribute,
} from '@/lib/make-site-settings'
import './styles.css'
import { ParishChrome } from '@/components/parish/ParishChrome'

const defaultTitle = "Martyrs' of Uganda Catholic Church"

const title = makeSiteSettings.title ?? defaultTitle

const defaultDescription =
  "Martyrs' of Uganda Catholic Church is a Catholic parish in Mamprobi, Accra, Ghana. Join us for Holy Mass, prayer, sacraments, parish events and fellowship."

const description =
  makeSiteSettings.description ?? defaultDescription

const favicon = makeSiteSettings.icons?.icon ?? '/favicon.svg'

const socialImage = makeSiteSettings.openGraph?.image

const googleAnalyticsId = sanitizeHtmlAttribute(
  makeSiteSettings.analytics?.googleAnalyticsId,
)

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  applicationName: title,

  title: {
    default: title,
    template: `%s | ${title}`,
  },

  description,

  alternates: {
    canonical: '/',
  },

  keywords: [
    "Martyrs of Uganda Catholic Church",
    'Catholic Church Mamprobi',
    'Catholic Church Accra',
    'Catholic Mass Accra',
    'Catholic parish Ghana',
    'Holy Mass Mamprobi',
    'Catholic prayers',
    'Catholic sacraments',
    'Uganda Martyrs',
    'Catholic events Ghana',
    'Catholic community Accra',
  ],

  category: 'religion',

  robots:
    makeSiteSettings.robots?.index === false
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },

  icons: favicon
    ? {
        icon: favicon,
      }
    : undefined,

  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: siteUrl,
    siteName: title,
    title,
    description,
    images: socialImage
      ? [
          {
            url: socialImage,
            alt: "Martyrs' of Uganda Catholic Church",
          },
        ]
      : undefined,
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: socialImage ? [socialImage] : undefined,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const language =
    sanitizeHtmlAttribute(makeSiteSettings.language) || 'en'

  const addBypassLinks =
    makeSiteSettings.accessibility?.addBypassLinks === true

  const customScripts = makeSiteSettings.customScripts

  return (
    <html lang={language}>
      <head>
        {renderHeadCustomCode(customScripts?.headStart, 'head-start')}

        <meta
          name="google-site-verification"
          content="UmEFUFOLqw0jwickjhlbKidLIbSlirc7Evd-WbxUZAc"
        />

        {renderHeadCustomCode(customScripts?.headEnd, 'head-end')}
      </head>

      <body className="min-h-screen antialiased">
        <BodyCustomCode html={customScripts?.bodyStart} />

        {addBypassLinks && (
          <a className="figma-bypass-link" href="#root">
            Skip to content
          </a>
        )}

        <div id="root" tabIndex={-1}>
          <ParishChrome>{children}</ParishChrome>
        </div>

        {googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
              strategy="afterInteractive"
            />

            <Script
              id="figma-google-analytics"
              strategy="afterInteractive"
            >
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(googleAnalyticsId)});
              `}
            </Script>
          </>
        )}

        
        <BodyCustomCode html={customScripts?.bodyEnd} />
      </body>
    </html>
  )
}
