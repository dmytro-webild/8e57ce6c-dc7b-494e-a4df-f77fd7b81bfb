import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function InspectionSection(): React.JSX.Element {
  const stages = [
    {
      number: "01",
      title: "Home Care Plan",
      copy: "Before the first service, you set the standard for each area and we provide the right cleaning method and schedule to keep it there year-round."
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

  return (
    <div data-webild-section="inspection" data-section="inspection" id="inspection">
      <section aria-label="Our Process" className="py-20 md:py-28 bg-[#02066f] text-[#f1ece4] overflow-hidden relative">
        {/* Subtle background glow effects */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#bf9945]/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#bf9945]/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="w-content-width mx-auto relative z-10">
          {/* Header */}
          <ScrollReveal variant="slide-up" className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#bf9945]/10 border border-[#bf9945]/30 text-xs md:text-sm font-semibold tracking-wider text-[#bf9945] uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#bf9945]" />
              <span>Effortless Maintenance</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-semibold text-[#f1ece4] leading-[1.18] tracking-tight text-balance">
              Our Process
            </h2>
            <p className="text-base md:text-lg text-[#f1ece4]/80 max-w-xl mx-auto mt-4 font-normal leading-relaxed">
              Three simple steps to keep your home’s exterior looking pristine all year long.
            </p>
          </ScrollReveal>

          {/* Three-Stage Process Grid */}
          <ScrollReveal variant="fade-blur" delay={0.1} className="mb-14 md:mb-18">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {stages.map((stage, idx) => (
                <div 
                  key={idx} 
                  className="group relative bg-[#040a85]/70 backdrop-blur-md border border-[#bf9945]/20 hover:border-[#bf9945]/50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#bf9945]/10 flex flex-col justify-between overflow-hidden"
                >
                  {/* Subtle hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#bf9945]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="inline-flex items-center justify-center size-12 rounded-xl bg-[#bf9945]/10 border border-[#bf9945]/30 text-[#bf9945] font-bold text-lg tracking-wider group-hover:bg-[#bf9945] group-hover:text-[#02066f] transition-all duration-300">
                        {stage.number}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#bf9945]/70 group-hover:text-[#bf9945] transition-colors flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-[#bf9945]/50 group-hover:text-[#bf9945]" />
                        Step {idx + 1}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-semibold text-[#f1ece4] mb-3 group-hover:text-[#bf9945] transition-colors duration-200">
                      {stage.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#f1ece4]/80 leading-relaxed">
                      {stage.copy}
                    </p>
                  </div>

                  {/* Sleek bottom accent line */}
                  <div className="w-0 group-hover:w-full h-0.5 bg-[#bf9945] transition-all duration-500 absolute bottom-0 left-0" />
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Guarantee / Promise Card */}
          <ScrollReveal variant="fade-blur" delay={0.2} className="max-w-3xl mx-auto mb-12">
            <div className="bg-gradient-to-r from-[#040a85]/90 via-[#060e9c]/90 to-[#040a85]/90 border border-[#bf9945]/35 rounded-2xl p-8 md:p-10 text-center shadow-xl relative overflow-hidden backdrop-blur-md group hover:border-[#bf9945]/60 transition-colors duration-300">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-[#bf9945]/10 border border-[#bf9945]/30 mb-4 text-[#bf9945]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#f1ece4] mb-3">
                Our Promise
              </h3>
              <p className="text-base md:text-lg text-[#f1ece4]/90 max-w-2xl mx-auto leading-relaxed">
                If your home drops below the standard between scheduled visits we'll clean it at no additional cost.
              </p>
            </div>
          </ScrollReveal>

          {/* Centered Gold CTA Button */}
          <ScrollReveal variant="slide-up" delay={0.25} className="flex flex-col items-center text-center">
            <a
              href="https://app.youform.com/forms/conyhf2h"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#bf9945] text-[#02066f] font-semibold text-base px-8 py-4 rounded-xl hover:bg-[#d4ac54] transition-all duration-300 shadow-lg shadow-[#bf9945]/20 hover:shadow-xl hover:shadow-[#bf9945]/30 hover:scale-[1.02] group text-center"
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
