import Link from "next/link";

const ProductLayout = ({ children }) => {
  return (
    <section>
      <aside>Mortgage Products Sidebar</aside>
      <nav>
        <Link href="/products/first-time-buyer">First Time Buyer</Link>
        {" | "}
        <Link href="/products/refinance">Refinance</Link>
      </nav>
      {children}
    </section>
  );
};

export default ProductLayout;
