import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { useNavigate } from 'react-router-dom'
import { wishremove } from '../Databaase/Store/Wishslice'
import { addItem } from '../Databaase/Store/CartSlice'


const Wishlist = () => {
    let navigate = useNavigate()
    let wish = useSelector((state) => state.wish)
    const [click, setClick] = useState({ left: "-100%", backgroundColor: "white" })
    let dispatch = useDispatch()

    const [selectedsize, setSelectedsize] = useState({})
    console.log(selectedsize)


    let removedata = (id) => {
        dispatch(wishremove(id))
    }

    let adddata = (wishes) => {
        const size = selectedsize[wishes.id];
        if (!size && wishes.sizes && wishes.sizes.length > 0) {
            window.alert("Please select a size before adding to cart");
            return;
        }
        dispatch(addItem({ ...wishes, selectedSize: size || null }));
    }

    if (wish.length === 0) {
        return (
            <div>
                <Navbar click={click} setClick={setClick} />
                <Sidebar click={click} setClick={setClick} />
                <div>
                    <h1 className='flex text-4xl p-3 items-center justify-center italic  w-screen font-bold'>Your WishList</h1>
                </div>
                <div className='flex flex-col items-center justify-center h-screen text-4xl'>
                    <h1>WishList Is Empty !</h1>
                    <br />
                    <p>Add Something : )</p>
                    <br />
                    <button className='border p-4 w-fit h-fit cursor-pointer' onClick={() => { navigate("/") }}>Home</button>
                </div>
            </div>
        )
    }
    else {
        return (
            <div>
                <Navbar click={click} setClick={setClick} />
                <Sidebar click={click} setClick={setClick} />
                <div>
                    <h1 className='flex text-4xl p-3 items-center justify-center italic  w-screen font-bold'>Your WishList</h1>
                </div>
                <div className="flex justify-center items-center w-screen min-h-screen">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
                        {wish.map((wishes, id) => (
                            <div key={id} className="flex flex-col border w-[300px] h-auto p-4 rounded-2xl m-2 items-center text-center">
                                <img src={wishes.image} className="w-[250px] rounded-xl object-cover mb-3" />
                                <div className="flex flex-col items-center">
                                    <p className="text-base font-medium">{wishes.name}</p>
                                    <p className="text-base">{wishes.brand}</p>
                                    <p className="text-base">Rs. {wishes.price}</p>

                                    {wishes.sizes && wishes.sizes.length > 0 ? (
                                        <div className="flex flex-wrap justify-center mt-2">
                                            {wishes.sizes.map((size, i) => (
                                                <button
                                                    key={i}
                                                    value={size}
                                                    className={`border w-auto h-auto text-sm p-1 m-1 ${selectedsize[wishes.id] === size
                                                        ? "bg-black text-white"
                                                        : ""
                                                        }`}
                                                    onClick={() =>
                                                        setSelectedsize({ ...selectedsize, [wishes.id]: size })
                                                    }
                                                >
                                                    {size}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-gray-500">No sizes available</p>
                                    )}

                                    <button
                                        className="border p-2 mt-3 w-[150px] text-sm cursor-pointer"
                                        onClick={() => adddata(wishes)}
                                    >
                                        Add To Cart
                                    </button>
                                    <button
                                        className="border p-2 mt-2 w-[150px] text-sm cursor-pointer"
                                        onClick={() => removedata(wishes.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div >
        )
    }
}

export default Wishlist
