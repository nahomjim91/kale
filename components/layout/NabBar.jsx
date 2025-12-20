"use client";
import React, { useEffect, useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { useRouter } from "next/navigation";

const TextDesign = ({ link, text, isActive = false, onClick }) => {
  return (
    <div className="group md:flex-1" onClick={onClick}>
      <div
        className={`
        text-charcoal
        transition-all duration-300 ease-out
        font-serif font-medium
        uppercase tracking-[0.08em] 
        text-[clamp(2.5rem, 10vw, 3.5rem)]
        text-[clamp(3rem,8vw,6rem)]
        ${
          isActive
            ? ""
            : " [-webkit-text-stroke:1px_currentColor] [-webkit-text-fill-color:transparent]"
        }
        group-hover:text-current
        group-hover:[-webkit-text-fill-color:currentColor]
        border-b-2 border-current/25 md:border-0
      `}
      >
        {text}
      </div>
    </div>
  );
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { items } = useCart();
  const router = useRouter();

  // Add scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = (url = "/") => {
    setMenuOpen(false);
    router.push(url);
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-ivory" // ← Ivory background when scrolled
            : "bg-transparent" // ← Transparent at top
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 md:px-12 md:py-6">
          {/* Left: Menu Button */}
          {menuOpen ? (
            <button
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 hover:text-gold transition-colors duration-200"
            >
              <X size={24} strokeWidth={1} />
              <span className="hidden md:block text-sm tracking-[0.25em] uppercase font-normal">
                Close
              </span>
            </button>
          ) : (
            <button
              onClick={() => setMenuOpen(true)}
              className="flex items-center gap-3 hover:text-gold transition-colors duration-200"
            >
              <div className="flex flex-col gap-1.5">
                <span className="w-7 h-px bg-current"></span>
                <span className="w-7 h-px bg-current"></span>
              </div>
              <span className="hidden md:block text-sm tracking-[0.25em] uppercase font-normal">
                Menu
              </span>
            </button>
          )}

          {/* Center: Logo */}
          <div
            // href="/"
            onClick={() => closeMenu("/")}
            className={`${
              menuOpen ? "hidden" : ""
            } font-serif font-medium uppercase tracking-[0.08em] text-[clamp(2.5rem, 10vw, 3.5rem)] text-2xl`}
          >
            KAL
          </div>

          {/* Right: Cart */}
          <Link
            href="/cart"
            className="flex items-center gap-3 hover:text-gold transition-colors duration-200"
          >
            <div className="w-12 h-px bg-current hidden md:block"></div>
            <span className="hidden md:block text-sm tracking-[0.25em] uppercase font-normal">
              Cart
            </span>
            <ShoppingBag size={24} strokeWidth={1} className="md:hidden" />
            <span className="text-sm tracking-[0.15em] font-normal">
              {items.length}
            </span>
          </Link>
        </div>

        {/* Subtle bottom border */}
        <div className="h-1 opacity-10"></div>
      </nav>

      {/* Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-ivory"
          style={{
            opacity: 1,
            animation:
              "menuFadeIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
          }}
        >
          <style>{`
            @keyframes menuFadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
          `}</style>

          {/* Menu Content - Desktop Grid Layout */}
          <div className="hidden md:flex flex-col px-12 pt-20 pb-12">
            {/* Woman */}
            <div className="border-b border-charcoal/25 pl-24">
              <TextDesign
                link="/catalog?category=woman"
                text="Woman"
                onClick={() => closeMenu("/catalog?category=woman")}
              />
            </div>

            {/* Man & Kids (shared row) */}
            <div className="flex justify-between gap-8 border-b border-charcoal/25">
              <div className="flex-1"></div>
              <TextDesign
                link="/catalog?category=man"
                text="Man"
                onClick={() => closeMenu("/catalog?category=man")}
              />
              <TextDesign
                link="/catalog?category=kids"
                text="Kids"
                onClick={() => closeMenu("/catalog?category=kids")}
              />
            </div>

            <div className="flex gap-8 pl-8 border-b border-charcoal/25">
              {/* Stories */}
              <TextDesign
                link="/story"
                text="story"
                onClick={() => closeMenu("/story")}
              />

              {/* Contact */}
              <TextDesign
                link="/contact"
                text="Contact"
                onClick={() => closeMenu("/contact")}
              />
            </div>
          </div>

          {/* Mobile Menu - Vertical Stack */}
          <nav className="flex flex-col justify-center gap-18 h-[80vh] md:hidden px-6 pt-28">
            <TextDesign
              link="/catalog?category=woman"
              text="Woman"
              isActive={true}
              onClick={() => closeMenu("/catalog?category=woman")}
            />
            <TextDesign
              link="/catalog?category=man"
              text="Man"
              onClick={() => closeMenu("/catalog?category=man")}
            />
            <TextDesign
              link="/catalog?category=kids"
              text="Kids"
              onClick={() => closeMenu("/catalog?category=kids")}
            />
            <TextDesign
              link="/contact"
              text="Contact"
              onClick={() => closeMenu("/contact")}
            />
            <TextDesign
              link="/story"
              text="Story"
              onClick={() => closeMenu("/story")}
            />
          </nav>

          {/* Footer Logo */}
          <div
            // href="/"
            className="absolute bottom-8 left-6 md:left-12"
            onClick={() => closeMenu("/")}
          >
            <div className="font-serif font-medium uppercase tracking-[0.08em] text-[clamp(2.5rem, 10vw, 3.5rem)] text-2xl">
              KAL
            </div>
            <div className="w-32 h-px bg-charcoal mt-3"></div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
