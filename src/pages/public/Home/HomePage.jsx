import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  HeartHandshake,
  Star,
  CalendarDays,
  CheckCircle2,
  Camera,
  MapPin,
} from 'lucide-react';
import SectionHeader from '../../../components/common/SectionHeader';
import LehengaCard from '../../../components/cards/LehengaCard';
import {
  BRAND_MEDIA,
  CATEGORIES_DATA,
  LEHENGAS_DATA,
  VENDORS_DATA,
  REVIEWS_DATA,
  INSTAGRAM_GALLERY,
} from '../../../data/mockData';
import { useToast } from '../../../context/ToastContext';

const HomePage = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const approvedLehengas = LEHENGAS_DATA.filter((l) => l.Status === 'Approved');
  const featuredLehengas = approvedLehengas.filter((l) => l.IsFeatured).slice(0, 4);
  const trendingBridal = approvedLehengas.filter((l) => l.IsTrending).slice(0, 4);
  const newArrivals = approvedLehengas.filter((l) => l.IsNewArrival).slice(0, 4);
  const partnerBoutiques = VENDORS_DATA.filter((v) => v.ApprovalStatus === 'Approved');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast('Welcome to the RANI Royal Circle! Check your inbox for ₹500 off.', 'success');
    setEmail('');
  };

  return (
    <div className="bg-[#FFF8EF]">
      {/* 1–4. HERO BANNER */}
      <section className="relative min-h-[580px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#24151A]">
        <img
          src={BRAND_MEDIA.heroBridal}
          alt="Bride in Royal Maroon Zardozi Lehenga"
          className="absolute inset-0 w-full h-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#24151A]/90 via-[#4A001D]/65 to-transparent" />

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4A001D]/70 border border-[#D4A33B]/70 text-[#E8C77B] text-xs font-medium tracking-widest uppercase mb-6 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Royal Bridal Couture • On Rent
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-semibold text-[#FFF8EF] leading-[1.12]">
              Your Dream Lehenga, <br />
              <span className="text-[#E8C77B] italic">Without the Dream Price.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#FFF8EF]/90 leading-relaxed max-w-lg">
              Rent luxury. Celebrate beautifully. Discover curated zardozi bridal lehengas,
              reception couture, and festive silhouettes from India&apos;s finest boutiques.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/collections"
                className="btn-gold px-7 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/register?role=Vendor"
                className="px-7 py-3.5 rounded-full text-sm font-medium text-[#FFF8EF] border border-[#E8C77B]/70 hover:bg-[#FFF8EF]/10 transition-all"
              >
                Partner Your Boutique
              </Link>
            </div>

            <div className="mt-10 pt-6 border-t border-[#D4A33B]/30 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <p className="font-display text-2xl font-semibold text-[#E8C77B]">200+</p>
                <p className="text-xs text-[#FFF8EF]/75">Designer Lehengas</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#E8C77B]">90%</p>
                <p className="text-xs text-[#FFF8EF]/75">Savings vs Retail</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#E8C77B]">4.9★</p>
                <p className="text-xs text-[#FFF8EF]/75">Happy Brides</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SHOP BY OCCASION */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeader
          eyebrow="Curated For Every Ceremony"
          title="Shop by Occasion"
          subtitle="From grand pheras to sunlit haldis, select a silhouette crafted for your moment."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {CATEGORIES_DATA.map((cat) => (
            <Link
              key={cat.CategoryId}
              to={`/collections?category=${encodeURIComponent(cat.CategoryName)}`}
              className="group luxury-card rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[3/4] overflow-hidden relative bg-[#FDF3E4]">
                <img
                  src={cat.ImageUrl}
                  alt={cat.CategoryName}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24151A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 inset-x-3 text-center">
                  <h3 className="font-display text-base font-semibold text-[#FFF8EF]">
                    {cat.CategoryName}
                  </h3>
                  <p className="text-[11px] text-[#E8C77B]">{cat.LehengaCount} Styles</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. FEATURED LEHENGA COLLECTION */}
      <section className="bg-white border-y border-[#E9D8C0]/70 py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeader
              eyebrow="Signature Edit"
              title="Featured Lehenga Collection"
              subtitle="Hand-selected masterpieces from verified heritage bridal houses."
              align="left"
            />
            <Link
              to="/collections"
              className="btn-outline-royal px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 shrink-0 self-start sm:self-center"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredLehengas.map((lehenga) => (
              <LehengaCard key={lehenga.LehengaId} lehenga={lehenga} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. TRENDING BRIDAL LEHENGAS */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeader
          eyebrow="Most Booked This Season"
          title="Trending Bridal Lehengas"
          subtitle="Velvet zardozi, kundan silk, and mirror-work silhouettes loved by modern brides."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingBridal.map((lehenga) => (
            <LehengaCard key={lehenga.LehengaId} lehenga={lehenga} />
          ))}
        </div>
      </section>

      {/* 8. NEW ARRIVALS */}
      <section className="bg-[#FDF3E4] border-y border-[#E9D8C0] py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Fresh From The Atelier"
            title="New Arrivals"
            subtitle="Just inducted luxury rentals — reserve your wedding dates before they book out."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((lehenga) => (
              <LehengaCard key={lehenga.LehengaId} lehenga={lehenga} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. HOW RENTAL WORKS – 4 STEPS */}
      <section id="how-it-works" className="bg-[#4A001D] text-[#FFF8EF] py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Effortless Luxury"
            title="How RANI Works"
            subtitle="From browsing to wearing to returning — four seamless steps tailored around your celebration."
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                icon: Sparkles,
                title: 'Browse & Choose',
                desc: 'Explore verified bridal & festive lehengas by occasion, fabric, color, and budget.',
              },
              {
                step: '02',
                icon: CalendarDays,
                title: 'Select Dates & Size',
                desc: 'Check live availability calendar, pick your size, and choose a 3, 5, or 7-day rental window.',
              },
              {
                step: '03',
                icon: Truck,
                title: 'Doorstep Delivery',
                desc: 'Receive your steam-pressed, dry-cleaned lehenga 2 days before your event with insured shipping.',
              },
              {
                step: '04',
                icon: HeartHandshake,
                title: 'Celebrate & Return',
                desc: 'Shine at your event! Schedule a doorstep pickup — we handle cleaning and refund your deposit.',
              },
            ].map(({ step, icon: Icon, title, desc }) => (
              <div
                key={step}
                className="relative p-6 rounded-2xl bg-[#650020]/80 border border-[#D4A33B]/45 hover:border-[#E8C77B] transition-all"
              >
                <span className="font-display text-4xl font-semibold text-[#D4A33B]/35 absolute top-4 right-5">
                  {step}
                </span>
                <div className="w-12 h-12 rounded-xl bg-[#4A001D] border border-[#D4A33B] flex items-center justify-center text-[#E8C77B] mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#E8C77B] mb-2">{title}</h3>
                <p className="text-sm text-[#FFF8EF]/80 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHY CHOOSE RANI */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden border-2 border-[#D4A33B]/50 shadow-xl">
              <img
                src={BRAND_MEDIA.craftsmanshipDetail}
                alt="Handcrafted antique gold zardozi embroidery"
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#4A001D] text-[#FFF8EF] rounded-2xl p-5 border border-[#D4A33B] shadow-2xl max-w-[230px]">
              <p className="font-display text-2xl font-semibold text-[#E8C77B]">₹1.8L+</p>
              <p className="text-xs text-[#FFF8EF]/85 mt-1">
                Average bridal ensemble retail value rented from just ₹9,800
              </p>
            </div>
          </div>

          <div>
            <SectionHeader
              eyebrow="The RANI Promise"
              title="Why Choose RANI"
              subtitle="Every ensemble undergoes a 14-point luxury inspection so you step into the spotlight with complete confidence."
              align="left"
            />
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { icon: ShieldCheck, title: 'Verified Boutiques Only', desc: 'GST & quality-audited heritage partners across India.' },
                { icon: CheckCircle2, title: 'Hygiene Guaranteed', desc: 'Hospital-grade steam sanitisation & dry-cleaning included.' },
                { icon: CalendarDays, title: 'On-Time Guarantee', desc: 'Guaranteed arrival 48 hours prior to your celebration.' },
                { icon: HeartHandshake, title: 'Transparent Deposits', desc: '100% refundable security deposits returned within 48 hours.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="luxury-card rounded-2xl p-5">
                  <Icon className="w-5 h-5 text-[#4A001D] mb-2.5" />
                  <h4 className="font-display text-base font-semibold text-[#4A001D] mb-1">{title}</h4>
                  <p className="text-xs text-[#5C444A] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FEATURED BOUTIQUE PARTNERS */}
      <section className="bg-white border-y border-[#E9D8C0]/70 py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Curated Houses"
            title="Featured Boutique Partners"
            subtitle="Direct collaborations with renowned bridal ateliers from Jaipur, Delhi, and Mumbai."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partnerBoutiques.map((vendor) => (
              <div key={vendor.VendorId} className="luxury-card rounded-2xl overflow-hidden group">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={vendor.BoutiqueImage}
                    alt={vendor.BusinessName}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-[#4A001D] text-xs font-semibold flex items-center gap-1 border border-[#D4A33B]/40">
                    <Star className="w-3.5 h-3.5 fill-[#D4A33B] text-[#D4A33B]" />
                    {vendor.Rating}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold text-[#4A001D]">
                    {vendor.BusinessName}
                  </h3>
                  <p className="text-xs text-[#5C444A] flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#D4A33B]" />
                    {vendor.City}, {vendor.State}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#E9D8C0]/60 flex items-center justify-between text-xs">
                    <span className="text-[#5C444A]">
                      <strong className="text-[#4A001D]">{vendor.TotalLehengas}</strong> Lehengas Listed
                    </span>
                    <Link
                      to="/collections"
                      className="font-semibold text-[#4A001D] hover:text-[#A07219]"
                    >
                      Explore Atelier →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CUSTOMER TESTIMONIALS */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeader
          eyebrow="Bride Stories"
          title="Customer Testimonials"
          subtitle="Hear from brides and guests who celebrated their moments in RANI couture."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS_DATA.map((review) => (
            <div key={review.ReviewId} className="luxury-card rounded-2xl p-6 flex flex-col">
              <div className="flex items-center gap-0.5 text-[#D4A33B] mb-3">
                {Array.from({ length: review.Rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#24151A] leading-relaxed flex-1 italic">
                &ldquo;{review.Comment}&rdquo;
              </p>
              <div className="mt-5 pt-3 border-t border-[#E9D8C0]/60">
                <p className="font-display text-sm font-semibold text-[#4A001D]">
                  {review.CustomerName}
                </p>
                <p className="text-[11px] text-[#5C444A]">
                  {review.City} • {review.LehengaName}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 13. INSTAGRAM-STYLE FASHION GALLERY */}
      <section id="instagram" className="bg-[#FDF3E4] border-t border-[#E9D8C0] py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="@RaniCoutureIndia"
            title="Celebrated Moments Gallery"
            subtitle="Real silhouettes styled for royal weddings, cocktails, and joyous festivities."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {INSTAGRAM_GALLERY.map((post) => (
              <Link
                key={post.id}
                to="/collections"
                className="group relative aspect-square rounded-2xl overflow-hidden border border-[#D4A33B]/35"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#4A001D]/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center text-[#FFF8EF]">
                  <Camera className="w-5 h-5 text-[#E8C77B] mb-1.5" />
                  <p className="text-[11px] font-medium leading-tight">{post.caption}</p>
                  <span className="text-[10px] text-[#E8C77B] mt-1">{post.likes} likes</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 14. NEWSLETTER SUBSCRIPTION */}
      <section className="max-w-[1100px] mx-auto px-4 sm:px-6 py-20">
        <div className="rounded-3xl bg-[#4A001D] border-2 border-[#D4A33B] p-8 sm:p-12 text-center shadow-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C77B] mb-3">
            The Royal Circle
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FFF8EF]">
            Unlock ₹500 Off Your First Rental
          </h2>
          <p className="mt-3 text-sm text-[#FFF8EF]/80 max-w-lg mx-auto">
            Receive early access to newly inducted bridal couture, seasonal styling notes, and
            private member offers.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="mt-7 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3 rounded-full bg-white text-sm text-[#24151A] focus:outline-none focus:ring-2 focus:ring-[#D4A33B]"
            />
            <button
              type="submit"
              className="btn-gold px-7 py-3 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              Join Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
