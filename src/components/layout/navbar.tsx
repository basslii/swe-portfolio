'use client';
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.95]);
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const bg = useMotionTemplate`rgba(10,10,10,${bgOpacity})`;
  const borderColor = useMotionTemplate`rgba(255,255,255,calc(${borderOpacity} * 0.06))`;

  return (
    <>
      <motion.nav
        className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 h-16 backdrop-blur-md"
        style={{ backgroundColor: bg, borderBottom: `1px solid`, borderColor }}
      >
        <motion.a
          href="#"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center">
            <span className="text-[11px] font-bold text-black tracking-tight leading-none">NB</span>
          </div>
          <span className="hidden sm:block text-sm font-medium text-white">Nabil Bazli</span>
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden md:flex items-center gap-1"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-sm text-neutral-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3"
        >
          <a
            href="mailto:bazlinabil100797@gmail.com"
            className="hidden md:block px-4 py-2 text-sm font-medium text-black bg-white rounded-full hover:bg-neutral-100 transition-colors duration-200"
          >
            Hire Me
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </motion.div>
      </motion.nav>

      <motion.div
        initial={false}
        animate={{
          opacity: menuOpen ? 1 : 0,
          y: menuOpen ? 0 : -8,
          pointerEvents: menuOpen ? 'auto' : 'none',
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-16 inset-x-0 z-40 md:hidden bg-[#0a0a0a]/98 backdrop-blur-xl border-b border-white/6 px-6 py-4"
      >
        <div className="flex flex-col gap-1">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 text-sm text-neutral-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="mailto:bazlinabil100797@gmail.com"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-4 py-3 rounded-full bg-white text-black text-sm font-medium text-center hover:bg-neutral-100 transition-colors"
          >
            Hire Me
          </a>
        </div>
      </motion.div>
    </>
  );
}