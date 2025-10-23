import React, { useEffect, useState } from 'react'
import Shoesnav from './Shoesnav'
import useProducts from '../../Databaase/conn'
import { RiCloseLine } from 'react-icons/ri'
import shoes from '../../Databaase/shoes.json'
import { useDispatch } from 'react-redux'
import { addItem } from '../../Databaase/Store/CartSlice'
import { RiHeart3Line } from "react-icons/ri";
import { useNavigate } from 'react-router-dom'
import { wishitem } from "../../Databaase/Store/Wishslice.js";
import product from '../../Databaase/topwear.json'

const Shoes = () => {
    const [click, setClick] = useState({ left: "-100%" })
    const [search, setSearch] = useState("")
    // for local host - const { Shoes } = useProducts()

    const gender = [...new Set(product.Shoes.map((g) => g.gender))]
    const brand = [...new Set(product.Shoes.map((b) => b.brand))]
    const [price, setPrice] = useState([0, 0])
    const size = [...new Set(product.Shoes.flatMap((g) => g.sizes))]
    const [min, setMin] = useState()
    const [max, setMax] = useState()
    useEffect(() => {
        const prices = [...new Set(product.Shoes.map((p) => p.price))]
        setMin(Math.min(...prices))
        setMax(Math.max(...prices))
        setPrice([Math.min(...prices), Math.max(...prices)])

    }, [product.Shoes])
    const [selectedbrands, setSelectedbrands] = useState([])
    const [selectedgenders, setSelectedgenders] = useState([])
    const [selectedsize, setSelectedSize] = useState([])


    const filteredproducts = product.Shoes.filter((product, id) => {
        const match = product.brand.toLowerCase().includes(search.toLowerCase())
            || product.gender.toLowerCase().includes(search.toLowerCase()) || product.name.toLowerCase().includes(search.toLowerCase());
        const matchbrand = selectedbrands.length === 0 || selectedbrands.includes(product.brand);
        const matchgender = selectedgenders.length === 0 || selectedgenders.includes(product.gender)
        const matchsize = selectedsize.length === 0 || product.sizes.some((size) => selectedsize.includes(size))
        const matchprice = price[0] <= product.price && price[1] >= product.price

        return match && matchbrand && matchgender && matchprice && selectedsize;
    })
    let dispatch = useDispatch()
    const [select, setSelect] = useState([])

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
    console.log(filteredproducts)
    return (
        <div className='p-2'>
            <div>
                <Shoesnav click={click} setClick={setClick} search={search} setSearch={setSearch} />
            </div>
            <div className='flex'>
                <div className='w-70 border h-screen flex-col absolute bg-white' style={click}>
                    <div className='flex w-full  justify-end p-1' >
                        <RiCloseLine className='cursor-pointer text-4xl text-end' onClick={() => { setClick({ left: "-100%", transition: "all 1s ease" }) }} />
                    </div>
                    <div className='m-2 p-1'>
                        <h1 className='text-4xl text-center font-mano'>Filters</h1>
                        <hr className='mt-3 mb-2' />
                        <div>
                            <h1 className='text-xl'>Gender</h1>
                            {
                                gender.map((genders, id) => (
                                    <div key={id}>
                                        <label className='flex'>
                                            <input type='checkbox' checked={selectedgenders.includes(genders)} onChange={() => { setSelectedgenders(selectedgenders.includes(genders) ? selectedgenders.filter((g) => g !== genders) : [...selectedgenders, genders]) }} />
                                            <p className='ml-1'> {genders}</p>
                                        </label>
                                    </div>
                                ))
                            }
                            <hr className='mt-2 mb-2' />

                        </div>
                        <div>
                            <h1 className='text-xl'>Brands</h1>
                            {
                                brand.map((brands, id) => (
                                    <div key={id} >
                                        <label className='flex'>
                                            <input type="checkbox" checked={selectedbrands.includes(brands)} onChange={() => { setSelectedbrands(selectedbrands.includes(brands) ? selectedbrands.filter((b) => b != brands) : [...selectedbrands, brands]) }} />
                                            <p className='ml-1'>{brands}</p>
                                        </label>
                                    </div>
                                ))
                            }
                            <hr className='mt-2 mb-2' />

                        </div>
                        <div>
                            <h1 className='text-xl'>Price</h1>
                            <input type='range' className='w-full' min={min} max={max} value={price[1]} onChange={(e) => { setPrice([min, parseInt(e.target.value)]) }} />
                            <div className='flex justify-between'>
                                <span>{price[0]}</span>
                                <span>{price[1]}</span>
                            </div>
                            <hr className='mb-2 mt-2' />
                        </div>
                    </div>
                    <div className='flex ml-2'>
                        <h1 className='text-xl'>Size</h1>
                        {
                            size.map((sizes, id) => (
                                <div key={id}  >
                                    <div>
                                        <input type='button' value={sizes} className='ml-1 mt-10 border p-3  m-1 hover:bg-black hover:text-white cursor-pointer' onClick={() => setSelectedSize(selectedsize.includes(sizes) ? selectedsize.filter((s) => s !== sizes) : [...selectedsize, sizes])} />
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
                <div >
                </div>
            </div>
            <div className="w-full h-full ">
                <h1 className="text-4xl font-bold text-center italic ">Shoes-{filteredproducts.length}</h1>
                <div className='max-w-screen max-h-screen grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2  gap-6 p-10 ' >
                    {
                        filteredproducts.map((product, id) =>
                        (

                            <div key={id} className="w-full  lg:w-[350px] border rounded-2xl p-4 m-3 text-center flex flex-col items-center shadow-md hover:shadow-lg transition-all duration-300">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full object-cover rounded-xl mb-3"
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
                                                className={`border w-8 h-8 m-1  transition-all duration-200 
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

    )
}
export default Shoes