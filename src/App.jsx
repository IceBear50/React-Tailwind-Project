import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Logo from './components/Logo'
import Purpose from './components/Purpose'
import Feature from './components/Features'
import Schedule from './components/Schedule'
import Monitor from './components/Monitor'
import Pricing from './components/Pricing'
import Services from './components/Services'
import NewsLetter from './components/NewsLetter'
import Footer from './components/Footer'

function App(){
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <div className="absolute -top-28 -left-28 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/50 to-red-200/50 rounded-full blur-[80px]"></div>
      <div>

        <Navbar/>
        <Hero/>
        <Logo/>
        <Purpose/>
        <Feature/>
        <Schedule/>
        <Monitor/>
        <Pricing/>
        <Services/>
        <NewsLetter/>
        <Footer/>

      </div>
    </main>
  )
}
export default App

