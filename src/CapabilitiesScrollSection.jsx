import React from 'react';
import { motion } from 'framer-motion';
import { Waves, WavesLadder, TrafficCone, Construction, Pickaxe } from 'lucide-react';

export default function CapabilitiesScrollSection({ brandColor = '#117072' }) {
  const capabilities = [
    {
      num: '01',
      id: 'Water',
      title: 'Water Supply & Pipe Laying',
      icon: <Waves className="h-6 w-6" />,
      image: '/DWC.png',
      desc: 'We execute water supply and pipeline projects with accuracy and durability, ensuring efficient distribution systems that serve communities reliably.',
    },
    {
      num: '02',
      id: 'Sewerage',
      title: 'Sewerage Systems',
      icon: <WavesLadder className="h-6 w-6" />,
      image: '/sewer.webp',
      desc: 'We develop and maintain structured sewer networks that support sanitation, environmental safety, and long-term urban sustainability.',
    },
    {
      num: '03',
      id: 'Road',
      title: 'CC Road Construction',
      icon: <TrafficCone className="h-6 w-6" />,
      image: '/Ujjain/UJN(WRK)3.jpeg',
      desc: 'We construct durable cement concrete roads designed for strength, load capacity, and long service life under demanding conditions.',
    },
    {
      num: '04',
      id: 'Civil',
      title: 'Civil Works',
      icon: <Construction className="h-6 w-6" />,
      image: '/Building.jpg',
      desc: 'From foundations to structural development, we deliver comprehensive civil construction services with strict quality and compliance standards.',
    },
    {
      num: '05',
      id: 'Labour',
      title: 'Labour Supply',
      icon: <Pickaxe className="h-6 w-6" />,
      image: '/DWC.png',
      desc: 'We provide skilled and semi-skilled workforce support to ensure smooth project execution and operational efficiency.',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-slate-950 text-white border-t border-slate-800 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-24">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-teal-400 mb-3">
            CORE CAPABILITIES
          </p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter leading-tight">
            Engineering <span style={{ color: brandColor }}>Execution</span> Domains
          </h2>
        </div>

        <div className="space-y-20 md:space-y-28">
          {capabilities.map((item, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center relative"
              >
                {/* Text Column */}
                <div className={`lg:col-span-6 relative ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <span className="block text-7xl sm:text-8xl md:text-9xl font-black text-white/[0.06] select-none leading-none mb-2">
                    {item.num}
                  </span>
                  <div className="flex items-center gap-3 mb-4 -mt-8 relative z-10">
                    <div className="p-3 rounded-sm text-white" style={{ backgroundColor: brandColor }}>
                      {item.icon}
                    </div>
                    <span className="text-xs font-mono uppercase tracking-[0.25em] text-teal-400">
                      {item.num} // INFRASTRUCTURE DIVISION
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-black uppercase italic tracking-tighter mb-4">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                {/* Visual Column */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative aspect-video overflow-hidden rounded-sm border border-white/10 shadow-2xl group">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 font-mono text-[11px] uppercase tracking-widest text-teal-300">
                      {item.num} — {item.title}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
