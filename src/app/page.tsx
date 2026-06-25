"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import Hero3D from "@/components/3d/Hero3D";
import { getEvents, EventType } from "@/lib/store";
import { MapPin, Calendar, Sparkles, MoveRight, Users } from "lucide-react";

export default function Home() {
  const containerRef = useRef(null);
  const [featuredEvents, setFeaturedEvents] = useState<EventType[]>([]);
  const { scrollYProgress: globalScrollProgress } = useScroll();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    // Load events from storage
    setFeaturedEvents(getEvents().slice(0, 3));
  }, []);

  return (
    <main className="relative min-h-screen bg-primary text-secondary overflow-x-hidden" ref={containerRef}>
      {/* Scroll Progress Bar for Premium Mobile UI */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-accent z-[9999] origin-left"
        style={{ scaleX: globalScrollProgress }}
      />

      {/* SECTION 1: HERO */}
      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden">
        <Hero3D />
        
        <motion.div 
          className="relative z-10 text-center flex flex-col items-center px-4 max-w-4xl"
          style={{ y, opacity } as any}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-4 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest flex items-center gap-1.5"
          >
            <Sparkles size={12} className="animate-spin-slow" />
            <span>Bangalore · Mumbai · Coimbatore</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 text-balance text-white font-sans leading-none"
          >
            Movement is <span className="text-accent">Play</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-xl text-additional max-w-xl text-balance mb-12 leading-relaxed"
          >
            Curated experiences for steel mace flow, joint control, animal movements, sauna, and genuine human connection.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto z-20"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Link 
                href="/events"
                className="block px-8 py-4 bg-accent text-primary font-bold rounded-full hover:bg-white transition-all duration-300 text-center shadow-lg hover:shadow-accent/20"
              >
                Explore Experiences
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Link 
                href="/community"
                className="block px-8 py-4 border border-secondary/20 text-white font-bold rounded-full hover:bg-secondary/10 hover:border-white transition-all duration-300 text-center"
              >
                Join Community
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-additional/40 animate-bounce text-xs font-semibold tracking-widest uppercase">
          <span>Scroll Down</span>
          <span className="text-accent font-bold">↓</span>
        </div>
      </section>

      {/* SECTION 2: FEATURED EXPERIENCES */}
      <section className="relative bg-primary py-24 px-6 border-t border-secondary/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <div>
              <div className="text-accent font-bold uppercase tracking-widest text-xs mb-2">Curated Gatherings</div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Featured Experiences</h2>
            </div>
            <Link 
              href="/events" 
              className="flex items-center gap-2 text-additional hover:text-accent font-semibold transition-colors group"
            >
              <span>View All Events</span>
              <MoveRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-secondary/5 border border-secondary/10 hover:border-accent/30 rounded-3xl overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-2xl"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-primary/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-accent border border-accent/20">
                    {event.category}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-primary/95 text-xs text-additional px-3 py-1 rounded-md">
                    ₹{event.price} onwards
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-accent transition-colors">{event.title}</h3>
                  
                  <div className="space-y-3 mb-6 text-sm text-additional">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-accent" />
                      <span>{event.date} · {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-accent" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-2 text-accent font-semibold">
                      <Users size={16} />
                      <span>{event.remainingSeats} spots left / {event.seats} cap</span>
                    </div>
                  </div>

                  <Link 
                    href={`/events/${event.id}`}
                    className="mt-auto w-full py-3 bg-secondary text-primary hover:bg-accent hover:text-primary text-center font-bold rounded-xl transition-all duration-300 text-sm"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: STORY & FOUNDATION PILLARS */}
      <section className="relative min-h-screen py-24 px-6 flex items-center bg-primary">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <div className="text-accent font-bold uppercase tracking-widest text-xs">Our Pillars</div>
            <h2 className="text-4xl font-bold tracking-tight text-white">Why NaCl Exists</h2>
            <p className="text-additional text-sm leading-relaxed">
              We create gatherings built around genuine experiences. No dull presentations or corporate pitches — just pure movement, wellness practices, and shared sweat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Kinetic Flow", desc: "Unlock natural range, multi-directional joint control, and balance patterns.", icon: "✦" },
              { title: "Authentic Connect", desc: "Meet fellow founders, athletes, creators, and professionals in a zero-pressure environment.", icon: "⚓" },
              { title: "Hot & Cold Recovery", desc: "Integrate sauna loops and guided breathing sessions to reset physical limits.", icon: "❄️" },
              { title: "Hub Exploration", desc: "Find localized communities across Bangalore, Coimbatore, and Mumbai.", icon: "📍" }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-secondary/5 rounded-3xl border border-secondary/10 flex flex-col justify-between p-8 hover:bg-secondary/10 hover:border-accent/20 transition-all group"
              >
                <div className="text-4xl text-accent mb-6 font-bold">{item.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{item.title}</h3>
                  <p className="text-sm text-additional/80 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: STATS */}
      <section className="py-24 bg-accent text-primary">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
             <div>
               <div className="text-5xl md:text-6xl font-extrabold mb-2 tracking-tight">1,200+</div>
               <div className="text-xs uppercase font-bold tracking-widest text-primary/70">Flow Club Members</div>
             </div>
             <div>
               <div className="text-5xl md:text-6xl font-extrabold mb-2 tracking-tight">85+</div>
               <div className="text-xs uppercase font-bold tracking-widest text-primary/70">Intensive Sessions</div>
             </div>
             <div>
               <div className="text-5xl md:text-6xl font-extrabold mb-2 tracking-tight">3</div>
               <div className="text-xs uppercase font-bold tracking-widest text-primary/70">Hub Locations</div>
             </div>
             <div>
               <div className="text-5xl md:text-6xl font-extrabold mb-2 tracking-tight">100%</div>
               <div className="text-xs uppercase font-bold tracking-widest text-primary/70">Energy & Vibe</div>
             </div>
           </div>
        </div>
      </section>
    </main>
  );
}
