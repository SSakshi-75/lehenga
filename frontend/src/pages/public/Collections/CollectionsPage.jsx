import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import LehengaCard from '../../../components/cards/LehengaCard';
import EmptyState from '../../../components/common/EmptyState';
import {
  LEHENGAS_DATA,
  CATEGORIES_DATA,
  COLORS_DATA,
  FABRICS_DATA,
  SIZES_DATA,
} from '../../../data/mockData';

const WORK_TYPES = ['Zardozi & Dabka', 'Kundan & Zari', 'Pearl & Sequin', 'Mirror & Resham', 'Gota Patti', 'Antique Zari & Crystal'];

const CollectionsPage = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [color, setColor] = useState('All');
  const [size, setSize] = useState('All');
  const [fabric, setFabric] = useState('All');
  const [workType, setWorkType] = useState('All');
  const [maxPrice, setMaxPrice] = useState(20000);
  const [duration, setDuration] = useState('3');
  const [availability, setAvailability] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL query params (category / search) when clicking navbar links while staying on /collections
  useEffect(() => {
    setCategory(searchParams.get('category') || 'All');
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setColor('All');
    setSize('All');
    setFabric('All');
    setWorkType('All');
    setMaxPrice(20000);
    setDuration('3');
    setAvailability('All');
  };

  const filtered = useMemo(() => {
    let list = LEHENGAS_DATA.filter((l) => l.Status === 'Approved');
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (l) =>
          l.Name.toLowerCase().includes(q) ||
          l.VendorName.toLowerCase().includes(q) ||
          l.WorkType.toLowerCase().includes(q) ||
          l.ColorName.toLowerCase().includes(q)
      );
    }
    if (category !== 'All') list = list.filter((l) => l.CategoryName === category);
    if (color !== 'All') list = list.filter((l) => l.ColorName === color);
    if (fabric !== 'All') list = list.filter((l) => l.FabricName === fabric);
    if (workType !== 'All') list = list.filter((l) => l.WorkType.toLowerCase().includes(workType.toLowerCase().split(' ')[0]));
    if (size !== 'All') list = list.filter((l) => l.Sizes?.some((s) => s.SizeCode === size));
    if (availability !== 'All') list = list.filter((l) => l.AvailabilityStatus === availability);
    list = list.filter((l) => l.RentalPrice <= maxPrice);

    if (sortBy === 'price-asc') list.sort((a, b) => a.RentalPrice - b.RentalPrice);
    if (sortBy === 'price-desc') list.sort((a, b) => b.RentalPrice - a.RentalPrice);
    if (sortBy === 'rating') list.sort((a, b) => b.Rating - a.Rating);
    return list;
  }, [search, category, color, size, fabric, workType, maxPrice, availability, sortBy]);

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E9D8C0]">
        <h3 className="font-display text-lg font-semibold text-[#4A001D]">Filters</h3>
        <button onClick={resetFilters} className="text-xs font-medium text-[#A07219] hover:text-[#4A001D] cursor-pointer">
          Reset All
        </button>
      </div>

      {/* Category */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A001D] mb-2">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-[#E9D8C0] bg-white text-sm focus:border-[#D4A33B] focus:outline-none"
        >
          <option value="All">All Occasions</option>
          {CATEGORIES_DATA.map((c) => (
            <option key={c.CategoryId} value={c.CategoryName}>{c.CategoryName}</option>
          ))}
        </select>
      </div>

      {/* Rental Price */}
      <div>
        <div className="flex justify-between text-xs font-semibold text-[#4A001D] mb-2">
          <span className="uppercase tracking-wider">Max Rental Price</span>
          <span className="text-[#A07219]">₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min="4000"
          max="20000"
          step="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#4A001D]"
        />
        <div className="flex justify-between text-[10px] text-[#5C444A]">
          <span>₹4,000</span>
          <span>₹20,000</span>
        </div>
      </div>

      {/* Color */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A001D] mb-2">
          Color
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setColor('All')}
            className={`px-2.5 py-1 rounded-full text-xs border cursor-pointer ${
              color === 'All' ? 'bg-[#4A001D] text-[#E8C77B] border-[#4A001D]' : 'bg-white border-[#E9D8C0] text-[#5C444A]'
            }`}
          >
            All
          </button>
          {COLORS_DATA.map((c) => (
            <button
              key={c.ColorId}
              onClick={() => setColor(c.ColorName)}
              title={c.ColorName}
              className={`w-7 h-7 rounded-full border-2 cursor-pointer transition-transform ${
                color === c.ColorName ? 'border-[#4A001D] scale-110 ring-2 ring-[#D4A33B]' : 'border-[#E9D8C0]'
              }`}
              style={{ backgroundColor: c.HexCode }}
            />
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A001D] mb-2">
          Size
        </label>
        <div className="grid grid-cols-3 gap-2">
          {['All', ...SIZES_DATA.map((s) => s.SizeCode)].map((sz) => (
            <button
              key={sz}
              onClick={() => setSize(sz)}
              className={`py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                size === sz
                  ? 'bg-[#4A001D] text-[#E8C77B] border-[#4A001D]'
                  : 'bg-white text-[#24151A] border-[#E9D8C0] hover:border-[#D4A33B]'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Fabric */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A001D] mb-2">
          Fabric
        </label>
        <select
          value={fabric}
          onChange={(e) => setFabric(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-[#E9D8C0] bg-white text-sm focus:border-[#D4A33B] focus:outline-none"
        >
          <option value="All">All Fabrics</option>
          {FABRICS_DATA.map((f) => (
            <option key={f.FabricId} value={f.FabricName}>{f.FabricName}</option>
          ))}
        </select>
      </div>

      {/* Work Type */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A001D] mb-2">
          Work Type
        </label>
        <select
          value={workType}
          onChange={(e) => setWorkType(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-[#E9D8C0] bg-white text-sm focus:border-[#D4A33B] focus:outline-none"
        >
          <option value="All">All Embroidery</option>
          {WORK_TYPES.map((w) => (
            <option key={w} value={w}>{w}</option>
          ))}
        </select>
      </div>

      {/* Availability */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A001D] mb-2">
          Availability
        </label>
        <select
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-[#E9D8C0] bg-white text-sm focus:border-[#D4A33B] focus:outline-none"
        >
          <option value="All">All</option>
          <option value="Available">Available Now</option>
        </select>
      </div>

      {/* Rental Duration */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A001D] mb-2">
          Rental Duration
        </label>
        <div className="grid grid-cols-3 gap-2">
          {['3', '5', '7'].map((d) => (
            <button
              key={d}
              onClick={() => setDuration(d)}
              className={`py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                duration === d
                  ? 'bg-[#D4A33B] text-[#24151A] border-[#D4A33B] font-semibold'
                  : 'bg-white border-[#E9D8C0] text-[#24151A]'
              }`}
            >
              {d} Days
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#FFF8EF] min-h-screen">
      {/* Banner */}
      <div className="bg-[#4A001D] text-[#FFF8EF] py-12 border-b border-[#D4A33B]/40">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#E8C77B] mb-2">Luxury Rental Edit</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold">
            {category === 'All' ? 'All Designer Lehengas' : `${category} Collection`}
          </h1>
          <p className="mt-3 text-sm text-[#FFF8EF]/80 max-w-xl mx-auto">
            Browse curated bridal, reception, and festive ensembles — dry-cleaned, insured, and delivered ready to wear.
          </p>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="luxury-card rounded-2xl p-6 sticky top-28">
            <FilterPanel />
          </div>
        </aside>

        {/* Product Area */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-6 bg-white p-4 rounded-2xl border border-[#E9D8C0]">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#5C444A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, boutique, work..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-[#FFF8EF] border border-[#E9D8C0] focus:outline-none focus:border-[#D4A33B]"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden px-3.5 py-2 rounded-xl border border-[#4A001D] text-[#4A001D] text-xs font-semibold flex items-center gap-1.5"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
              </button>
              <span className="hidden sm:inline text-xs text-[#5C444A]">
                <strong className="text-[#4A001D]">{filtered.length}</strong> ensembles
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#E9D8C0] bg-white text-xs font-medium text-[#24151A] focus:outline-none focus:border-[#D4A33B]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No matching lehengas found"
              description="Try adjusting your filters or clearing search keywords to explore our full bridal gallery."
              actionLabel="Reset All Filters"
              onAction={resetFilters}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <LehengaCard key={item.LehengaId} lehenga={item} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-80 max-w-[85vw] bg-[#FFF8EF] h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex justify-end mb-2">
              <button onClick={() => setMobileFilterOpen(false)} className="p-1 text-[#4A001D]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterPanel />
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setMobileFilterOpen(false)} />
        </div>
      )}
    </div>
  );
};

export default CollectionsPage;
