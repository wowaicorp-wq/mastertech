import { Bonus } from '@/components/site/bonus'
import { Contact } from '@/components/site/contact'
import { Footer, MobileContactBar } from '@/components/site/footer'
import { Header } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { OurWork } from '@/components/site/our-work'
import { LanguageProvider } from '@/components/site/language-provider'
import { ScrollProgress } from '@/components/site/scroll-progress'
import { Services } from '@/components/site/services'

export default function Page() {
  return (
    <LanguageProvider>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Services />
        <OurWork />
        <Bonus />
        <Contact />
      </main>
      <Footer />
      <MobileContactBar />
    </LanguageProvider>
  )
}
