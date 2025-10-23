import React, { useEffect, useState } from 'react'
import Accessnav from './Accessnav'
import { RiCloseLine } from 'react-icons/ri'
import useProducts from '../../Databaase/conn'
import { useDispatch } from 'react-redux'
import { addItem } from '../../Databaase/Store/CartSlice'
import { RiHeart3Line } from "react-icons/ri";
import { wishitem } from "../../Databaase/Store/Wishslice.js";
import { useNavigate } from 'react-router-dom'
import product from '../../Databaase/topwear.json'
const Accessories = () => {
    const [search, setSearch] = useState("")
    const [click, setClick] = useState({ left: "-100%" })
    let handleclose = () => {
        setClick({
            left: "-100%",
            transition: "all 1s easein"
        })
    }
    // For local host - let { access } = useProducts()
    const gender = [...new Set(product.Accessories.map((g) => g.gender))]
    const brand = [...new Set(product.Accessories.map((b) => b.brand))]
    const [price, setPrice] = useState([0, 0])
    const [min, setMin] = useState()
    const [max, setMax] = useState()
    useEffect(() => {
        const prices = [...new Set(product.Accessories.map((p) => p.price))]
        setMin(Math.min(...prices))
        setMax(Math.max(...prices))
        setPrice([Math.min(...prices), Math.max(...prices)])

    }, [product.Accessories])
    const [selectedbrand, setSelectedbrand] = useState([])
    const [selectedgender, setSelectedgender] = useState([])


    const filteredproducts = product.Accessories.filter((product, id) => {
        const match = product.brand.toLowerCase().includes(search.toLowerCase())
            || product.gender.toLowerCase().includes(search.toLowerCase()) || product.name.toLowerCase().includes(search.toLowerCase());
        const matchbrand = selectedbrand.length === 0 || selectedbrand.includes(product.brand);
        const matchgender = selectedgender.length === 0 || selectedgender.includes(product.gender)
        const matchprice = price[0] <= product.price && price[1] >= product.price

        return match && matchbrand && matchgender && matchprice;

    })
    const [select, setSelect] = useState([])
    console.log(filteredproducts)
    let dispatch = useDispatch()
    let additems = (product) => {
        const size = select[product.id];
        if (!size && product.sizes && product.sizes.length > 0) {
            window.alert("Please select a size before adding to cart");
            return;
        }
        dispatch(addItem({ ...product, selectedSize: size || null }));

    }
    let navigate = useNavigate()
    let wish = (product) => {
        dispatch(wishitem(product))
        navigate("/wish")

    }

    return (
        <div className='p-1'>
            <div>
                <Accessnav search={search} setSearch={setSearch} click={click} setClick={setClick} />
            </div>
            <div className='flex '>
                <div>
                    <div className='w-70 border h-screen flex-col absolute bg-white' style={click}>
                        <div className='flex w-full  justify-end p-1' >
                            <RiCloseLine className='cursor-pointer text-4xl text-end' onClick={() => { setClick({ left: "-100%", transition: "all 1s ease" }) }} />
                        </div>
                        <div className='p-2'>
                            <h1 className='text-4xl text-center'>Filters</h1>
                            <hr className='mb-3 mt-3' />
                            <div>
                                <h1 className='text-xl mb-2'>Gender</h1>
                                {
                                    gender.map((genders, id) => (
                                        <div key={id} >
                                            <label value={genders} className='flex'>
                                                <input type='checkbox' checked={selectedgender.includes(genders)} onChange={() => { setSelectedgender(selectedgender.includes(genders) ? selectedgender.filter((g) => g !== genders) : [...selectedgender, genders]) }} />
                                                <p className='ml-1'>{genders}</p>
                                            </label>
                                        </div>
                                    ))
                                }
                                <hr className='mb-3 mt-3' />

                            </div>
                            <div>
                                <h1 className='text-xl mb-2'>Brands</h1>
                                {
                                    brand.map((brands, id) => (
                                        <div key={id}>
                                            <label className='flex'>
                                                <input type='checkbox' checked={selectedbrand.includes(brands)} onChange={() => { setSelectedbrand(selectedbrand.includes(brands) ? selectedbrand.filter((b) => b !== brands) : [...selectedbrand, brands]) }} />
                                                <p className='ml-1'>{brands}</p>
                                            </label>

                                        </div>
                                    ))
                                }
                                <hr className='mb-3 mt-3' />
                            </div>
                            <div>
                                <h1 className='text-xl mb-2'>Price</h1>
                                <input type="range" className='w-full' min={min} max={max} value={price[1]} onChange={(e) => { setPrice([min, parseInt(e.target.value)]) }} />
                                <div className='flex justify-between'>
                                    <span>Rs.{price[0]}</span>
                                    <span>Rs.{price[1]}</span>

                                </div>
                            </div>

                        </div>



                    </div>
                </div>
                <div className="w-full h-full ">
                    <h1 className="text-4xl font-bold text-center italic ">Accessories-{filteredproducts.length}</h1>
                    <div className='max-w-screen max-h-screen grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2  gap-6 p-10 ' >
                        {
                            filteredproducts.map((product, id) =>
                            (

                                <div key={id} className="w-full lg:w-[350px] border rounded-2xl p-4 m-3 text-center flex flex-col items-center shadow-md hover:shadow-lg transition-all duration-300">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className=" h-[350px] object-cover rounded-xl mb-3"
                                    />

                                    <p className="text-gray-500 text-sm">{product.gender}</p>
                                    <p className="font-semibold text-lg mt-1">{product.name}</p>
                                    <p className="text-gray-600">{product.brand}</p>

                                    {product.sizes && product.sizes.length > 0 ? (
                                        <div className="flex justify-center flex-wrap mt-2">
                                            {product.sizes.map((size, i) => (
                                                <button
                                                    key={i}
                                                    value={size}
                                                    className={`border w-fit h-fit p-2  m-1  transition-all duration-200 
                                                 ${select[product.id] === size ? "bg-black text-white" : "hover:bg-black hover:text-white"}
                                               `}
                                                    onClick={() => setSelect({ ...select, [product.id]: size })}
                                                >
                                                    {size}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-gray-400 mt-1">No sizes available</p>
                                    )}

                                    <p className="mt-3 text-lg font-semibold">₹{product.price}</p>

                                    <div className="flex justify-between items-center w-full mt-3">
                                        <button
                                            className="flex-1 py-2 border rounded-lg mx-1 hover:bg-black hover:text-white transition-all duration-200"
                                            onClick={() => additems(product)}
                                        >
                                            Add to Cart
                                        </button>

                                        <RiHeart3Line
                                            onClick={() => wish(product)}
                                            className="w-10 h-10 border rounded-lg p-2 mx-1 hover:bg-black hover:text-white cursor-pointer transition-all duration-200"
                                        />
                                    </div>
                                </div>

                            ))

                        }

                    </div>
                </div>
            </div>
        </div>

    )
}
export default Accessories