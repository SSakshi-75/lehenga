import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Mail, Phone, MapPin, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

const Footer = () => {
  return (
    <footer className="bg-[#4A001D] text-[#FFF8EF] border-t-2 border-[#D4A33B]">
      {/* Trust Strip */}
      <div className="border-b border-[#D4A33B]/25">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          {[
            { icon: Sparkles, title: 'Sanitised Luxury', desc: 'Dry-cleaned & steam-finished by atelier experts' },
            { icon: Truck, title: 'Insured Pan-India Delivery', desc: 'Arrives 2 days early with effortless pickup' },
            { icon: ShieldCheck, title: '100% Refundable Deposit', desc: 'Protected security deposit returned within 48 hrs' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center justify-center md:justify-start gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#650020] border border-[#D4A33B]/60 flex items-center justify-center text-[#E8C77B] shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#E8C77B]">{title}</h4>
                <p className="text-xs text-[#FFF8EF]/75">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <BrandLogo size="lg" roundedBg className="mb-4" />
          <p className="text-xs leading-relaxed text-[#FFF8EF]/80 max-w-xs">
            RANI is India&apos;s premier luxury lehenga rental platform — curating verified bridal,
            reception, and festive ensembles from heritage boutiques.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a
              href="#instagram"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-[#650020] border border-[#D4A33B]/50 flex items-center justify-center text-[#E8C77B] hover:bg-[#D4A33B] hover:text-[#24151A] transition-colors"
            >
              <Camera className="w-4 h-4" />
            </a>
            <a
              href="mailto:concierge@rani.in"
              aria-label="Email"
              className="w-9 h-9 rounded-full bg-[#650020] border border-[#D4A33B]/50 flex items-center justify-center text-[#E8C77B] hover:bg-[#D4A33B] hover:text-[#24151A] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="tel:+919829011223"
              aria-label="Phone"
              className="w-9 h-9 rounded-full bg-[#650020] border border-[#D4A33B]/50 flex items-center justify-center text-[#E8C77B] hover:bg-[#D4A33B] hover:text-[#24151A] transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-[#E8C77B] mb-4">Collections</h4>
          <ul className="space-y-2.5 text-sm text-[#FFF8EF]/80">
            <li><Link to="/collections?category=Bridal" className="hover:text-[#E8C77B] transition-colors">Bridal Lehengas</Link></li>
            <li><Link to="/collections?category=Reception" className="hover:text-[#E8C77B] transition-colors">Reception Couture</Link></li>
            <li><Link to="/collections?category=Engagement" className="hover:text-[#E8C77B] transition-colors">Engagement Edit</Link></li>
            <li><Link to="/collections?category=Party%20Wear" className="hover:text-[#E8C77B] transition-colors">Party Wear</Link></li>
            <li><Link to="/collections?category=Haldi%20%2F%20Mehendi" className="hover:text-[#E8C77B] transition-colors">Haldi &amp; Mehendi</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-[#E8C77B] mb-4">Explore RANI</h4>
          <ul className="space-y-2.5 text-sm text-[#FFF8EF]/80">
            <li><Link to="/about" className="hover:text-[#E8C77B] transition-colors">About Us</Link></li>
            <li><Link to="/#how-it-works" className="hover:text-[#E8C77B] transition-colors">How Rental Works</Link></li>
            <li><Link to="/register?role=Vendor" className="hover:text-[#E8C77B] transition-colors">Partner Boutique Registration</Link></li>
            <li><Link to="/contact" className="hover:text-[#E8C77B] transition-colors">Contact Concierge</Link></li>
            <li><Link to="/login" className="hover:text-[#E8C77B] transition-colors">Account Login</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-[#E8C77B] mb-4">Boutique Concierge</h4>
          <ul className="space-y-3 text-xs text-[#FFF8EF]/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#E8C77B] shrink-0 mt-0.5" />
              <span>14, Heritage Arcade, Johari Bazaar, Jaipur, Rajasthan 302003</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#E8C77B] shrink-0" />
              <span>+91 98290 11223</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#E8C77B] shrink-0" />
              <span>concierge@rani.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#D4A33B]/25 py-5 px-4 text-center text-xs text-[#FFF8EF]/65">
        © {new Date().getFullYear()} RANI – Rent. Celebrate. Repeat. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
