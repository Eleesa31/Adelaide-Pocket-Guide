import React from 'react';
import { Heart, Bus, Phone, Compass, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="bg-[#111F1D] text-stone-300 border-t border-[#87A09B]/20">
      {/* Acknowledgement of Country banner */}
      <div className="bg-[#0C1715] border-b border-[#87A09B]/15 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-stone-400 text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0A868C] animate-pulse" />
            <p className="leading-relaxed">
              <strong>Acknowledgement of Country:</strong> We acknowledge the Kaurna Meyunna people, the traditional custodians of the Adelaide Plains (Tarntanya), and pay respect to their elders past and present.
            </p>
          </div>
          <span className="text-stone-400 text-[11px] whitespace-nowrap">
            Tarntanya (Adelaide) • South Australia
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand & mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#0A868C] flex items-center justify-center text-white font-bold shadow-sm">
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-white">Adelaide Pocket Guide</span>
            </div>
            <p className="text-xs text-stone-300/80 leading-relaxed">
              Empowering international students to discover Adelaide affordably, confidently and independently. Bringing budget activities, cheap eats, student deals and transparent transit into one welcoming pocket companion.
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0A868C]/15 text-[11px] text-[#A0AA9B] border border-[#0A868C]/30">
              <ShieldCheck className="w-3.5 h-3.5 text-[#87A09B]" />
              <span>Independent Student Initiative</span>
            </div>
          </div>

          {/* Quick Discovery Links */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-3">
              Explore Adelaide
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onSelectTab('explore')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  $0 Free Cultural Heritage Trail
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('explore')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  Glenelg Beach & Coastal Jetty Sunsets
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('explore')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  Adelaide Botanic Gardens & Glasshouses
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('food')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  Chinatown & Central Market Cheap Eats
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectTab('cafe-blog');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#87A09B] transition-colors cursor-pointer text-left"
                >
                  Study, Breakfast &amp; Cat Cafes Blog
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('food')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  Bakery on O’Connell (24/7 Student Staple)
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('plan')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  Interactive Outing Cost Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectTab('saved');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#87A09B] transition-colors cursor-pointer text-left"
                >
                  My Saved Places (Bookmarks)
                </button>
              </li>
            </ul>
          </div>

          {/* Student Essentials */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-3">
              Student Essentials
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onSelectTab('essentials')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  Free City Tram Zone (South Tce to AEC)
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('essentials')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  Free 98A/98C City Connector Buses
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('essentials')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  $27 / 28-Day Student Concession Pass
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('essentials')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  Palace Nova $10.50 Student Mondays
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('essentials')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  OSHC & Direct-Billing Student Clinics
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('essentials')} className="hover:text-[#87A09B] transition-colors cursor-pointer text-left">
                  Local Slang & Culture Decoder
                </button>
              </li>
            </ul>
          </div>

          {/* Emergency & Helpful Contacts */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-3">
              Important Adelaide Numbers
            </h4>
            <div className="space-y-2.5 text-xs text-stone-300">
              <div className="flex items-start gap-2 bg-[#0C1715]/80 p-2 rounded-xl border border-[#87A09B]/20">
                <Phone className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-stone-100">000 (Triple Zero)</span>
                  <p className="text-[11px] text-stone-400">Life-threatening Emergency (Free)</p>
                </div>
              </div>
              <div className="flex items-start gap-2 bg-[#0C1715]/80 p-2 rounded-xl border border-[#87A09B]/20">
                <Phone className="w-4 h-4 text-[#D0A18F] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-stone-100">131 444</span>
                  <p className="text-[11px] text-stone-400">Non-Emergency Police Assistance</p>
                </div>
              </div>
              <div className="flex items-start gap-2 bg-[#0C1715]/80 p-2 rounded-xl border border-[#87A09B]/20">
                <Bus className="w-4 h-4 text-[#0A868C] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-stone-100">1300 311 108</span>
                  <p className="text-[11px] text-stone-400">Adelaide Metro InfoLine (7am–8pm)</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Academic Prototype Disclaimer */}
        <div className="mt-10 pt-6 border-t border-[#87A09B]/20">
          <div className="bg-[#0C1715]/90 border border-[#87A09B]/25 rounded-xl px-4 py-3 text-center">
            <p className="text-xs text-stone-300 leading-relaxed max-w-4xl mx-auto">
              This website is a student-created prototype developed for an academic assessment at Flinders University. The business, products and services presented are fictional and are not available for purchase or commercial engagement. This website is intended for educational purposes only.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-5 border-t border-[#87A09B]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="flex items-center gap-1.5">
            <span>Built with care for international students living in South Australia</span>
            <Heart className="w-3.5 h-3.5 text-[#D0A18F] fill-[#D0A18F] inline" />
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Adelaide Pocket Guide</span>
            <span>•</span>
            <button onClick={() => onSelectTab('about')} className="hover:text-stone-200 cursor-pointer">
              FAQs & Feedback
            </button>
            <span>•</span>
            <span>Prices reviewed for 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
