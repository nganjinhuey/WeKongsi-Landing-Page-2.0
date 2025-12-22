import React, { useEffect, useState, useRef } from 'react';
import Section from './Section';
import { PAIN_POINTS } from '../constants';
import Button from './Button';
import { ArrowRight, DollarSign, Search, Users, Hand } from 'lucide-react';

const PainPoints: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToJoin = () => {
    document.getElementById('join-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Chart configuration
  const size = 400; 
  const stroke = 60; 
  const center = size / 2;
  const r = (size - stroke) / 2 - 10;
  const circ = 2 * Math.PI * r;

  return (
    <Section 
      className="bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50 overflow-hidden" 
      ref={sectionRef} 
      id="pain-points"
    >
      
      {/* 1. Main Section Title: 78% Unprotected */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-6xl font-extrabold text-brand-navy mb-6 leading-tight tracking-tight">
            <span className="text-brand-navy mr-2">78%</span> 
            of Malaysians are <br className="md:hidden" /> <span className="text-red-600">UNPROTECTED</span>
        </h2>
        
        <div className="inline-flex items-center bg-white border border-red-100 rounded-full px-8 py-3 shadow-lg hover:shadow-xl transition-all">
            <span className="text-lg font-bold text-red-600 mr-3">Are you one of them?</span>
            <Hand className="w-6 h-6 text-red-500 rotate-90 animate-bounce" />
        </div>
      </div>

      {/* 2. Chart Area (Centered Top) */}
      <div className="flex justify-center mb-24 relative">
            <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
                {/* SVG Content */}
                 <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full drop-shadow-2xl overflow-visible">
                    <defs>
                        <filter id="shadow-light" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                    </defs>

                    {/* Data Segments */}
                    <g filter="url(#shadow-light)">
                            <circle cx={center} cy={center} r={r} fill="none" stroke="#ec4899" strokeWidth={stroke} strokeDasharray={`${circ * 0.42} ${circ}`} strokeDashoffset={isVisible ? 0 : circ * 0.42} strokeLinecap="round" transform={`rotate(-90 ${center} ${center})`} className="transition-all duration-[1500ms] ease-out delay-100" />
                            <circle cx={center} cy={center} r={r} fill="none" stroke="#8b5cf6" strokeWidth={stroke} strokeDasharray={`${circ * 0.36} ${circ}`} strokeDashoffset={isVisible ? 0 : circ * 0.36} strokeLinecap="round" transform={`rotate(${-90 + 360*0.42} ${center} ${center})`} className="transition-all duration-[1500ms] ease-out delay-500" />
                            <circle cx={center} cy={center} r={r} fill="none" stroke="#22c55e" strokeWidth={stroke} strokeDasharray={`${circ * 0.22} ${circ}`} strokeDashoffset={isVisible ? 0 : circ * 0.22} strokeLinecap="round" transform={`rotate(${-90 + 360*0.78} ${center} ${center})`} className="transition-all duration-[1500ms] ease-out delay-700" />
                    </g>
                </svg>
                
                {/* Stat Cards - Positioned around the chart */}
                
                {/* Card 1: Unable to afford (Right) */}
                <div className={`absolute top-[10%] -right-[15%] md:-right-[35%] transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                    <div className="bg-white rounded-2xl p-4 shadow-xl border border-pink-100 flex items-center gap-4 w-64 md:w-72">
                        <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center text-pink-500 shrink-0">
                            <DollarSign className="w-6 h-6" strokeWidth={2.5} />
                        </div>
                        <div>
                            <div className="text-2xl font-black text-brand-navy leading-none">42%</div>
                            <div className="text-sm font-bold text-pink-700 uppercase tracking-tight">Unable to afford</div>
                        </div>
                    </div>
                </div>

                 {/* Card 2: Think it's unnecessary (Bottom Left) */}
                 <div className={`absolute bottom-[-5%] -left-[10%] md:-left-[25%] transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="bg-white rounded-2xl p-4 shadow-xl border border-violet-100 flex items-center gap-4 w-64 md:w-72">
                        <div className="w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center text-violet-500 shrink-0">
                            <Search className="w-6 h-6" strokeWidth={2.5} />
                        </div>
                        <div>
                            <div className="text-2xl font-black text-brand-navy leading-none">36%</div>
                            <div className="text-sm font-bold text-violet-700 uppercase tracking-tight whitespace-normal">Think it's unnecessary</div>
                        </div>
                    </div>
                </div>

                 {/* Card 3: Have insurance (Top Left) */}
                 <div className={`absolute top-[5%] -left-[15%] md:-left-[35%] transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 -translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                    <div className="bg-white rounded-2xl p-4 shadow-xl border border-green-100 flex items-center gap-4 w-64 md:w-72">
                        <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-500 shrink-0">
                            <Users className="w-6 h-6" strokeWidth={2.5} />
                        </div>
                        <div>
                            <div className="text-2xl font-black text-brand-navy leading-none">22%</div>
                            <div className="text-sm font-bold text-green-700 uppercase tracking-tight">Have insurance</div>
                        </div>
                    </div>
                </div>
            </div>
      </div>

      {/* 3. Cards Section (Bottom) */}
      <div className="max-w-6xl mx-auto pt-12">
        {/* Secondary Title (Scaled down, Left aligned) */}
        <div className="text-center md:text-left mb-12">
            <h3 className="text-3xl md:text-4xl font-extrabold text-brand-navy leading-tight">
                 What Most People Overlook <br className="hidden md:block" /> About Medical Protection
            </h3>
            <div className="w-20 h-1.5 bg-brand-teal mt-6 rounded-full mx-auto md:mx-0"></div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {PAIN_POINTS.map((point, idx) => {
                const Icon = point.icon;
                return (
                    <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-brand-teal/30 shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col items-start h-full transform hover:-translate-y-2">
                        <div className={`w-14 h-14 bg-brand-surface-blue rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:bg-brand-teal transition-all duration-300 ring-1 ring-slate-100`}>
                            <Icon className={`w-7 h-7 text-brand-navy group-hover:text-white transition-colors`} />
                        </div>
                        <h3 className="text-xl font-bold text-brand-navy mb-3 leading-tight">{point.title}</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">{point.description}</p>
                    </div>
                );
            })}
        </div>
        
        {/* CTA */}
        <div className="text-center mt-8">
             <Button variant="outline" className="border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white transition-all px-10 py-4 text-lg rounded-xl" onClick={scrollToJoin}>
                    <ArrowRight className="w-5 h-5 mr-2" /> Start Your Protection Plan Now
             </Button>
        </div>
      </div>

    </Section>
  );
};

export default PainPoints;