// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useState } from "react";

'use client';
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes, FaUser, FaShoppingCart } from "react-icons/fa";

// const links = [
//   { href: "/projects", label: "PROJECTS" },
//   { href: "/about", label: "ABOUT" },
//   { href: "/contact", label: "CONTACT" },
//   { href: "#", label: "RESUME", external: true },
// ];

// export default function Navbar() {
//   const pathname = usePathname();
//   const [menuOpen, setMenuOpen] = useState(false);

//   function getLinkClass(href, mobile = false) {
//     const active = pathname === href;
//     return `${mobile ? "block w-full text-left text-2xl py-2" : "border-b-2 text-3xl pb-1"} font-five tracking-widest font-semibold transition-colors duration-300 ease-in-out ${
//       active
//         ? "border-darkest-purple text-dark-grey"
//         : "border-transparent text-dark-grey hover:text-darkest-purple hover:border-darkest-purple"
//     }`;
//   }

//   return (
//     <nav className="sticky top-0 z-50 border-b-2 border-dark-grey-800 bg-light-purple">
//       <div className="px-4 lg:px-6">
//         <div className="relative flex h-[75px] items-center justify-between">
//           <div className="flex flex-1 items-center justify-start">
//             <Link
//               href="/"
//               className="flex flex-shrink-0 items-center gap-2 transition hover:opacity-85"
//             >
//               <span className="scale-y-120 text-xl font-one tracking-widest text-dark-grey sm:text-2xl lg:mr-9 lg:text-3xl">
//                 LILIANA MENDEZ
//               </span>
//             </Link>
//           </div>

//           <span className="absolute left-1/2 hidden -translate-x-1/2 text-3xl font-five font-semibold tracking-widest text-dark-grey xl:block">
//             WEB DEVELOPER
//           </span>

//           <div className="hidden min-[769px]:block">
//             <div className="flex space-x-4 font-five tracking-widest lg:space-x-6">
//               {links.map(({ href, label, external }) => (
//                 <Link
//                   key={label}
//                   href={href}
//                   className={getLinkClass(href)}
//                   {...(external
//                     ? { rel: "noopener noreferrer", target: "_blank" }
//                     : {})}
//                 >
//                   {label}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           <button
//             type="button"
//             className="flex h-11 w-11 items-center justify-center rounded-md text-dark-grey transition hover:bg-dark-purple min-[769px]:hidden"
//             aria-label={
//               menuOpen ? "Close navigation menu" : "Open navigation menu"
//             }
//             aria-expanded={menuOpen}
//             aria-controls="mobile-navigation"
//             onClick={() => setMenuOpen((open) => !open)}
//           >
//             <svg
//               aria-hidden="true"
//               viewBox="0 0 24 24"
//               className="h-7 w-7"
//               fill="none"
//               stroke="currentColor"
//               strokeLinecap="round"
//               strokeWidth="2"
//             >
//               {menuOpen ? (
//                 <path d="M6 6l12 12M18 6L6 18" />
//               ) : (
//                 <path d="M4 6h16M4 12h16M4 18h16" />
//               )}
//             </svg>
//           </button>
//         </div>

//         {menuOpen && (
//           <div
//             id="mobile-navigation"
//             className="border-t-3 border-dark-grey/40 py-2 min-[769px]:hidden"
//           >
//             {links.map(({ href, label, external }) => (
//               <Link
//                 key={label}
//                 href={href}
//                 className={getLinkClass(href, true)}
//                 {...(external
//                   ? { rel: "noopener noreferrer", target: "_blank" }
//                   : {})}
//                 onClick={() => setMenuOpen(false)}
//               >
//                 {label}
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }

