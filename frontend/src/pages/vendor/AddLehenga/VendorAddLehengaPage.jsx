import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X } from 'lucide-react';
import FormField from '../../../components/forms/FormField';
import { CATEGORIES_DATA, COLORS_DATA, FABRICS_DATA, SIZES_DATA } from '../../../data/mockData';
import { useToast } from '../../../context/ToastContext';

const VendorAddLehengaPage = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    category: 'Bridal',
    description: '',
    workType: '',
    color: 'Royal Maroon',
    fabric: 'Pure Velvet',
    rentalPrice: '',
    securityDeposit: '',
    originalPrice: '',
    availableQuantity: '2',
    cleaningInstructions: 'Complimentary RANI dry-cleaning included after every rental.',
  });

  const [sizeQuantities, setSizeQuantities] = useState({ XS: 0, S: 1, M: 1, L: 1, XL: 0, XXL: 0 });
  const [previews, setPreviews] = useState([]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviews((prev) => [...prev, ...urls].slice(0, 6));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.rentalPrice || !form.securityDeposit) {
      showToast('Please enter Lehenga Name, Rental Price, and Security Deposit.', 'error');
      return;
    }
    showToast('Lehenga submitted successfully for Admin quality approval!', 'success');
    navigate('/vendor/lehengas');
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Add New Lehenga</h2>
        <p className="text-xs text-[#5C444A] mt-1">
          Submit complete details and clear studio photographs. New listings enter Pending Approval.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="luxury-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label="Lehenga Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Rajwada Velvet Bridal Lehenga" />
          <FormField label="Category" as="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} options={CATEGORIES_DATA.map((c) => c.CategoryName)} />
          <FormField label="Work Type" required value={form.workType} onChange={(e) => setForm({ ...form, workType: e.target.value })} placeholder="Zardozi & Dabka" />
          <FormField label="Color" as="select" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} options={COLORS_DATA.map((c) => c.ColorName)} />
          <FormField label="Fabric" as="select" value={form.fabric} onChange={(e) => setForm({ ...form, fabric: e.target.value })} options={FABRICS_DATA.map((f) => f.FabricName)} />
          <FormField label="Available Quantity" type="number" min="1" value={form.availableQuantity} onChange={(e) => setForm({ ...form, availableQuantity: e.target.value })} />
        </div>

        <FormField label="Description" as="textarea" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe silhouette, dupatta styling, embroidery heritage, and fit..." />

        <div className="grid sm:grid-cols-3 gap-4">
          <FormField label="Rental Price (3 Days ₹)" type="number" required value={form.rentalPrice} onChange={(e) => setForm({ ...form, rentalPrice: e.target.value })} placeholder="12500" />
          <FormField label="Security Deposit (₹)" type="number" required value={form.securityDeposit} onChange={(e) => setForm({ ...form, securityDeposit: e.target.value })} placeholder="7000" />
          <FormField label="Original Retail Price (₹)" type="number" value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })} placeholder="145000" />
        </div>

        {/* Size & Quantity Matrix */}
        <div>
          <label className="block text-xs font-semibold text-[#4A001D] mb-2.5">Sizes &amp; Quantities</label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {SIZES_DATA.map((s) => (
              <div key={s.SizeCode} className="p-2.5 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0] text-center">
                <span className="block text-xs font-semibold text-[#4A001D] mb-1">{s.SizeCode}</span>
                <input
                  type="number"
                  min="0"
                  value={sizeQuantities[s.SizeCode]}
                  onChange={(e) => setSizeQuantities({ ...sizeQuantities, [s.SizeCode]: Number(e.target.value) })}
                  className="w-full px-2 py-1 rounded-lg bg-white border border-[#E9D8C0] text-center text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Multi-Image Upload Preview */}
        <div>
          <label className="block text-xs font-semibold text-[#4A001D] mb-2">Lehenga Photographs (Up to 6)</label>
          <label className="block border-2 border-dashed border-[#D4A33B]/60 rounded-2xl p-6 text-center cursor-pointer hover:bg-[#FFF8EF] transition-colors">
            <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
            <Upload className="w-7 h-7 mx-auto text-[#D4A33B] mb-2" />
            <p className="text-xs font-semibold text-[#4A001D]">Click to upload high-resolution images</p>
            <p className="text-[11px] text-[#5C444A]">Recommended 3:4 portrait aspect ratio</p>
          </label>
          {previews.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-4">
              {previews.map((src, i) => (
                <div key={i} className="relative rounded-xl overflow-hidden aspect-[3/4] border border-[#D4A33B]/50">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setPreviews((p) => p.filter((_, idx) => idx !== i))}
                    className="absolute top-1 right-1 p-1 rounded-full bg-[#4A001D] text-white cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <FormField
          label="Cleaning Instructions"
          as="textarea"
          value={form.cleaningInstructions}
          onChange={(e) => setForm({ ...form, cleaningInstructions: e.target.value })}
        />

        <div className="flex flex-wrap gap-3 justify-end pt-2">
          <button type="button" onClick={() => navigate('/vendor/lehengas')} className="btn-outline-royal px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
            Cancel
          </button>
          <button type="submit" className="btn-royal px-8 py-2.5 rounded-full text-xs font-semibold cursor-pointer">
            Submit for Approval
          </button>
        </div>
      </form>
    </div>
  );
};

export default VendorAddLehengaPage;
