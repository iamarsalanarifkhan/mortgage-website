import Link from "next/link"

export const ProductCard = ({ product }) => {
  return (
    <article className="border border-gold p-8 bg-navy text-ivory rounded-2xl">
      <h3 className="text-2xl font-medium">{product.title}</h3>
      <p className="mt-4">{product.description}</p>
      <Link
        href={`/products/${product.slug}`}
        className="inline-block mt-6 text-gold"
      >
        Learn More →
      </Link>
    </article>
  );
};
