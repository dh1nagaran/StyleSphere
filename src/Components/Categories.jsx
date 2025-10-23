import React from 'react';
import { useNavigate } from 'react-router-dom';

const Categories = () => {
    const navigate = useNavigate();

    return (
        <div className="p-6 md:p-10 flex flex-col items-center text-justify bg-white" id="cat-1">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-center text-gray-900">
                Categories
            </h1>

            <p className="max-w-5xl  leading-relaxed text-justify sm:text-lg text-gray-700">
                At Stylesphere, fashion is all about expressing who you are. Explore our diverse range of
                topwear, bottomwear, shoes, and accessories crafted for every mood and moment. Mix and match
                your favorites to create a look that’s uniquely yours — whether you love minimal streetwear
                or classy elegance, we’ve got something for everyone.
            </p>


            <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12 w-full max-w-7xl"
                id="cat-contain"
            >
                {[
                    {
                        title: "Topwear",
                        img: "https://static.zara.net/assets/public/9a0f/28a0/1ee84dae93ba/3569221a5cc8/01063305420-p/01063305420-p.jpg?ts=1749725482266&w=1024",
                        desc: "Elevate your style with Stylesphere’s versatile topwear collection. From crisp shirts and trendy blouses to stylish jackets, each piece combines comfort with fashion-forward design.",
                        path: "/topwear",
                    },
                    {
                        title: "Bottomwear",
                        img: "https://m.media-amazon.com/images/I/7103GFSNNZL._UY1100_.jpg",
                        desc: "Discover Stylesphere’s bottomwear collection — from sleek trousers and denim classics to chic skirts and comfy joggers. Designed for all-day comfort and effortless style.",
                        path: "/bottomwear",
                    },
                    {
                        title: "Shoes",
                        img: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/e90ccffa-5cde-4a15-8eb1-490519e16aa1/WMNS+AIR+JORDAN+1+RETRO+HI+OG.png",
                        desc: "Step into comfort and style with Stylesphere’s footwear. From sneakers and loafers to elegant heels and boots — designed for confidence and comfort every step of the way.",
                        path: "/shoes",
                    },
                    {
                        title: "Accessories",
                        img: "https://michaelkors.scene7.com/is/image/MichaelKors/MK9202-0710_1?$medium$",
                        desc: "Complete your look with Stylesphere’s accessories — from statement jewelry to elegant bags. The perfect finishing touch to make your outfit shine.",
                        path: "/accessories",
                    },
                ].map((cat, index) => (
                    <div
                        key={index}
                        className="border p-6 bg-white flex flex-col items-center text-center rounded-2xl shadow-md "
                    >
                        <img
                            src={cat.img}
                            className="h-full  object-cover rounded-xl mb-4"
                            alt={cat.title}
                        />
                        <h2 className="text-xl md:text-2xl font-semibold mb-3 text-gray-900">{cat.title}</h2>
                        <p className="text-sm sm:text-base text-gray-700">{cat.desc}</p>
                        <button
                            className="mt-6 hover:underline font-semibold text-black-600"
                            onClick={() => navigate(cat.path)}
                        >
                            Shop now →
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Categories;
