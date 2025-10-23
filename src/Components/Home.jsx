import React, { createContext, useState } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { useNavigate } from 'react-router-dom'
import Categories from './Categories'
import Collection from './Collection'
import Footer from './Footer'


const Home = () => {


    const [click, setClick] = useState({ left: "-100%" })
    let navigate = useNavigate()

    return (
        <div>
            <Navbar click={click} setClick={setClick} />
            <Sidebar click={click} setClick={setClick} />
            <div>
                <div className='w-screen h-screen flex  p-6 justify-center items-center border' id='homepage'>
                    <div className='w-1/2 flex flex-col justify-center items-center text-justify' id="home-1">
                        <h1 className='flex  text-6xl  mb-5 w-1/2'>Welcome to Stylesphere</h1>
                    </div>
                    <div className='w-1/2 text-justify flex  flex-col items-center justify-center p-6' id='home-2'>
                        <p className='text-xl '>Step into the world of<b> Stylesphere</b>, where style meets personality. Discover the latest looks for men and women, designed to make every day fashionable. From classic essentials to trendsetting pieces, we bring comfort, confidence, and charm to your wardrobe. Whether it’s a casual outing or a special occasion, we’ve got the perfect outfit waiting for you. Redefine your fashion journey with <b>Stylesphere</b> — your style, your statement.</p>
                        <h1 className='text-xl mt-4 cursor-pointer hover:underline' onClick={() => navigate("/topwear")}>Top wear</h1>
                        <h1 className='mt-4 text-xl cursor-pointer hover:underline' onClick={() => navigate("/bottomwear")}>Bottom wear</h1>
                        <h1 className='mt-4 text-xl cursor-pointer hover:underline' onClick={() => navigate("/shoes")}>Shoes</h1>
                        <h1 className='mt-4 text-xl cursor-pointer hover:underline' onClick={() => navigate("/accessories")}>Accessories</h1>
                    </div>
                </div>
            </div>
            <Categories />
            <Collection />
            <Footer />
        </div>
    )
}

export default Home