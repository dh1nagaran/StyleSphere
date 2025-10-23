import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Components/Home'
import About from './Components/About'
import Topwear from './Components/Topwear/Topwear.jsx'
import Footer from './Components/Footer'
import Shoes from './Components/Shoes/Shoes.jsx'
import Accessories from './Components/Accessories/Accessories.jsx'
import Topnav from './Components/Topwear/Topnav.jsx'
import Cart from './Components/Cart.jsx'
import Bottom from './Components/Bottomwear/Bottom.jsx'
import Bottomnav from './Components/Bottomwear/Bottomnav.jsx'
import Shoesnav from './Components/Shoes/Shoesnav.jsx'
import Wishlist from './Components/Wishlist.jsx'
import Categories from './Components/Categories.jsx'
import Collection from './Components/Collection.jsx'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/topwear' element={<Topwear />} />
          <Route path='/bottomwear' element={<Bottom />} />
          <Route path='/bottomnav' element={<Bottomnav />} />
          <Route path='/footer' element={<Footer />} />
          <Route path='/shoes' element={<Shoes />} />
          <Route path='/shoenav' element={<Shoesnav />} />
          <Route path='/accessories' element={<Accessories />} />
          <Route path='/topnav' element={<Topnav />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/wish' element={<Wishlist />} />
          <Route path='/categories' element={<Categories />} />
          <Route path='/collection' element={<Collection />} />
        </Routes>
      </BrowserRouter>


    </div >
  )
}

export default App
