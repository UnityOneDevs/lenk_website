import Head from 'next/head'
import Link from 'next/link'
import { IsoBox } from '../components/iso/IsoBox'

const S = 46

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page not found · LENK</title>
        <meta name='robots' content='noindex' />
      </Head>
      <section aria-labelledby='nf-title' className='world-ink'>
        <div className='wrap grid-12 items-center gap-y-10 py-[clamp(4rem,10vw,9rem)]'>
          <div className='lg:col-span-6'>
            <p className='num text-[0.95rem] font-medium text-ink-muted'>404</p>
            <h1 id='nf-title' className='display mt-4 text-[clamp(2.5rem,5vw,4.5rem)]'>
              This page isn&apos;t here.
            </h1>
            <p className='mt-6 max-w-[32rem] text-lg text-ink-fg/85'>
              The link may be old or mistyped. Everything about LENK lives on the home page.
            </p>
            <div className='mt-9 flex flex-wrap items-center gap-x-6 gap-y-3'>
              <Link href='/' className='btn btn-signal'>
                Back to the home page
              </Link>
              <Link href='/#contact' className='link-arrow text-ink-fg'>
                Send a brief
              </Link>
            </div>
          </div>
          <div className='lg:col-span-5 lg:col-start-8' aria-hidden='true'>
            <svg viewBox='-150 -150 300 240' className='mx-auto h-auto w-full max-w-[420px]'>
              <IsoBox x={-1.4} y={0} z={-1.1} w={2.8} h={0.3} d={2.2} scale={S} tone='porcelain' />
              <IsoBox x={-1.25} y={0.34} z={-0.95} w={1.2} h={0.5} d={0.9} scale={S} tone='porcelain' />
              <IsoBox x={0.05} y={0.34} z={-0.95} w={1.2} h={0.5} d={0.9} scale={S} tone='porcelain' />
              <IsoBox x={-1.25} y={0.34} z={0.05} w={1.2} h={0} d={0.9} scale={S} tone='ghost' dashed />
              <IsoBox x={0.05} y={0.34} z={0.05} w={1.2} h={0.5} d={0.9} scale={S} tone='porcelain' />
              {/* the missing piece, lifted out of its slot */}
              <IsoBox x={-1.25} y={1.25} z={0.05} w={1.2} h={0.5} d={0.9} scale={S} tone='signal' />
            </svg>
          </div>
        </div>
      </section>
    </>
  )
}
