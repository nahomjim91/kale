import { motion } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";

const ProductCard = ({ product, index }) => {
  const addToCart = useCart((state) => state.addToCart);
  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent Link navigation
    e.stopPropagation();
    addToCart(product);

    // Optional: Show a toast notification
    // toast.success('Added to cart!');
  };
  return (
    <Link href={`/catalog/${product.slug}`}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: 0.6,
          delay: index * 0.12,
          ease: [0.22, 1, 0.36, 1], // luxury easing
        }}
        className="group w-full will-change-transform"
      >
        {/* Product Image */}
        <div className="relative w-full aspect-120/200 md:aspect-450/600 overflow-hidden mb-3 md:mb-4">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-1 md:gap-2 text-charcoal">
          <h3
            className="text-[8px]  md:text-xs tracking-[0.15em] uppercase  leading-tight"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {product.name}
          </h3>

          <div className="flex items-center justify-between mt-1">
            <p className="text-xs md:text-base font-semibold ">
              {product.price}
            </p>

            <button
              onClick={handleAddToCart}
              className="text-[8px]  md:text-xs font-semibold tracking-[0.2em] uppercase  hover:text-gold transition-colors duration-200"
            >
              ADD TO CART
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
