import React, { useState, useEffect } from "react";
import api from "../../Databaase/conn.js";
import Topnav from "./Topnav.jsx";
import { RiCloseLine } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { addItem } from "../../Databaase/Store/CartSlice.js";
import useProducts from "../../Databaase/conn.js";
import { wishitem } from "../../Databaase/Store/Wishslice.js";
import { RiHeart3Line } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import product from '../../Databaase/topwear.json'
const Topwear = () => {


    //For local host - let {top}=useProducts()


    const brand = [...new Set(product.products.map((prev) => prev.brand))];
    const gender = [...new Set(product.products.map((prev) => prev.gender))];
    const sizes = [...new Set(product.products.flatMap((prev) => prev.sizes))];


    const [price, setPrice] = useState([0, 0]);
    const [min, setMin] = useState(0);
    const [max, setMax] = useState(0);

    useEffect(() => {
        if (product.products.length > 0) {
            const prices = product.products.map(p => p.price);
            setMin(Math.min(...prices));
            setMax(Math.max(...prices));
            setPrice([Math.min(...prices), Math.max(...prices)]);
        }
    }, [product.products]);
    const name = [...new Set(product.products.map((n) => n.name))]



    const [selectedbrands, setSelectedBrand] = useState([]);
    const [selectedgenders, setSelectedgenders] = useState([]);
    const [selectedsizes, setSelectedSize] = useState([])
    const [search, setSearch] = useState("")
    const [select, setSelect] = useState([])




    const filteredproducts = product.products.filter((products) => {
        const match = products.brand.toLowerCase().includes(search.toLowerCase()) || products.name.toLowerCase().includes(search.toLowerCase())
            || products.gender.toLowerCase().includes(search.toLowerCase());
        const matchbrand = selectedbrands.length == 0 || selectedbrands.includes(products.brand);
        const matchgender = selectedgenders.length == 0 || selectedgenders.includes(products.gender)
        const matchprice = price[0] <= products.price && price[1] >= products.price;
        const matchsize = selectedsizes.length == 0 || products.sizes.some((size) => selectedsizes.includes(size));
        return matchbrand && matchgender && matchprice && matchsize && match;
    });
    const [click, setClick] = useState({ left: "-100%" })
    let handleClick = () => {
        setClick({
            left: "-100%",
            transition: "all 2s ease",
        })

    }
    const [colors, setColors] = useState({ backgroundColor: "white" })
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
        <div >

            <div >
                <Topnav click={click} setClick={setClick} search={search} setSearch={setSearch} />
            </div>
            <div className="flex" >
                <div className="w-70 h-screen border p-1  absolute bg-white" style={click}>

                    <div className='w-full flex justify-end' >
                        <RiCloseLine className='w-8 h-8 cursor-pointer' onClick={handleClick} />
                    </div>
                    <h1 className="text-3xl text-center mt-1">Filters</h1>
                    <hr className="mt-4 mb-4" />


                    <div>
                        <h1 className="text-xl mb-2">Gender</h1>
                        {gender.map((genders, id) => (
                            <div key={id} className="flex">
                                <label className="flex">
                                    <input type="checkbox" checked={selectedgenders.includes(genders)}
                                        onChange={() => setSelectedgenders(selectedgenders.includes(genders) ? selectedgenders.filter((g) => g !== genders) : [...selectedgenders, genders])} />
                                    <p className="ml-1">{genders}</p>
                                </label>
                            </div>
                        ))}
                    </div>
                    <hr className="mt-4 mb-4" />


                    <div>
                        <h1 className="text-xl mb-2">Brands</h1>
                        {brand.map((brands, id) => (
                            <div key={id}>
                                <label className="flex">
                                    <input type="checkbox" value={brands} checked={selectedbrands.includes(brands)}
                                        onChange={() => setSelectedBrand(selectedbrands.includes(brands) ? selectedbrands.filter((b) => b !== brands) : [...selectedbrands, brands])} />
                                    <p className="ml-1">{brands}</p>
                                </label>
                            </div>
                        ))}
                    </div>
                    <hr className="mt-4 mb-4" />


                    <div>
                        <h1 className="text-xl mb-2">Price</h1>
                        <input
                            type="range"
                            value={price[1]}
                            min={min}
                            max={max}
                            onChange={(e) => {
                                setPrice([min, parseInt(e.target.value)]);
                            }}
                            className="w-full"
                        />
                        <div className="flex justify-between">
                            <span>Rs.{price[0]}</span>
                            <span>Rs.{price[1]}</span>
                        </div>
                    </div>
                    <hr className="mt-4 mb-4" />


                    <div className="p-2 mt-4 flex">
                        <h1 className="text-xl">Size</h1>
                        {sizes.map((size, id) => (
                            <div key={id}>
                                <br />
                                <input type="button" value={size} name={size} onClick={() => setSelectedSize(selectedsizes.includes(size) ? selectedsizes.filter((s) => s !== size) : [...selectedsizes, size])} className="w-8 h-8 mt-4 p-1 border cursor-pointer m-2 hover:bg-black hover:text-white" />
                            </div>
                        ))}
                    </div>
                </div>


                <div className="w-full h-full ">
                    <h1 className="text-4xl font-bold text-center italic ">Topwears-{filteredproducts.length}</h1>
                    <div className='max-w-screen max-h-screen grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2  gap-6 p-10 ' id="item-container" >
                        {
                            filteredproducts.map((product, id) =>
                            (

                                <div key={id} className="w-full lg:w-[350px] border rounded-2xl p-4 m-3 text-center flex flex-col items-center shadow-md hover:shadow-lg transition-all duration-300" id="item-contain">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-[500px] object-cover rounded-xl mb-3" />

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
        </div >
    );
};

export default Topwear;
