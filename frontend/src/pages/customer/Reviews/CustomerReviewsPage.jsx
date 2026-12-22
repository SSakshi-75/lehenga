import React from 'react';
import { Star } from 'lucide-react';
import { REVIEWS_DATA } from '../../../data/mockData';
import StatusBadge from '../../../components/common/StatusBadge';

const CustomerReviewsPage = () => (
  <div className="space-y-6">
    <div>
      <h2 className="font-display text-2xl font-semibold text-[#4A001D]">My Reviews</h2>
      <p className="text-xs text-[#5C444A] mt-1">Reviews you&apos;ve shared for rented RANI ensembles.</p>
    </div>

    <div className="grid md:grid-cols-2 gap-5">
      {REVIEWS_DATA.map((rev) => (
        <div key={rev.ReviewId} className="luxury-card rounded-2xl p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[#4A001D]">{rev.LehengaName}</h3>
              <p className="text-[11px] text-[#5C444A]">{rev.CreatedAt}</p>
            </div>
            <StatusBadge status={rev.Status} />
          </div>
          <div className="flex text-[#D4A33B]">
            {Array.from({ length: rev.Rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <p className="text-xs text-[#24151A] leading-relaxed">{rev.Comment}</p>
        </div>
      ))}
    </div>
  </div>
);

export default CustomerReviewsPage;
