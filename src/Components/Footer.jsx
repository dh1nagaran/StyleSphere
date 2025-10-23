import React from 'react'
import { MdOutlinePhoneIphone, MdOutlineEmail } from "react-icons/md";
import { BsInstagram, BsFacebook } from "react-icons/bs";
import { TfiLocationPin } from "react-icons/tfi";

const Footer = () => {
    return (
        <footer className="w-full bg-white border-t">

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between px-6 sm:px-10 py-10 gap-10 md:gap-6">


                <div className="flex flex-col md:w-1/2 items-center justify-center " id="footer-1">
                    <h1 className="text-2xl font-semibold mb-3 text-gray-900">Stylesphere</h1>
                    <p className="text-justify text-gray-700 leading-relaxed text-sm sm:text-base">
                        Thank you for visiting Stylesphere — your destination for stylish, comfortable, and trend-forward outfits for men and women.
                        Explore our collections, express your unique style, and stay inspired with the latest fashion.
                        Your journey to effortless style starts here.
                    </p>
                </div>


                <div className="flex flex-col w-full sm:flex-row justify-around md:w-1/2 gap-10 md:gap-20 " id="footer-2">

                    <div>
                        <h1 className="text-lg font-semibold mb-2 ">Contacts</h1>
                        <div className="flex items-center mt-3">
                            <MdOutlinePhoneIphone className="w-6 h-6 mr-2" />
                            <p>+91 6385789929</p>
                        </div>
                        <div className="flex items-center mt-3 ">
                            <MdOutlineEmail className="w-6 h-6 mr-2" />
                            <p>dhinagaran965@gmail.com</p>
                        </div>
                        <div className="flex items-center mt-3 ">
                            <TfiLocationPin className="w-6 h-6 mr-2" />
                            <p>Chennai</p>
                        </div>
                    </div>


                    <div>
                        <h1 className="text-lg font-semibold mb-2 ">Social Media</h1>
                        <a
                            href="https://www.instagram.com/dh1nagaran?igsh=Mm51dGEzZTYyYm1z"
                            className="flex items-center mt-3  hover:text-pink-600 transition-all"
                        >
                            <BsInstagram className="w-6 h-6 mr-2" />
                            <p>Instagram</p>
                        </a>
                        <a
                            href="https://www.facebook.com/share/1BPBwkaaqk/"
                            className="flex items-center mt-3  hover:text-blue-600 transition-all"
                        >
                            <BsFacebook className="w-6 h-6 mr-2" />
                            <p>Facebook</p>
                        </a>
                    </div>
                </div>
            </div>


            <div className=" w-full bg-gray-50 py-4 text-center text-s">
                © 2025 Designed by <span className="font-medium ">Dhinagaran S</span>
            </div>
        </footer>
    );
};

export default Footer;
