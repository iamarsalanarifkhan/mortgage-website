import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-navy text-ivory px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold">Mortgage</h2>
          <p>Helping you find the right mortgage solution.</p>
        </div>

        <div>
          <h3 className="text-lg font-bold">Quick Links</h3>
          <nav className="flex flex-col gap-2">
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/products">Products</Link>
            <Link href="/calculator">Calculator</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact Us</Link>
          </nav>
        </div>

        <div>
          <h3 className="text-lg font-bold">Contact Us</h3>
          <p>Dubai, UAE</p>
          <p>info@example.com</p>
          <p>+971 XX XXX XXXX</p>
        </div>
      </div>

      <div className="border-t border-gold mt-8 pt-4 text-center text-sm">
        © 2026 Mortgage. All rights reserved.
      </div>
    </footer>
  );
};
