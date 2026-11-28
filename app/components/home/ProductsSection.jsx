import { products } from "@/data/products"
import { ProductCard } from "../ProductCard"

export const ProductsSection = () => {
  return (
    <section className="bg-ivory text-navy px-6 md:px-16 lg:px-24 py-16">
      <h2 className="text-3xl md:text-5xl font-light mb-10">
        Our Mortgage Solutions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

