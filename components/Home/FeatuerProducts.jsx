import ProductCard from "../ProductCard";
import products from "@/data/products";

export default function FeatuerProducts() {
  const featuerProducts = products.slice(0, 3);
  return (
    <div className="bg-ivory py-12 md:py-20 px-4 md:px-12  ">
      <div className="">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
          {featuerProducts.map((product, index) => (
            <div key={product.id} className={index >= 3 ? "md:hidden" : ""}>
              <ProductCard product={product} index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
