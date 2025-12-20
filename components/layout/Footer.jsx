"use client";
import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  const socialLinks = [
    { name: "INSTAGRAM", href: "#" },
    { name: "FACEBOOK", href: "#" },
    { name: "Tiktok", href: "#" },
    { name: "PINTEREST", href: "#" },
  ];

  const legalLinks = [
    { name: "PRIVACY POLICY", href: "#" },
    { name: "TERMS OF USE", href: "#" },
  ];

  return (
    <footer className="relative w-full bg-black py-8  md:py-12 overflow-hidden text-ivory/80 mt-12 md:mt-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-charcoal/50">
        <img
          src="/images/bg-footer.png"
          alt="Background"
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="relative z-10 flex flex-col w-full justify-center items-center mx-auto px-6 md:px-12">
        {/* Logo */}
        <motion.a
          href="/"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-12 md:mb-16"
        >
          <img
            src="/images/logo-primary-white.png"
            alt="Logo"
            className="w-24 h-22 md:w-30 md:h-26"
          />
        </motion.a>

        {/* Social Links - Desktop Horizontal Layout */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex justify-center items-center gap-8 md:gap-12 mb-16"
        >
          {" "}
          <div className="flex items-center gap-8 ">
       {Array.from({ length: 4 }).map((_, index) => (
              <span
                key={index}
              className="text-sm tracking-[0.2em] uppercase opacity-40 whitespace-nowrap"
               
            >
              CONNECT US
            </span>
          ))}
          </div>
          {socialLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className=" text-sm tracking-[0.2em]  uppercase hover:text-gold transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-8 ">
            {Array.from({ length: 4 }).map((_, index) => (
              <span
                key={index}
                className="text-sm tracking-[0.2em] uppercase opacity-40 whitespace-nowrap"
                 
              >
                CONNECT US
              </span>
            ))}
          </div>
        </motion.div>

        {/* Social Links - Mobile Vertical Layout */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid md:hidden grid-cols-3 justify-items-center   gap-6 mb-12"
        >
          {socialLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className={`
       text-xs tracking-[0.2em] uppercase text-center
      ${
        socialLinks.length === 4 && index === 3
          ? "col-span-3 flex justify-center"
          : ""
      }
    `}
               
            >
              {link.name}
            </a>
          ))}
        </motion.div>

        {/* Divider Line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="w-full md:w-3/4 h-px bg-ivory/50 opacity-20 mb-12 md:mb-16"
        />

        {/* Legal Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-row justify-center items-center gap-4 md:gap-8"
        >
          {legalLinks.map((link, index) => (
            <React.Fragment key={link.name}>
              <a
                href={link.href}
                className=" text-[10px] md:text-xs tracking-[0.2em] uppercase hover:text-gold transition-colors duration-200"
                 
              >
                {link.name}
              </a>
              {index === 0 && <span className="inline  opacity-40">/</span>}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
