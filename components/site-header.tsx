"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const pathname = usePathname();

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      <nav className="flex flex-col w-full md:w-4/5 lg:w-3/5 xl:w-1/2 mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-lg">
        <div className="flex items-center px-6 py-3.5 md:py-4">
          {/* Mobile Logo */}
          <Link
            href="/"
            className="md:hidden flex items-center gap-2 py-1.5 px-2"
          >
            <Image
              src="/images/logo.png"
              alt="SkillKwiz Logo"
              width={32}
              height={32}
              className="w-auto h-8 object-contain"
            />
            <div className="flex flex-col text-left">
              <span className="font-extrabold text-base text-white leading-none tracking-tight">
                SkillKwiz
              </span>
              <span className="text-[9px] text-gray-200 font-medium leading-tight">
                How much do you know?
              </span>
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none z-20 ml-auto"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:justify-between md:flex-1 px-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 py-1.5 px-2 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Image
                src="/images/logo.png"
                alt="SkillKwiz Logo"
                width={36}
                height={36}
                className="w-auto h-9 object-contain"
              />
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-lg text-white leading-tight tracking-tight">
                  SkillKwiz
                </span>
                <span className="text-[10px] text-gray-200 font-medium leading-none">
                  How much do you know?
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-2">
              <Link
                href="/"
                className={`relative group py-3 px-3 text-sm lg:text-base transition-all ${
                  pathname === "/"
                    ? "text-yellow-300 font-bold"
                    : "text-white hover:text-yellow-200"
                }`}
              >
                <span>Home</span>
                <span className="absolute left-0 bottom-1 w-full h-0.5 bg-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
              <Link
                href="/about"
                className={`relative group py-3 px-3 text-sm lg:text-base transition-all ${
                  pathname === "/about"
                    ? "text-yellow-300 font-bold"
                    : "text-white hover:text-yellow-200"
                }`}
              >
                <span>About Us</span>
                <span className="absolute left-0 bottom-1 w-full h-0.5 bg-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
              <Link
                href="/services"
                className={`relative group py-3 px-3 text-sm lg:text-base transition-all ${
                  pathname === "/services"
                    ? "text-yellow-300 font-bold"
                    : "text-white hover:text-yellow-200"
                }`}
              >
                <span>Services</span>
                <span className="absolute left-0 bottom-1 w-full h-0.5 bg-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
              <Link
                href="/blog"
                className={`relative group py-3 px-3 text-sm lg:text-base transition-all ${
                  pathname === "/blog"
                    ? "text-yellow-300 font-bold"
                    : "text-white hover:text-yellow-200"
                }`}
              >
                <span>Blog</span>
                <span className="absolute left-0 bottom-1 w-full h-0.5 bg-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-[#335f92] rounded-b-3xl absolute top-0 left-0 w-full pt-16 shadow-lg transition-all duration-300 ease-in-out">
            <Link
              href="/"
              className="text-white relative group py-3 text-lg w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Home</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/about"
              className="text-white relative group py-3 text-lg w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>About Us</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/services"
              className="text-white relative group py-3 text-lg w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Services</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/blog"
              className="text-white relative group py-3 text-lg w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Blog</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}
