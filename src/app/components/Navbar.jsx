"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b-2 border-dark-grey bg-light-purple">
      <div className="px-4 lg:px-6">
        <div className="relative flex h-[75px] items-center justify-between">
          <div className="flex flex-1 items-center justify-start">
            <Link
              href="/"
              className="flex flex-shrink-0 items-center gap-2 transition hover:opacity-85"
            >
              <span className="scale-y-120 text-xl font-one tracking-widest text-dark-grey sm:text-2xl lg:mr-9 lg:text-3xl">
                LILIANA MENDEZ
              </span>
            </Link>
          </div>

          <span className="absolute left-1/2 hidden -translate-x-1/2 text-3xl font-five font-semibold tracking-widest text-dark-grey xl:block">
            WEB DEVELOPER
          </span>

          <div className="hidden min-[769px]:block">
            <div className="flex space-x-4 font-five tracking-widest lg:space-x-6">
              <Link
                href="/about"
                className={`border-b-2 pb-1 text-3xl font-semibold transition-colors duration-300 ease-in-out ${
                  pathname === "/about"
                    ? "border-darkest-purple text-dark-grey"
                    : "border-transparent text-dark-grey hover:border-darkest-purple hover:text-darkest-purple"
                }`}
              >
                About
              </Link>
              <Link
                href="/contact"
                className={`border-b-2 pb-1 text-3xl font-semibold transition-colors duration-300 ease-in-out ${
                  pathname === "/contact"
                    ? "border-darkest-purple text-dark-grey"
                    : "border-transparent text-dark-grey hover:border-darkest-purple hover:text-darkest-purple"
                }`}
              >
                Contact
              </Link>
              <Link
                href=""
                className={`border-b-2 pb-1 text-3xl font-semibold transition-colors duration-300 ease-in-out ${
                  pathname === ""
                    ? "border-darkest-purple text-dark-grey"
                    : "border-transparent text-dark-grey hover:border-darkest-purple hover:text-darkest-purple"
                }`}
              >
                Resume
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-md text-dark-grey transition hover:bg-dark-purple min-[769px]:hidden"
            aria-controls="mobile-menu"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            {isMobileMenuOpen ? (
              <FaTimes className="block h-6 w-6" />
            ) : (
              <FaBars className="block h-6 w-6" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="border-t-3 border-dark-grey/40 py-2 min-[769px]:hidden">
            <Link
              href="/about"
              className={`block w-full border-b-2 py-2 text-left text-2xl font-five font-semibold tracking-widest transition-colors duration-300 ease-in-out ${
                pathname === "/about"
                  ? "border-darkest-purple text-dark-grey"
                  : "border-transparent text-dark-grey hover:border-darkest-purple hover:text-darkest-purple"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={`block w-full border-b-2 py-2 text-left text-2xl font-five font-semibold tracking-widest transition-colors duration-300 ease-in-out ${
                pathname === "/contact"
                  ? "border-darkest-purple text-dark-grey"
                  : "border-transparent text-dark-grey hover:border-darkest-purple hover:text-darkest-purple"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              href=""
              className={`block w-full border-b-2 py-2 text-left text-2xl font-five font-semibold tracking-widest transition-colors duration-300 ease-in-out ${
                pathname === ""
                  ? "border-darkest-purple text-dark-grey"
                  : "border-transparent text-dark-grey hover:border-darkest-purple hover:text-darkest-purple"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Resume
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
