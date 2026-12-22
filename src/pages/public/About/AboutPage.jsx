import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, HeartHandshake, Award } from 'lucide-react';
import SectionHeader from '../../../components/common/SectionHeader';
import { BRAND_MEDIA } from '../../../data/mockData';

const AboutPage = () => (
  <div className="bg-[#FFF8EF]">
    <section className="bg-[#4A001D] text-[#FFF8EF] py-16 border-b border-[#D4A33B]/40">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-[#E8C77B] mb-3">Our Heritage &amp; Vision</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">
          Reimagining Indian Bridal Luxury
        </h1>
        <p className="mt-4 text-base text-[#FFF8EF]/80 leading-relaxed">
          RANI was created with one belief: every bride deserves to feel like royalty in authentic,
          hand-embroidered couture — sustainably, effortlessly, and without the retail price barrier.
        </p>
      </div>
    </section>

    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div className="rounded-3xl overflow-hidden border-2 border-[#D4A33B]/50 shadow-xl">
        <img src={BRAND_MEDIA.boutiqueInterior} alt="RANI partner bridal boutique" className="w-full h-[420px] object-cover" />
      </div>
      <div>
        <SectionHeader
          eyebrow="Rent. Celebrate. Repeat."
          title="Crafted for Celebrations That Last Forever"
          align="left"
        />
        <p className="text-sm text-[#5C444A] leading-relaxed mb-5">
          By connecting verified heritage boutiques from Jaipur, New Delhi, and Mumbai directly
          with brides and festive shoppers across India, RANI preserves artisanal zardozi, kundan,
          and gota patti craftsmanship while promoting conscious luxury.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          {[
            { icon: Award, title: 'Curated Authenticity', desc: 'Every piece is hand-inspected before joining RANI.' },
            { icon: ShieldCheck, title: 'Insured Rentals', desc: 'Protected deposits and transparent damage policies.' },
            { icon: Sparkles, title: 'Atelier Hygiene', desc: 'Complimentary steam sanitisation & dry-cleaning.' },
            { icon: HeartHandshake, title: 'Partner Empowerment', desc: 'Helping local boutiques scale digitally nationwide.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="luxury-card rounded-2xl p-4">
              <Icon className="w-5 h-5 text-[#4A001D] mb-2" />
              <h4 className="font-display text-sm font-semibold text-[#4A001D]">{title}</h4>
              <p className="text-xs text-[#5C444A] mt-1">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/collections" className="btn-royal px-7 py-3 rounded-full text-sm font-semibold inline-block">
            Explore Our Collections
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default AboutPage;
