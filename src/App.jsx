import React from 'react'
import { 
  About,
  Contact,
  Footer, 
  Hero, 
  Navbar, 
  Owner,
  Products,
  Stats,
  WhyChooseUs
} from './components'

const App = () => {
  return (
    <div className='bg-background w-full overflow-hidden'>
      <Navbar/>
      <Hero/>      
      <Stats/>
      <About/>
      <Owner/>
      <Products/>
      <WhyChooseUs/>
      <Contact/>
      <Footer/>     
    </div>
  )
}

export default App