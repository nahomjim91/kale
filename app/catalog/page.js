"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";

const CatalogSection = () => {
  const [activeCategory, setActiveCategory] = useState("WOMAN");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    size: false,
    colour: false,
    additional: false,
    price: false,
  });

  const [selectedFilters, setSelectedFilters] = useState({
    size: [],
    colour: [],
    additional: [],
    price: [],
  });

  const filterOptions = {
    size: ["XS", "S", "M", "L", "XL", "XXL"],
    colour: ["Black", "White", "Beige", "Brown", "Gray", "Navy"],
    additional: ["New Arrivals", "Sale", "Featured", "In Stock"],
    price: ["Under $20", "$20 - $40", "$40 - $60", "Over $60"],
  };

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters((prev) => {
      const currentFilters = prev[filterType];
      if (currentFilters.includes(value)) {
        return {
          ...prev,
          [filterType]: currentFilters.filter((item) => item !== value),
        };
      } else {
        return {
          ...prev,
          [filterType]: [...currentFilters, value],
        };
      }
    });
  };

  const resetFilters = () => {
    setSelectedFilters({
      size: [],
      colour: [],
      additional: [],
      price: [],
    });
  };

  const categories = ["WOMAN", "MAN", "KIDS", "SALE"];

  const products = [
    {
      id: 1,
      name: "WAISTCOAT WITH CONTRAST PIPING",
      price: "$24",
      image:
        "/images/products/10.png",
    },
    {
      id: 2,
      name: "ANIMAL PRINT OVERSIZED JACKET",
      price: "$24",
      image:
        "/images/products/11.png",
    },
    {
      id: 3,
      name: "FAUX SUEDE ANIMAL PRINT JACKET",
      price: "$26",
      originalPrice: "$12",
      image:
        "/images/products/12.png",
        
    },
    {
      id: 4,
      name: "KNITTED SWEATER WITH KNOT",
      price: "$14",
      originalPrice: "$20",
      image:
        "/images/products/4.png",
        
    },
    {
      id: 5,
      name: "JEANS ZW PREMIUM NEW CHINO",
      price: "$20",
      image:
        "/images/products/5.png",
        
    },
    {
      id: 6,
      name: "OVERSHIRT WITH POCKETS",
      price: "$32",
      image:
        "/images/products/6.png",
        
    },
    {
      id: 7,
      name: "FROCK COAT WITH ZIPS",
      price: "$42",
      image:
        "/images/products/7.png",
        
    },
    {
      id: 8,
      name: "TEXTURED SWEATER WITH THREAD",
      price: "$16",
      image:
        "/images/products/8.png",
        
    },
    {
      id: 9,
      name: "LACE-TRIMMED SATIN JUMPSUIT",
      price: "$16",
      image:
        "/images/products/9.png",
        
    },
  ];

  const toggleFilter = (filterName) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: !prev[filterName],
    }));
  };

  return (
    <div className="bg-ivory min-h-screen py-6 md:py-12 mt-0">
      <div className=" px-8 md:px-12">
        {/* Category Tabs - Desktop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex justify-center items-end gap-12 md:gap-16 mb-12 border-b border-charcoal/10 pb-6 sticky top-0 bg-ivory z-30 h-[18vh]"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`text-lg tracking-[0.2em] uppercase transition-colors duration-200 font-serif ${
                activeCategory === category
                  ? ""
                  : " opacity-40 hover:opacity-100"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Category Tabs - Mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex md:hidden justify-between pb-6 sticky top-0 bg-ivory z-30 pt-20 "
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`text-lg tracking-[0.15em] uppercase transition-colors duration-200 font-serif ${
                activeCategory === category ? " " : "  opacity-40"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Sidebar Filters - Desktop */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block w-64 shrink-0"
          >
            <div className="sticky top-36">
              <h3 className="text-sm tracking-[0.2em] uppercase  mb-8">
                Filters
              </h3>

              {/* Filter Options */}
              <div className="space-y-6">
                {Object.keys(filters).map((filterName) => (
                  <div
                    key={filterName}
                    className="border-b border-charcoal/10 pb-4"
                  >
                    <button
                      onClick={() => toggleFilter(filterName)}
                      className="w-full flex items-center justify-between  hover:text-gold transition-colors duration-200"
                    >
                      <span className="text-xs tracking-[0.15em] uppercase">
                        {filterName}
                      </span>
                      {filters[filterName] ? (
                        <Minus size={14} strokeWidth={1.5} />
                      ) : (
                        <Plus size={14} strokeWidth={1.5} />
                      )}
                    </button>

                    <AnimatePresence>
                      {filters[filterName] && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="mt-4 space-y-2 grid grid-cols-2"
                        >
                          {filterOptions[filterName].map((option) => (
                            <label
                              key={option}
                              className="flex items-center gap-2 cursor-pointer group"
                            >
                              <input
                                type="checkbox"
                                className="w-3 h-3 cursor-pointer accent-charcoal text-ivory"
                                checked={selectedFilters[filterName].includes(
                                  option
                                )}
                                onChange={() =>
                                  handleFilterChange(filterName, option)
                                }
                              />
                              <span className="text-xs  group-hover:text-gold transition-colors duration-200">
                                {option}
                              </span>
                            </label>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* Reset Button */}
              <button
                onClick={resetFilters}
                className="mt-8 text-xs tracking-[0.2em] uppercase  hover:text-gold transition-colors duration-200"
              >
                Reset all
              </button>
            </div>
          </motion.aside>

          {/* Mobile Filters Bar */}
          <div className="flex md:hidden items-center justify-between mb-6 pb-4 pt-10 border-b border-charcoal/10 sticky top-30 bg-ivory z-30">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="text-xs tracking-[0.2em] uppercase "
            >
              Filters
            </button>

            <div className="flex items-center gap-4">
              <span className="text-xs tracking-[0.15em] uppercase ">Size</span>
              <button className="">
                <Plus size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Mobile Filters Overlay */}
          <AnimatePresence>
            {mobileFiltersOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-50 bg-ivory md:hidden"
              >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-charcoal/10">
                  <span className="text-sm tracking-[0.2em] uppercase ">
                    Filters
                  </span>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className=""
                  >
                    <X size={24} strokeWidth={1.5} />
                  </button>
                </div>

                {/* Filter Content */}
                <div className="px-6 py-8 space-y-6 overflow-y-auto h-[calc(100vh-140px)]">
                  {Object.keys(filters).map((filterName) => (
                    <div
                      key={filterName}
                      className="border-b border-charcoal/10 pb-6"
                    >
                      <button
                        onClick={() => toggleFilter(filterName)}
                        className="w-full flex items-center justify-between "
                      >
                        <span className="text-sm tracking-[0.15em] uppercase">
                          {filterName}
                        </span>
                        {filters[filterName] ? (
                          <Minus size={16} strokeWidth={1.5} />
                        ) : (
                          <Plus size={16} strokeWidth={1.5} />
                        )}
                      </button>

                      <AnimatePresence>
                        {filters[filterName] && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                              duration: 0.3,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          className="mt-4 space-y-2 grid grid-cols-2"
                          >
                            {filterOptions[filterName].map((option) => (
                              <label
                                key={option}
                                className="flex items-center gap-3 cursor-pointer group"
                              >
                                <input
                                  type="checkbox"
                                className="w-3 h-3 cursor-pointer accent-charcoal text-ivory"
                                  checked={selectedFilters[filterName].includes(
                                    option
                                  )}
                                  onChange={() =>
                                    handleFilterChange(filterName, option)
                                  }
                                />
                                <span className="text-sm  group-hover:text-gold transition-colors duration-200">
                                  {option}
                                </span>
                              </label>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="absolute bottom-0 left-0 right-0 px-6 py-5 border-t border-charcoal/10 bg-ivory flex items-center justify-between">
                  <button
                    onClick={resetFilters}
                    className="text-xs tracking-[0.2em] uppercase  hover:text-gold transition-colors duration-200"
                  >
                    Reset all
                  </button>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="px-8 py-3 border border-charcoal text-xs tracking-[0.2em] uppercase  hover:border-gold hover:text-gold transition-colors duration-200"
                  >
                    Apply
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>

            {/* Load More Button */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center mt-12 md:mt-16"
            >
              <button className="flex items-center gap-3  hover:text-gold transition-colors duration-200">
                <span className="text-sm tracking-[1em] font-semibold font-serif uppercase">
                  MORE
                </span>
                <div className="w-12 h-0.5 bg-current" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CatalogSection;