export default function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      
        {/* title logo is link 1 & smaller links are 2-5 */}
      <nav className="bg-[#0f0e0e] border-b border-[#333] sticky top-0 z-50">
        <div className="px-4 lg:px-6">
          <div className="relative flex h-24 items-center justify-between">
            
            {/* Mobile menu button: always positioned absolute left and hidden on md+ screens */}
            <div className="absolute inset-y-0 left-0 flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-500"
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

            <div className="flex flex-1 items-center justify-center md:justify-start">
              {/* Logo */}
              <Link href="/" className="flex flex-shrink-0 items-center gap-2 hover:opacity-90 transition">
                {/* <Image
                  src={logoIcon}
                  alt="White Rabbit Co. Logo"
                  width={40}
                  height={40}
                  className="rounded h-10 w-auto mb-2.5"
                  priority
                /> */}
                <span className="hidden md:block text-xl font-black text-white tracking-tight mr-9 mb-2.5">
                  White Rabbit Co.
                </span>
              </Link>

              <div className="hidden md:ml-6 md:block">
                <div className="flex space-x-4 lg:space-x-6">
                  <Link
                    href="/clothing"
                    className={`${
                      pathname === "/clothing" ? "border-b-2 border-white text-white" : "text-gray-200 hover:text-white hover:border-b-2 hover:border-white"
                    } text-sm font-semibold pb-1 transition-all`}
                  >
                    All Clothing
                  </Link>
                  <Link
                    href="/clothing/styles"
                    className={`${
                      pathname === "/clothing/styles" ? "border-b-2 border-white text-white" : "text-gray-200 hover:text-white hover:border-b-2 hover:border-white"
                    } text-sm font-semibold pb-1 transition-all`}
                  >
                    Our Styles
                  </Link>
                  <Link
                    href="/clothing/about"
                    className={`${
                      pathname === "/clothing/about" ? "border-b-2 border-white text-white" : "text-gray-200 hover:text-white hover:border-b-2 hover:border-white"
                    } text-sm font-semibold pb-1 transition-all`}
                  >
                    About
                  </Link>
                  <Link
                    href="/blog"
                    className={`${
                      pathname === "/blog" ? "border-b-2 border-white text-white" : "text-gray-200 hover:text-white hover:border-b-2 hover:border-white"
                    } text-sm font-semibold pb-1 transition-all`}
                  >
                    Blog
                  </Link>
                </div>
              </div>
            </div>

            {/* icons on right are always right aligned on mobile and static on md+ screens */}
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 md:static md:ml-6 md:pr-0">
              <div className="flex items-center gap-2 text-zinc-400">
                
                <button className="p-2 rounded-full hover:bg-zinc-800 hover:text-white transition-all">
                  <FaUser className="h-5 w-5" />
                  <span className="sr-only">Account</span>
                </button>
                
                <button className="relative p-2 rounded-full border border-zinc-600 hover:border-white hover:bg-white/10 transition-all">
                  <FaShoppingCart className="h-5 w-5" />
                  <span className="sr-only">Cart</span>
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-xs text-white rounded-full flex items-center justify-center font-bold">3</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#0f0e0e]/95 backdrop-blur-md border-t border-zinc-700 px-4 pb-4 pt-2 space-y-1">
            <Link
              href="/clothing"
              className={`${
                pathname === "/clothing" ? "bg-zinc-800 text-white" : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
              } block rounded-md px-3 py-3 text-base font-semibold transition-colors`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              All Clothing
            </Link>
            <Link
              href="/clothing/styles"
              className={`${
                pathname === "/clothing/styles" ? "bg-zinc-800 text-white" : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
              } block rounded-md px-3 py-3 text-base font-semibold transition-colors`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Our Styles
            </Link>
            <Link
              href="/clothing/about"
              className={`${
                pathname === "/clothing/about" ? "bg-zinc-800 text-white" : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
              } block rounded-md px-3 py-3 text-base font-semibold transition-colors`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/blog"
              className={`${
                pathname === "/blog" ? "bg-zinc-800 text-white" : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
              } block rounded-md px-3 py-3 text-base font-semibold transition-colors`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Blog
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}