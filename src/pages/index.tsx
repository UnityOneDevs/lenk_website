import Head from 'next/head'
import About from '../components/sections/About'
import Contact from '../components/sections/Contact'
import Founders from '../components/sections/Founders'
import Hero from '../components/sections/Hero'
import HowItWorks from '../components/sections/HowItWorks'
import ProofLedger from '../components/sections/ProofLedger'
import Services from '../components/sections/Services'
import Work from '../components/sections/Work'

export default function Home() {
  return (
    <>
      <Head>
        <title>LENK · White-label software studio for agencies</title>
      </Head>
      <Hero />
      <ProofLedger />
      <Services />
      <HowItWorks />
      <Work />
      <Founders />
      <About />
      <Contact />
    </>
  )
}
