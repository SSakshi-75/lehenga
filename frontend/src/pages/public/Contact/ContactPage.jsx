import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import FormField from '../../../components/forms/FormField';
import { useToast } from '../../../context/ToastContext';

const ContactPage = () => {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', mobile: '', subject: 'Bridal Styling Inquiry', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      showToast('Please complete all required fields.', 'error');
      return;
    }
    showToast('Thank you! Our bridal concierge will reach out within 24 hours.', 'success');
    setForm({ name: '', email: '', mobile: '', subject: 'Bridal Styling Inquiry', message: '' });
  };

  return (
    <div className="bg-[#FFF8EF] min-h-screen">
      <section className="bg-[#4A001D] text-[#FFF8EF] py-14 border-b border-[#D4A33B]/40 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-[#E8C77B] mb-2">Here For You</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">Contact Concierge</h1>
        <p className="mt-3 text-sm text-[#FFF8EF]/80 max-w-lg mx-auto px-4">
          Questions about sizing, bridal trials, bulk wedding bookings, or boutique partnerships?
        </p>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          {[
            { icon: MapPin, title: 'Flagship Studio', value: '14, Heritage Arcade, Johari Bazaar, Jaipur, Rajasthan 302003' },
            { icon: Phone, title: 'Bridal Helpline', value: '+91 98290 11223' },
            { icon: Mail, title: 'Concierge Email', value: 'concierge@rani.in' },
            { icon: Clock, title: 'Studio Hours', value: 'Mon – Sun: 10:30 AM – 8:00 PM IST' },
          ].map(({ icon: Icon, title, value }) => (
            <div key={title} className="luxury-card rounded-2xl p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#4A001D] text-[#E8C77B] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display text-base font-semibold text-[#4A001D]">{title}</h4>
                <p className="text-xs text-[#5C444A] mt-1 leading-relaxed">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 luxury-card rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Send Us a Message</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField
              label="Full Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ananya Sharma"
            />
            <FormField
              label="Email Address"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="ananya@example.com"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField
              label="Mobile Number"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              placeholder="+91 98765 43210"
            />
            <FormField
              label="Inquiry Type"
              as="select"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              options={['Bridal Styling Inquiry', 'Booking Assistance', 'Boutique Partnership', 'Refund / Deposit Query']}
            />
          </div>
          <FormField
            label="Message"
            as="textarea"
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell us about your event date and preferred lehenga styles..."
          />
          <button type="submit" className="btn-royal px-8 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 cursor-pointer">
            <Send className="w-4 h-4" /> Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
