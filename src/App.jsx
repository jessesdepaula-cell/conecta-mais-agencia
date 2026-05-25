import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Pains from './sections/Pains'
import Services from './sections/Services'
import Method from './sections/Method'
import Benefits from './sections/Benefits'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <Navbar />
      <main>
        <Hero />
        <Pains />
        <Services />
        <Method />
        <Benefits />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
