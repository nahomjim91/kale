
// CartItem.js
import { motion } from 'framer-motion';
import { useCart } from '@/hooks/useCart';
import Link from 'next/link';

const fadeIn = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 8 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
};

export const CartItemMobile = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <motion.div
      {...fadeIn}
      className="relative bg-ivory p-6 flex gap-6 text-charcoal"
    >
      <button 
        onClick={() => removeItem(item.id)}
        className="absolute top-2 left-2 text-2xl  w-6 h-6 flex items-center justify-center"
      >
        ×
      </button>
      
      <Link href={`/catalog/${item.slug}`} className="flex-shrink-0 w-[140px] h-[200px] bg-gray-100">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover"
        />
      </Link>

      <div className="flex-1 flex flex-col gap-2">
        <h3 className="text-xs font-medium tracking-[0.08em] uppercase  leading-snug">
          {item.name}
        </h3>
        <p className="text-[0.65rem]  opacity-60 tracking-wider">
          REF. {item.ref}
        </p>

        <div className="flex flex-col gap-3 mt-auto">
          <select 
            value={item.size} 
            className="w-full p-2.5 border border-charcoal  text-xs tracking-wider"
            onChange={() => {}}
          >
            <option>{item.size}</option>
          </select>

          <div className="flex items-center justify-between border border-charcoal p-2.5">
            <button 
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="text-base w-6"
            >
              −
            </button>
            <span className="text-sm">{item.quantity}</span>
            <button 
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="text-base w-6"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-4">
          {item.originalPrice && (
            <span className="text-xs  opacity-50 line-through">
              ${item.originalPrice}
            </span>
          )}
          <span className="text-base font-semibold ">
            ${item.price}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export const CartItemDesktop = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <motion.div
      {...fadeIn}
      className="grid grid-cols-[1fr_1fr_1fr_0.8fr_1fr_0.8fr_0.5fr] gap-12 items-center py-8 border-b border-charcoal/10"
    >
      <div className="flex items-center gap-16">
        <Link href={`/catalog/${item.slug}`} className="w-28 h-30 bg-gray-100">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover"
          />
        </Link>
      </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-xs font-medium tracking-wider uppercase  leading-relaxed">
            {item.name}
          </h3>
          <p className="text-[0.65rem]  opacity-50 tracking-wider">
            REF. {item.ref}
          </p>
        </div>

      <div className="text-xs tracking-wider ">
        {item.color}
      </div>

      <div>
        <select 
          onChange={() => {}}
          value={item.size} 
          className="w-full max-w-20 p-2 border border-charcoal text-xs tracking-wider"
        >
          <option>{item.size}</option>
        </select>
      </div>

      <div className="flex items-center gap-4 border border-charcoal p-2 px-3 w-fit">
        <button 
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="text-sm w-5"
        >
          −
        </button>
        <span className="text-sm min-w-5 text-center">{item.quantity}</span>
        <button 
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="text-sm w-5"
        >
          +
        </button>
      </div>

      <div className="text-sm font-semibold ">
        ${item.price * item.quantity}
      </div>

      <button 
        onClick={() => removeItem(item.id)}
        className="text-2xl hover:text-red-600"
      >
        ×
      </button>
    </motion.div>
  );
};
