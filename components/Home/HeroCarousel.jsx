import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const KALHeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const products = [
    {
      id: 1,
      name: "COLOUR BLOCK FAUX SUEDE T-SHIRT",
      price: "$15",
      image: "/images/products/1.png",
      thumbnail: "/images/products/1-thumbnail.png",
      layout: "middle-right",
      hight: "w-[150px]",
    },
    {
      id: 2,
      name: "MINIMAL LINEN BLEND SHIRT",
      price: "$28",
      image: "/images/products/2.png",
      thumbnail: "/images/products/2-thumbnail.png",
      layout: "top-left",
      hight: "w-[130px]",
    },
    {
      id: 3,
      name: "ORGANIC COTTON TEE",
      price: "$22",
      image: "/images/products/3.png",
      thumbnail: "/images/products/3-thumbnail.png",
      layout: "center",
      hight: "w-[120px]",
    },
  ];

  // Auto-advance carousel every 5 seconds
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % products.length);
//     }, 5000);

//     return () => clearInterval(timer);
//   }, [products.length]);

  const getTextPosition = (layout) => {
    switch (layout) {
      case "middle-right":
        return "absolute right-1 top-1/2 -translate-y-1/2 text-left";
      case "top-left":
        return "absolute left-6 top-8 text-left";
      case "center":
        return "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-right";
      default:
        return "";
    }
  };
  //
  return (
    <div className="absolute top-0   w-full min-h-screen  overflow-hidden">
      {/* Desktop Layout */}
      <div className="hidden md:flex items-center justify-center min-h-screen relative">
        {/* Left Side - Product Card (Animated) */}
        {/* <div className="absolute left-12 md:left-24 top-1/2 -translate-y-1/2 w-96 h-[50vh] bg-amber-200"></div> */}
        <div className="absolute left-12 md:left-24 top-1/2 -translate-y-1/2 w-72 h-[60vh]  bg-white overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={products[currentIndex].thumbnail}
                alt={products[currentIndex].name}
                className="w-full h-full object-cover"
              />

              <div className={getTextPosition(products[currentIndex].layout)}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className={`px-4 py-3 inline-block ${products[currentIndex].hight}`}
                >
                  <h3 className="text-[10px] tracking-[0.1em] uppercase font-light mb-1 font-serif ">
                    {products[currentIndex].name}
                  </h3>
                  <p className="text-sm font-semibold ">
                    {products[currentIndex].price}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Center - Logo (Static - No Animation) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <img
            src="/images/logo-primary.png"
            alt="KAL Logo"
            className="w-32 md:w-40"
          />
        </div>

        {/* Right Side - Hero Image (Animated) */}
        <div className="absolute right-0 top-0 w-[50%] h-screen overflow-hidden">
          <div
            className="px-2 h-full "
            style={{
              backgroundImage: `url('/images/design-product-cover/grain-texture.png')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                <img
                  src={products[currentIndex].image}
                  alt={products[currentIndex].name}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom - Indicators & Shop CTA (Static - No Animation) */}
        <div className="absolute  bottom-12 left-1/2 -translate-x-1/2 flex   items-center gap-8 w-full">
          {/* Line Indicators */}
          <div className="flex gap-4 w-[40vw] justify-center items-end pr-12">
            {products.map((_, index) => (
              <button
                key={index}
                // onClick={() => setCurrentIndex(index)}
                className="relative group"
              >
                <div
                  className={`w-0.5 transition-all duration-400 bg-charcoal ${
                    index === currentIndex ? "h-8" : "h-4 opacity-30"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Shop Text */}
          <div className="px-14">
            <button
              className="text-xs tracking-[0.3em] uppercase  hover:text-gold transition-colors duration-200"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              SHOP
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden flex flex-col min-h-screen pt-20 relative">
        {/* Background Hero Image (Behind, faded) */}
        <div className="absolute inset-0 top-0 overflow-hidden opacity-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 0 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full opacity-20"
            >
              <img
                src={products[currentIndex].image}
                alt={products[currentIndex].name}
                className="w-full h-full object-cover object-center scale-100"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Product Card (Centered) */}
        <div className="relative z-10 flex-1 flex items-start justify-center  px-6">
          <div className="relative overflow-hidden w-full flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="h-[70vh] p-8 flex flex-col items-center justify-center"
              >
                <div className="aspect-square mb-6 overflow-hidden h-full px-24">
                  <img
                    src={products[currentIndex].thumbnail}
                    alt={products[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center">
                  <h3
                    className="text-[11px] tracking-[0.15em] uppercase mb-2 "
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {products[currentIndex].name}
                  </h3>
                  <p
                    className="text-base font-medium "
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {products[currentIndex].price}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Section (Static - No Animation) */}
        <div className="relative z-10 flex flex-col items-center gap-6 pb-12">
          {/* Line Indicators */}
          <div className="flex gap-3 items-end">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className="relative"
              >
                <div
                  className={`w-0.5 transition-all duration-400 bg-charcoal ${
                    index === currentIndex ? "h-8" : "h-4 opacity-30"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Shop Text */}
          <button
            className="text-xs tracking-[0.3em] uppercase "
            style={{ fontFamily: "var(--font-sans)" }}
          >
            SHOP
          </button>
        </div>
      </div>
    </div>
  );
};

export default KALHeroCarousel;
