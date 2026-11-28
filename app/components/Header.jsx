"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  const pathname = usePathname();

  return (
    <header className="relative bg-navy text-ivory flex items-center justify-between px-6 py-4">
      <Link href="/">
        <Image
          src="/logoipsum-440.png"
          alt="Mortgage Logo"
          width={160}
          height={50}
        />
      </Link>

      {/* Desktop Navigation */}

      <nav className="hidden lg:flex items-center gap-2">
        <Link
          href="/"
          className={`px-4 py-2 rounded-md ${
            pathname === "/" ? "bg-ivory text-navy font-bold" : "text-ivory"
          }`}
        >
          Home
        </Link>

        <Link
          href="/about"
          className={`px-4 py-2 rounded-md ${
            pathname === "/about"
              ? "bg-ivory text-navy font-bold"
              : "text-ivory"
          }`}
        >
          About Us
        </Link>

        <div className="relative group">
          <Link
            href="/products"
            className={`block px-4 py-2 rounded-md ${
              pathname.startsWith("/products")
                ? "bg-ivory text-navy font-bold"
                : "text-ivory"
            }`}
          >
            Products ▾
          </Link>

          <div className="absolute top-full left-0 hidden group-hover:block bg-ivory text-navy w-56 shadow-lg z-50 rounded-md p-2">
            <Link
              href="/products/first-time-buyer"
              className={`block p-3 rounded-md ${
                pathname === "/products/first-time-buyer"
                  ? "bg-navy text-ivory font-bold"
                  : "text-navy"
              }`}
            >
              First Time Buyer
            </Link>

            <Link
              href="/products/refinance"
              className={`block p-3 rounded-md ${
                pathname === "/products/refinance"
                  ? "bg-navy text-ivory font-bold"
                  : "text-navy"
              }`}
            >
              Refinance
            </Link>
          </div>
        </div>

        <Link
          href="/calculator"
          className={`px-4 py-2 rounded-md ${
            pathname === "/calculator"
              ? "bg-ivory text-navy font-bold"
              : "text-ivory"
          }`}
        >
          Calculator
        </Link>

        <Link
          href="/blog"
          className={`px-4 py-2 rounded-md ${
            pathname === "/blog" ? "bg-ivory text-navy font-bold" : "text-ivory"
          }`}
        >
          Blog
        </Link>

        <Link
          href="/contact"
          className={`px-4 py-2 rounded-md ${
            pathname === "/contact"
              ? "bg-ivory text-navy font-bold"
              : "text-ivory"
          }`}
        >
          Contact Us
        </Link>
      </nav>

      {/* Hamburger Button */}

      <button
        className="lg:hidden text-2xl"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Mobile Navigation */}

      {isOpen && (
        <nav className="lg:hidden absolute top-full left-0 w-full bg-navy text-ivory flex flex-col gap-2 p-6 z-50">
          <Link
            href="/"
            className={`px-4 py-2 rounded-md ${
              pathname === "/" ? "bg-ivory text-navy font-bold" : "text-ivory"
            }`}
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={`px-4 py-2 rounded-md ${
              pathname === "/about"
                ? "bg-ivory text-navy font-bold"
                : "text-ivory"
            }`}
            onClick={() => setIsOpen(false)}
          >
            About Us
          </Link>

          <div>
            <button
              className={`w-full text-left px-4 py-2 rounded-md ${
                pathname.startsWith("/products")
                  ? "bg-ivory text-navy font-bold"
                  : "text-ivory"
              }`}
              onClick={() => setIsProductsOpen(!isProductsOpen)}
              aria-expanded={isProductsOpen}
            >
              Products {isProductsOpen ? "▴" : "▾"}
            </button>

            {isProductsOpen && (
              <div className="flex flex-col gap-2 pl-4 pt-3">
                <Link
                  href="/products"
                  className={`p-3 rounded-md ${
                    pathname === "/products"
                      ? "bg-ivory text-navy font-bold"
                      : "text-ivory"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  All Products
                </Link>

                <Link
                  href="/products/first-time-buyer"
                  className={`p-3 rounded-md ${
                    pathname === "/products/first-time-buyer"
                      ? "bg-ivory text-navy font-bold"
                      : "text-ivory"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  First Time Buyer
                </Link>

                <Link
                  href="/products/refinance"
                  className={`p-3 rounded-md ${
                    pathname === "/products/refinance"
                      ? "bg-ivory text-navy font-bold"
                      : "text-ivory"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  Refinance
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/calculator"
            className={`px-4 py-2 rounded-md ${
              pathname === "/calculator"
                ? "bg-ivory text-navy font-bold"
                : "text-ivory"
            }`}
            onClick={() => setIsOpen(false)}
          >
            Calculator
          </Link>

          <Link
            href="/blog"
            className={`px-4 py-2 rounded-md ${
              pathname === "/blog"
                ? "bg-ivory text-navy font-bold"
                : "text-ivory"
            }`}
            onClick={() => setIsOpen(false)}
          >
            Blog
          </Link>

          <Link
            href="/contact"
            className={`px-4 py-2 rounded-md ${
              pathname === "/contact"
                ? "bg-ivory text-navy font-bold"
                : "text-ivory"
            }`}
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </Link>
        </nav>
      )}
    </header>
  );
};
