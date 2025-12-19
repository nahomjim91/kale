import ProductCard from "../KALProductCard";

export default function FeatuerProducts() {
  const products = [
    {
      id: 1,
      name: "FAUX SUEDE ANIMAL PRINT JACKET",
      price: "$24",
      image:
        "/images/products/4.png",
    },
    {
      id: 2,
      name: "WAISTCOAT WITH CONTRAST PIPING",
      price: "$24",
      image:
        "/images/products/5.png",
    },
    {
      id: 3,
      name: "OVERSIZED LINEN BLAZER",
      price: "$32",
      image:
        "/images/products/6.png",
    },
    {
      id: 4,
      name: "KNITTED SWEATER BODYSUIT",
      price: "$24",
      image:
        "/images/products/7.png",
    },
  ];
  return (
    <div className="bg-ivory py-12 md:py-20 px-4 md:px-12  ">
      <div className="">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
          {products.map((product, index) => (
            <div key={product.id} className={index >= 3 ? "md:hidden" : ""}>
              <ProductCard product={product} index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
