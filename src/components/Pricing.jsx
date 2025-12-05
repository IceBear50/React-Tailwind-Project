import React, { useState } from "react";

const Pricing = () => {
  const [productCount, setProductCount] = useState(1);

  const starterPrice = Math.round(4000 * (productCount / 50));
  const businessPrice = Math.round(7500 * (productCount / 50));

  return (
    <section className="py-20 px-4">
      <div className="mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Pricing
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 ">
          {/* starter plan */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl text-gray-600 mb-4">Starting</h3>
            <p className="text-3xl mb-6">${starterPrice}/mo</p>
          </div>
          {/* business plan */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl text-gray-600 mb-4">Premium</h3>
            <p className="text-3xl mb-6">${businessPrice}/mo</p>
          </div>
        </div>
        {/* sliding line */}
        <div className="max-w-lg mx-auto">
          <p className="text-center text-gray-600 mb-4">
            {productCount} products
          </p>

          <div className="flex items-center gap-3 px-4">
            <span className="text-sm text-gray-600 min-w-6">1</span>
            <input
              className="flex-1 h-2 bg-gray-200 rounded-lg cursor-pointer"
              type="range"
              min="1"
              max="50"
              value={productCount}
              onChange={(e) => setProductCount(parseInt(e.target.value))}
            />
            <span className="text-sm text-gray-600 min-w-8">50</span>
          </div>
        </div>
        {/* last section */}
        <div className="flex flex-col items-center pt-10">
            <div className="flex text-center text-lg font-semibold pb-4">Ready to get started?</div>
            <div className="flex items-center text-center rounded-2xl bg-gradient-to-br   from-blue-400 via-blue-500 to-purple-600 w-28 h-14 justify-center shadow-lg text-white font-semibold hover:scale-105 active:scale-95 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 hover:shadow-xl transition-all duration-300">Get Started</div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
