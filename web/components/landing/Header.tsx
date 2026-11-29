"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}

        <a href="#" className="flex items-center gap-2.5">
          <Image src="/logo.png" width={80} height={80} alt="Hisably logo" />
        </a>

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-8 lg:flex">
          <a
            href="#features"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            How it works
          </a>

          <a
            href="#pricing"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Pricing
          </a>

          <a
            href="#contact"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Contact
          </a>
        </nav>

        {/* Desktop CTA */}

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            href="/login"
          >
            Sign in
          </Link>
          <Link
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-blue-600"
            href="/signup"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu */}

        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="rounded-xl p-2 text-slate-700 lg:hidden"
        >
          {mobileMenu ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {mobileMenu && (
        <div className="border-t border-slate-200 bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-1">
            {["Features", "How it works", "Pricing", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                onClick={() => setMobileMenu(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item}
              </a>
            ))}

            <button className="mt-3 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white">
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
