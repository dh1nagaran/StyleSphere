import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { removeItem, updateItem } from '../Databaase/Store/CartSlice';

const Cart = () => {
    const product = useSelector((state) => state.cart);
    const [click, setClick] = useState({ left: '-100%', backgroundColor: 'white' });
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleQtyChange = (id, action) => {
        const item = product.find((p) => p.id === id);
        if (!item) return;
        const newQty = action === 'inc' ? item.quantity + 1 : item.quantity - 1;

        if (newQty > 0) {
            dispatch(updateItem({ id, quantity: newQty }));
        } else {
            dispatch(removeItem(id));
        }
    };

    const totalAmount = product.reduce((acc, item) => acc + item.price * item.quantity, 0);

    if (product.length === 0) {
        return (
            <div>
                <Navbar click={click} setClick={setClick} />
                <Sidebar click={click} setClick={setClick} />
                <div>
                    <h1 className="flex text-4xl p-3 items-center justify-center italic w-screen font-bold">
                        Your Cart
                    </h1>
                </div>
                <div className="flex flex-col items-center justify-center h-screen text-4xl">
                    <h1>Cart Is Empty !</h1>
                    <p className="mt-8">Add Something : )</p>
                    <button
                        className="border p-4 w-fit h-fit cursor-pointer mt-10"
                        onClick={() => navigate('/')}
                    >
                        Home
                    </button>
                </div>
            </div>
        );
    } else {
        return (
            <div>
                <Navbar click={click} setClick={setClick} />
                <Sidebar click={click} setClick={setClick} />
                <h1 className="flex text-3xl text-center items-center justify-center font-semibold mt-4">
                    Your Cart
                </h1>

                <div className="flex flex-col lg:flex-row p-4 gap-4 w-full">
                    <div className="flex flex-col w-full lg:w-3/4">
                        {product.map((products, id) => (
                            <div
                                key={id}
                                className="flex flex-col sm:flex-row border rounded-md p-4 mb-4 items-center sm:items-start"
                            >
                                <img
                                    src={products.image}
                                    alt={products.name}
                                    className="h-[250px] w-[250px] object-cover rounded-md"
                                />
                                <div className="flex flex-col sm:ml-6 mt-4 sm:mt-0 text-base w-full items-center justify-center">
                                    <p className="font-medium">{products.name}</p>
                                    <p className=" mt-1">{products.brand}</p>
                                    <p className="mt-2">Price: ₹{products.price}</p>
                                    <p className="mt-2">Size: {products.selectedSize}</p>
                                    <div className="mt-3 flex">
                                        <p className='mr-4 mt-5'>Qty:</p>
                                        <div className="flex justify-center sm:justify-start mt-2 border p-2 w-[120px]">
                                            <button
                                                className="w-8 h-8 text-lg"
                                                onClick={() => handleQtyChange(products.id, 'inc')}
                                            >
                                                +
                                            </button>
                                            <p className="w-8 h-8 text-center p-1">{products.quantity}</p>
                                            <button
                                                className="w-8 h-8 text-lg"
                                                onClick={() => handleQtyChange(products.id, 'dec')}
                                            >
                                                -
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex justify-center sm:justify-start gap-4 mt-4">
                                        <button className="border rounded p-2 w-[100px]">Purchase</button>
                                        <button
                                            onClick={() => dispatch(removeItem(products.id))}
                                            className="border rounded p-2 w-[100px]"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="border rounded-md w-full lg:w-1/3 h-fit p-6 flex flex-col">
                        <h1 className="text-xl font-semibold mb-4">Order Summary:</h1>
                        <h1 className="mb-3 text-base">Total amount: ₹{totalAmount}</h1>
                        <button
                            className="w-1/2 border p-2 text-base"
                            onClick={() => window.alert('Proceed to checkout')}
                        >
                            Checkout
                        </button>
                    </div>
                </div>
            </div>
        );
    }
};

export default Cart;
