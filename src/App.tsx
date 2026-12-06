import Header from './components/Header'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import Advantages from './components/Advantages'
import Process from './components/Process'
import Reviews from './components/Reviews'
import Contacts from './components/Contacts'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="scroll-smooth bg-[#faf6f0] font-sans text-[#1c1408] antialiased">
      <Header />
      <main>
        <Hero />
        <Catalog />
        <Advantages />
        <Process />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}
