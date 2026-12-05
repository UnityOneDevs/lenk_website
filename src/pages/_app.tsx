import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import { Schibsted_Grotesk } from 'next/font/google'
import { useRouter } from 'next/router'
import SiteFooter from '../components/SiteFooter'
import SiteNav from '../components/SiteNav'
import { useRevealObserver } from '../lib/hooks'

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-schibsted',
})

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter()
  useRevealObserver(router.asPath)

  return (
    <>
      <Head>
        <meta name='viewport' content='width=device-width, initial-scale=1, viewport-fit=cover' />
      </Head>
      <style jsx global>{`
        :root {
          --font-schibsted: ${schibsted.style.fontFamily};
        }
      `}</style>
      <a href='#main' className='skip-link'>
        Skip to content
      </a>
      <SiteNav />
      <main id='main' tabIndex={-1} className='outline-none'>
        <Component {...pageProps} />
      </main>
      <SiteFooter />
    </>
  )
}
