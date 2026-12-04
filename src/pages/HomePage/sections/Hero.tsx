import React from 'react';
import Button from '@/components/ui/Button';
import TextAnimation from '@/components/ui/TextAnimation';
import ImageOrVideo from '@/components/ui/ImageOrVideo';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function HeroSection(): React.JSX.Element {
  return (
    <section data-webild-section="Hero" className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Single full-width cinematic hero background */}
      <div className="absolute inset-0 -z-10 w-full h-full">
        <ImageOrVideo
          videoSrc="https://storage.googleapis.com/webild/users/user_3HGof9QZxBPIQg7h8T53jziZ9o1/uploaded-1785935246434-glgcsti0.mp4?_wi=2"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="w-content-width mx-auto flex flex-col items-center text-center text-white relative z-10 gap-6">
        <div className="px-4 py-1.5 rounded-full bg-[#02066f]/80 backdrop-blur-md border border-white/20 text-xs md:text-sm font-semibold uppercase tracking-widest text-[#bf9945]">
          Premium Exterior cleaning for South Florida
        </div>

        <TextAnimation
          text="Your Home’s Exterior, Beautifully Maintained Year-Round."
          variant="slide-up"
          gradientText={false}
          tag="h1"
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white max-w-content-width leading-tight"
        />

        <TextAnimation
          text="We keep exterior cleaning off your to-do list and off your mind with scheduled services, 32-point exterior inspections, and a white-glove customer experience"
          variant="slide-up"
          gradientText={false}
          tag="p"
          className="text-lg md:text-2xl text-white/80 max-w-content-width font-light leading-relaxed"
        />

        <ScrollReveal variant="slide-up" delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
            <Button
              text="Get a complimentary exterior inspection"
              variant="primary"
              href="https://app.youform.com/forms/conyhf2h"
              className="px-7 py-3.5 h-auto text-base font-semibold bg-gradient-to-r from-[#a57d30] via-[#c59b4e] to-[#a57d30] text-white rounded-lg shadow-lg shadow-[#a57d30]/20 hover:shadow-xl hover:shadow-[#a57d30]/40 hover:scale-[1.02] transition-all duration-300 border border-[#e5c175]/30"
            />
            <Button
              text="Call now"
              variant="secondary"
              href="tel:+19542269454"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}