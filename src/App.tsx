import Nav from './components/Nav'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Pipeline from './components/Pipeline'
import Diseases from './components/Diseases'
import DataFoundations from './components/DataFoundations'
import Roadmap from './components/Roadmap'
import Access from './components/Access'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Pipeline />
        <Diseases />
        <DataFoundations />
        <Roadmap />
        <Access />
      </main>
      <Footer />
    </div>
  )
}
