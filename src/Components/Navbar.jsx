import React from 'react'
import { RiHeart3Line, RiShoppingBagLine } from "react-icons/ri";
import { CiMenuFries } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';

const Navbar = ({ click, setClick, setTopclick }) => {
    const navigate = useNavigate();

    const handleclick = () => {
        setClick({
            left: "0%",
            transition: "all 1s ease",
        });
    };

    return (
        <div className="w-full " style={{ height: "150px" }}>
            <div
                className="
          flex justify-between items-center 
          px-4 sm:px-6 md:px-10 
          h-full
          max-w-7xl mx-auto
        "
                id="nav-1"
            >

                <div className="flex items-center" id="nav-2">
                    <CiMenuFries
                        className="w-7 h-7 sm:w-8 sm:h-8 cursor-pointer"
                        onClick={handleclick}
                    />
                </div>


                <div className="flex-1 text-center" id="nav-3">
                    <h1
                        className="
              text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
              italic font-semibold cursor-pointer
            "
                        onClick={() => navigate("/")}
                    >
                        Stylesphere
                    </h1>
                </div>

                <div
                    className="
            flex items-center justify-end gap-4 
            sm:gap-6 md:gap-8 
            mr-2 sm:mr-4 md:mr-10
          "
                    id="nav-4"
                >
                    <RiHeart3Line
                        className="w-7 h-7 sm:w-8 sm:h-8 cursor-pointer"
                        id="nav-icon-1"
                        onClick={() => navigate("/wish")}
                    />
                    <RiShoppingBagLine
                        className="w-7 h-7 sm:w-8 sm:h-8 cursor-pointer"
                        id="nav-icon-2"
                        onClick={() => navigate("/cart")}
                    />
                </div>
            </div>
        </div>
    );
};

export default Navbar;
