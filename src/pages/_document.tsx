import { Html, Head, Main, NextScript } from 'next/document'

const DESCRIPTION =
  "LENK builds, ships and supports apps, portals and AI features under your agency's name, with AI software already in production in the US and the Gulf. Fixed quote within 24 hours of a brief."
const TITLE = 'LENK · White-label software studio for agencies'

export default function Document() {
  return (
    <Html lang='en'>
      <Head>
        {/* Marks JS as available before first paint, so reveal styles never hide content without it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <meta name='description' content={DESCRIPTION} />
        <meta property='og:title' content={TITLE} />
        <meta property='og:description' content={DESCRIPTION} />
        <meta property='og:image' content='https://lenksolutions.com/og.jpg' />
        <meta property='og:image:width' content='1200' />
        <meta property='og:image:height' content='630' />
        <meta property='og:image:alt' content='LENK, white-label software studio for agencies' />
        <meta property='og:url' content='https://lenksolutions.com/' />
        <meta property='og:type' content='website' />
        <meta property='og:site_name' content='LENK' />
        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:title' content={TITLE} />
        <meta name='twitter:description' content={DESCRIPTION} />
        <meta name='twitter:image' content='https://lenksolutions.com/og.jpg' />
        <link rel='canonical' href='https://lenksolutions.com/' />
        <meta name='theme-color' content='#091712' />
        <link rel='icon' href='/favicon.ico' sizes='48x48' />
        <link rel='icon' href='/favicon.svg' type='image/svg+xml' />
        <link rel='apple-touch-icon' href='/apple-touch-icon.png' />
        <link rel='manifest' href='/site.webmanifest' />
        <script
          type='text/javascript'
          id='hs-script-loader'
          async
          defer
          src='//js-na2.hs-scripts.com/246953889.js'
        />
      </Head>
      <body className='antialiased'>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
