import React from 'react';
import men from '../image/men3.jpg';
import women from '../image/women5.jpg';

const Collection = () => {
    return (
        <div className="px-4 py-10">
            <h1 className="text-4xl sm:text-5xl md:text-6xl text-center font-bold mb-10">
                Collections
            </h1>
            <div className="flex flex-col md:flex-row text-justify ">

                <div className="flex flex-col md:w-1/2">
                    <img
                        src={men}
                        className="w-full h-72 sm:h-80 md:h-[496px] object-cover shadow-md"
                        alt="Men's Collection"
                    />
                    <h2 className="text-center mt-4 text-2xl ">
                        Men's Collection
                    </h2>
                    <p className="p-2 text-gray-700 text-base sm:text-lg leading-relaxed ">
                        Discover the essence of modern masculinity with Stylesphere’s Men’s Collection.
                        From sharp shirts and cool tees to durable denim and premium sneakers, our pieces are
                        designed for comfort and confidence. Every stitch reflects quality and contemporary
                        design — perfect for both casual and formal days. Step out in style with fashion that
                        keeps you looking effortlessly bold. Because real style never fades.
                    </p>
                </div>

                <div className="flex flex-col md:w-1/2">
                    <img
                        src={women}
                        className="w-full h-72 sm:h-80 md:h-[496px] object-cover shadow-md"
                        alt="Women's Collection"
                    />
                    <h2 className="text-center mt-4 text-2xl ">
                        Women's Collection
                    </h2>
                    <p className="p-2 text-gray-700 text-base sm:text-lg leading-relaxed">
                        Elevate your look with Stylesphere’s stunning Women’s Collection — where elegance
                        meets everyday comfort. Explore chic tops, flowy dresses, stylish bottoms, and statement
                        shoes that let you express your individuality. Each piece is designed to inspire
                        confidence and capture attention. From timeless classics to trendy new arrivals,
                        find everything you need to own your style. Be bold, be beautiful, be you.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Collection;
