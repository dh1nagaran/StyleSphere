import React from 'react';
import { RiShoppingBagLine, RiSearch2Line } from "react-icons/ri";
import { CiMenuFries } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';

const Bottomnav = ({ click, setClick, search, setSearch }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        setClick({
            left: "0%",
            transition: "all 2s ease",
        });
    };

    const changeValue = (e) => {
        setSearch(e.target.value);
    };

    return (
        <div className="w-full shadow-sm  bg-white my-4">
            <div className="flex flex-wrap  h-[150px] items-center justify-between  px-6 py-4 gap-4 md:gap-6">

                {/* Menu Icon */}
                <div className="flex justify-center items-center w-1/6 md:w-auto">
                    <CiMenuFries
                        className="w-8 h-8 md:w-10 md:h-10 cursor-pointer"
                        onClick={handleClick}
                    />
                </div>

                {/* Centered Heading */}
                <div className="flex-1 flex justify-center">
                    <h1
                        className="text-4xl md:text-6xl italic font-semibold cursor-pointer text-center w-full"
                        onClick={() => navigate("/")}
                        id="bottomnav"
                    >
                        Stylesphere
                    </h1>
                </div>

                {/* Search & Cart */}
                <div className="flex items-center justify-end gap-3 md:gap-6 w-full md:w-auto mt-2 md:mt-0">
                    <div className="flex border rounded-md items-center px-3 py-1 w-full md:w-80 h-12">
                        <input
                            type="text"
                            className="flex-1 border-none outline-none h-full px-2 text-base"
                            value={search}
                            onChange={changeValue}
                            placeholder="Search"
                        />
                        <RiSearch2Line className="w-7 h-7 cursor-pointer" />
                    </div>
                    <div
                        className="flex justify-center items-center cursor-pointer"
                        onClick={() => navigate("/cart")}
                    >
                        <RiShoppingBagLine className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Bottomnav;
