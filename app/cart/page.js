"use client";
// CartPage.js
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/hooks/useCart";
import { CartItemMobile, CartItemDesktop } from "@/components/CartItem";
import Link from "next/link";

export default function CartPage() {
  const { items, clearCart } = useCart();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const formattedTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(total);
  // Empty cart state
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-ivory px-6 py-16 md:px-32 md:py-24 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-md"
        >
          <h1 className="text-[2rem] md:text-[2.5rem] mb-6">
            YOUR CART IS EMPTY
          </h1>

          <p className="text-sm tracking-wider opacity-60 mb-8">
            Discover our collection of timeless pieces
          </p>

          <Link href="/catalog">
            <motion.button
              className="button-primary bg-charcoal text-ivory py-4 px-10 text-sm tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-200"
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
            >
              CONTINUE SHOPPING
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-ivory px-6 py-16 md:px-32 md:py-12 ">
      <h1 className="text-[2rem] md:text-[2.5rem] text-center my-12 md:mb-16">
        SHOPPING CART
      </h1>

      {/* // Mobile Layout */}
      <div className="flex md:hidden flex-col gap-6">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <CartItemMobile key={item.id} item={item} />
          ))}
        </AnimatePresence>

        <div className="text-center my-8">
          <h2 className="text-2xl">TOTAL: {formattedTotal}</h2>
        </div>

        <motion.button
          className="button-primary w-full bg-charcoal text-ivory py-5 px-6 flex items-center justify-center gap-2"
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15 }}
        >
          CHECKOUT NOW
          <span className="text-xl">→</span>
        </motion.button>
      </div>
      {/* // Desktop Layout */}
      <div className="hidden md:block">
        <div className="grid grid-cols-[1fr_1fr_1fr_0.8fr_1fr_0.8fr_0.5fr] gap-8 pb-4  text-[0.7rem] font-medium tracking-widest uppercase  opacity-50">
          <div className="">PRODUCT</div>
          <div className=""></div>
          <div className="">COLOUR</div>
          <div className="">SIZE</div>
          <div className="">UNITS</div>
          <div className="">AMOUNT</div>
          <div></div>
        </div>

        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <CartItemDesktop key={item.id} item={item} />
          ))}
        </AnimatePresence>

        {items.length > 0 && (
          <button
            onClick={clearCart}
            className="flex items-center gap-2 text-xs tracking-wider  mt-6 mb-12 hover:text-red-700"
          >
            Delete all
            <span className="text-lg">×</span>
          </button>
        )}

        <div className="flex justify-between items-center mt-12">
          <h2 className="text-[1.8rem]">TOTAL: {formattedTotal}</h2>

          <motion.button
            className="button-primary px-10 py-4 bg-charcoal text-ivory text-sm tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-200"
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
          >
            CHECKOUT NOW
            <span className="text-lg">→</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
