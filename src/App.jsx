
import './App.css'
import { Footer } from './component/footer'
import { Hero } from './component/hero'
import { Navbar } from './component/navbar'
import { Price } from './component/price'
import { Product } from './component/product'
import { Testimonial } from './component/testimonial'


function App() {
  
   return(
     <div className='max-w-[1400px] w-full mx-auto'>
        <Navbar/>
        <div className='max-w-7xl mx-auto pt-20 px-6'>
            <Hero/>
            <Product/>
            <Price/>
            <Testimonial/>
            <Footer/>
        </div>
    </div>
  
   )
}

export default App
