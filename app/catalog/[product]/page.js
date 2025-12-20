"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products";
import { useParams } from "next/navigation";
import { useCart } from "@/hooks/useCart";

const ProductDetailPage = () => {
  const [selectedSize, setSelectedSize] = useState("S");
  const [mainImage, setMainImage] = useState(0);
  const params = useParams();
  const slug = params["product"];
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const product = products.find((product) => product.slug === slug);

  const sizes = ["XS", "S", "M", "L", "XL"];

  const similarProducts = products
    .filter((product) => product.slug !== slug)
    .slice(0, 4);

  return (
    <div className="bg-ivor min-h-screen pt-20 md:pt-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-8 md:py-12">
        {/* Product Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-16 md:mb-24">
          {/* Left: Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="aspect-[3/4] bg-gray-100 overflow-hidden"
            >
              <img
                src={product.images[mainImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Thumbnail Grid */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-4 gap-4"
            >
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setMainImage(index)}
                  className={`aspect-[3/4] bg-gray-100 overflow-hidden transition-opacity duration-200 ${
                    mainImage === index
                      ? "opacity-100"
                      : "opacity-50 hover:opacity-75"
                  }`}
                >
                  <img
                    src={img}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </motion.div>
          </div>

          {/* Right: Product Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Product Name */}
              <h1
                className="text-2xl md:text-3xl  tracking-[0.08em] uppercase text-charcoal mb-6"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {product.name}
              </h1>

              {/* Price */}
              <p
                className="text-xl md:text-2xl font-medium text-charcoal mb-8"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {product.price}
              </p>

              {/* Description & Summary */}
              <div className="grid md:grid-cols-2 gap-8 mb-10 pb-10 border-b border-charcoal/10">
                <div>
                  <h3
                    className="text-xs tracking-[0.2em] uppercase text-charcoal mb-4"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Description
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-charcoal"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {product.description}
                  </p>
                </div>

                <div>
                  <h3
                    className="text-xs tracking-[0.2em] uppercase text-charcoal mb-4"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Summary
                  </h3>
                  <div
                    className="space-y-2 text-sm text-charcoal"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    <p>Color: {product.summary.color}</p>
                    <p>Height of model: {product.summary.height}</p>
                    <p>{product.summary.size}</p>
                  </div>
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h3
                    className="text-xs tracking-[0.2em] uppercase text-charcoal"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Choose your size
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 border transition-colors duration-200 ${
                        selectedSize === size
                          ? "border-charcoal bg-charcoal text-ivory"
                          : "border-charcoal/30 text-charcoal hover:border-charcoal"
                      }`}
                    >
                      <span
                        className="text-sm tracking-wide"
                        style={{ fontFamily: "var(--font-sans)" }}
                      >
                        {size}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart Button */}
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="w-full py-4 bg-charcoal text-ivory text-sm tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-200"
              >
                {justAdded ? "✓ ADDED" : "ADD TO CART"}
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Similar Items Section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            className="text-xl md:text-2xl tracking-[0.08em] uppercase text-charcoal mb-8 md:mb-12"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            SIMILAR ITEMS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mb-12">
            {similarProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* More Button */}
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
        </motion.section>
      </div>
    </div>
  );
};

export default ProductDetailPage;
