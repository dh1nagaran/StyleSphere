import React, { useState } from 'react'
import { RiCloseLine } from "react-icons/ri";
import { useNavigate } from 'react-router-dom';



const Sidebar = ({ click, setClick }) => {
    const handleClick = () => {
        setClick({ left: "-100%" });
    };
    let navigate = useNavigate()

    return (
        <div>
            <div className='w-64 h-screen border p-5 10 absolute   bg-white transition-all duration-2000 ' style={click}>
                <div className='w-full flex justify-end' >
                    <RiCloseLine className='w-8 h-8 cursor-pointer' onClick={handleClick} />
                </div>
                <div className='flex-col items-center text-center'>
                    <h1 className='mb-10 mt-5  text-2xl cursor-pointer hover:underline' onClick={() => { navigate("/topwear") }}>Top wear</h1>
                    <h1 className='mb-10 mt-5  text-2xl cursor-pointer hover:underline' onClick={() => { navigate("/bottomwear") }}>Bottom Wear</h1>
                    <h1 className='mb-10 mt-5  text-2xl cursor-pointer hover:underline' onClick={() => { navigate("/accessories") }}>Accessories</h1>
                    <h1 className='mb-10 mt-5  text-2xl cursor-pointer hover:underline' onClick={() => { navigate("/shoes") }}>Shoes</h1>
                </div>

            </div>
        </div>
    )
}

export default Sidebar