import { Sparkles } from 'lucide-react';
import { marqueeWords } from '../data/siteConfig';
import Section from './Section';

export default function Marquee() {
  const repeated = [...marqueeWords, ...marqueeWords, ...marqueeWords];

  return (
    <Section tone="accent" noPadding className="py-5 select-none">
      <div className="marquee-wrapper relative w-full overflow-hidden">
        <div className="animate-marquee-left items-center">
          {repeated.map((item, idx) => (
            <div key={`${item.text}-${idx}`} className="flex items-center shrink-0">
              <span
                className={`text-2xl sm:text-4xl lg:text-5xl font-heading font-bold uppercase tracking-tight px-6 ${
                  item.solid ? 'text-[var(--sec-text)]' : 'text-stroke-theme'
                }`}
              >
                {item.text}
              </span>
              <span className="text-[var(--sec-text)] inline-flex items-center justify-center px-2" aria-hidden="true">
                <Sparkles className="w-6 h-6 sm:w-7 sm:h-7" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
