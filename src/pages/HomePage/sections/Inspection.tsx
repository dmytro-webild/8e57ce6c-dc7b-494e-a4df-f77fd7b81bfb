import React from 'react';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function InspectionSection() {
  const stages = [
    {
      number: "01",
      title: "Home Care Plan",
      copy: "Before the first service, you set the standard for each area and we provide the right cleaning method and schedule to keep it there year-round"
    },
    {
      number: "02",
      title: "Restore to the Standard",
      copy: "We then complete a restoration cleaning, from mineral buildup, iron deposits, and completing a full exterior clean."
    },
    {
      number: "03",
      title: "Proactive Care",
      copy: "Once the home is to the set standard we schedule cleanings to keep it there. Instead of doing large cleanings, we clean each area at the appropriate time with the right cleaning methods."
    }
  ];

  const scopeAreas = [
    "Roof & Roofline",
    "Home Exterior",
    "Entryways & Hardscapes",
    "Outdoor Living & Property Features"
  ];

  return (
    <div data-webild-section="inspection" data-section="inspection" id="inspection">
      <section aria-label="32-Point Unrelenting Standard" className="py-16 md:py-24 bg-[#02066f] text-[#f1ece4] overflow-hidden">
        <div className="w-content-width mx-auto">
          {/* Header / Intro */}
          <ScrollReveal variant="slide-up" className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <span className="text-xs md:text-sm font-semibold tracking-wider text-[#bf9945] uppercase block mb-3">
              The 32-Point Unrelenting Standard
            </span>
            <h2 className="text-3xl md:text-5xl font-semibold text-[#f1ece4] leading-[1.18] tracking-tight text-balance mb-5">
              Our Process
            </h2>
            <p className="text-base md:text-lg text-[#f1ece4]/80 leading-relaxed text-balance">
              Before every service, we inspect and score 32 areas of your home’s exterior. What we find creates the cleaning plan. After the work is complete, we inspect the same areas again to verify the results.
            </p>
          </ScrollReveal>

          {/* Three-Stage Process */}
          <ScrollReveal variant="fade-blur" delay={0.1} className="mb-16 md:mb-20">
            <div className="relative max-w-5xl mx-auto">
              {/* Connecting Gold Line for Desktop */}
              <div 
                className="hidden md:block absolute top-7 left-[15%] right-[15%] h-[1px] bg-[#bf9945]/40 z-0" 
                aria-hidden="true" 
              />
              
              {/* Connecting Gold Line for Mobile */}
              <div 
                className="md:hidden absolute top-7 bottom-7 left-7 w-[1px] bg-[#bf9945]/40 z-0" 
                aria-hidden="true" 
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative z-10">
                {stages.map((stage, idx) => (
                  <div key={idx} className="flex flex-col items-start md:items-center text-left md:text-center pl-16 md:pl-0 relative">
                    {/* Number Icon */}
                    <div className="absolute md:relative left-0 md:left-auto top-0 md:top-auto shrink-0 size-14 rounded-full bg-[#02066f] border border-[#bf9945] flex items-center justify-center text-[#bf9945] font-semibold text-base mb-4 shadow-sm">
                      {stage.number}
                    </div>
                    <h3 className="text-xl font-semibold text-[#f1ece4] mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-[#f1ece4]/75 leading-relaxed max-w-xs">
                      {stage.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Scope Row */}
          <ScrollReveal variant="slide-up" delay={0.15} className="mb-16 md:mb-20">
            <div className="max-w-5xl mx-auto py-6 px-4 border-y border-[#bf9945]/20">
              <h3 className="text-center text-xs md:text-sm font-semibold uppercase tracking-widest text-[#bf9945] mb-4">
                Inspection Categories
              </h3>
              {/* Desktop Horizontal Row with Dividers */}
              <div className="hidden md:flex items-center justify-between text-center gap-2">
                {scopeAreas.map((area, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex-1 bg-[#f1ece4] text-[#02066f] border border-[#bf9945]/50 rounded-lg px-4 py-3 text-xs lg:text-sm font-semibold tracking-wide shadow-sm text-center flex items-center justify-center">
                      {area}
                    </div>
                    {idx !== scopeAreas.length - 1 && (
                      <span className="h-6 w-[1px] bg-[#bf9945]/40 shrink-0 mx-2" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Mobile 2-Column Grid */}
              <div className="grid md:hidden grid-cols-2 gap-3 text-center">
                {scopeAreas.map((area, idx) => (
                  <div key={idx} className="bg-[#f1ece4] text-[#02066f] border border-[#bf9945]/50 rounded-lg p-3 text-xs font-semibold flex items-center justify-center">
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Guarantee Band */}
          <ScrollReveal variant="fade-blur" delay={0.2} className="max-w-4xl mx-auto mb-12">
            <div className="bg-[#050b82] border-t border-[#bf9945]/50 rounded-lg p-8 md:p-10 text-center shadow-lg">
              <h3 className="text-xl md:text-2xl font-semibold text-[#f1ece4] mb-3">
                Unrelenting Standard Guarantee
              </h3>
              <p className="text-base text-[#f1ece4]/90 max-w-2xl mx-auto leading-relaxed mb-4">
                If normal outdoor conditions bring a maintained area below 80% before your next scheduled service, we’ll return and restore it at no additional cost.
              </p>
              <p className="text-xs md:text-sm text-[#bf9945] font-medium">
                
              </p>
            </div>
          </ScrollReveal>

          {/* Centered Gold CTA Button */}
          <ScrollReveal variant="slide-up" delay={0.25} className="flex flex-col items-center text-center">
            <a
              href="https://app.youform.com/forms/conyhf2h"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#bf9945] text-[#02066f] font-semibold text-base px-8 py-4 rounded hover:bg-[#bf9945]/90 transition-colors group text-center"
            >
              <span>Get a complimentary exterior inspection</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
