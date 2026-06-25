"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Settings } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 text-secondary bg-primary/40 backdrop-blur-md border-b border-secondary/5 px-6 py-4">
      <nav className="flex justify-between items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2.5 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img
            src="/logo.png"
            alt="NACL Logo"
            className="w-7 h-7 rounded-full object-cover border border-secondary/10 group-hover:scale-105 transition-transform duration-300"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />
          <motion.div 
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-2.5xl font-black tracking-tighter text-white group-hover:text-accent transition-colors"
          >
            NACL
          </motion.div>
        </Link>
        
        <div className="hidden md:flex gap-8 items-center font-medium">
          <Link href="/events" className="text-additional hover:text-accent transition-colors">
            Experiences
          </Link>
          <Link href="/community" className="text-additional hover:text-accent transition-colors">
            Community
          </Link>
          <Link href="/admin" className="text-additional hover:text-accent flex items-center gap-1.5 transition-colors" title="Admin Control Room">
            <Settings size={16} /> Admin
          </Link>
        </div>

        <button 
          className="md:hidden z-50 p-2 hover:bg-secondary/10 rounded-full"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-primary/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center text-2xl gap-8"
          >
            <Link href="/events" className="hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
              Experiences
            </Link>
            <Link href="/community" className="hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
              Community
            </Link>
            <Link href="/admin" className="hover:text-accent transition-colors flex items-center gap-2" onClick={() => setIsOpen(false)}>
              <Settings size={22} /> Admin Panel
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
