import { Receipt } from "lucide-react";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}

          <div className="lg:col-span-2">
            <Link href="/">
              <span className="text-2xl font-black">
                <span className="text-white">Hisa</span>
                <span className="text-blue-400">bly</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
              A simple, modern POS built to help small businesses sell faster,
              manage smarter, and grow with confidence.
            </p>

            <p className="mt-6 text-sm font-semibold text-slate-300">
              Scan. Sell. Print.
            </p>
          </div>

          {/* Product */}

          <div>
            <h4 className="text-sm font-bold">Product</h4>

            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>
                <a href="#features" className="hover:text-white">
                  Features
                </a>
              </li>

              <li>
                <a href="#pricing" className="hover:text-white">
                  Pricing
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Changelog
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Roadmap
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}

          <div>
            <h4 className="text-sm font-bold">Company</h4>

            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-white">
                  About
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Contact
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Careers
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}

          <div>
            <h4 className="text-sm font-bold">Legal</h4>

            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-white">
                  Privacy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Terms
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Security
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-slate-800 pt-7 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Hisably. All rights reserved.</p>

          <p>Built for businesses that keep moving.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
