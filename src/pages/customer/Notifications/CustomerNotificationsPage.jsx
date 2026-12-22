import React, { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { NOTIFICATIONS_DATA } from '../../../data/mockData';

const CustomerNotificationsPage = () => {
  const [items, setItems] = useState(NOTIFICATIONS_DATA);

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, IsRead: true })));
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Notifications</h2>
          <p className="text-xs text-[#5C444A] mt-1">Booking confirmations, dispatch alerts, and refund updates.</p>
        </div>
        <button onClick={markAllRead} className="text-xs font-semibold text-[#4A001D] hover:text-[#A07219] inline-flex items-center gap-1.5 cursor-pointer">
          <CheckCheck className="w-4 h-4" /> Mark all read
        </button>
      </div>

      <div className="space-y-3">
        {items.map((n) => (
          <div
            key={n.NotificationId}
            className={`luxury-card rounded-2xl p-4 flex items-start gap-3.5 ${
              !n.IsRead ? 'border-l-4 border-l-[#D4A33B] bg-white' : 'bg-[#FFF8EF]/60 opacity-85'
            }`}
          >
            <div className="w-9 h-9 rounded-full bg-[#4A001D] text-[#E8C77B] flex items-center justify-center shrink-0">
              <Bell className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-sm font-semibold text-[#4A001D]">{n.Title}</h4>
                <span className="text-[11px] text-[#5C444A]">{n.Time}</span>
              </div>
              <p className="text-xs text-[#5C444A] mt-1">{n.Message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerNotificationsPage;
