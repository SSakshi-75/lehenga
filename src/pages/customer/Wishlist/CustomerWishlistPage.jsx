import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import LehengaCard from '../../../components/cards/LehengaCard';
import EmptyState from '../../../components/common/EmptyState';
import { LEHENGAS_DATA } from '../../../data/mockData';
import { useWishlist } from '../../../context/WishlistContext';

const CustomerWishlistPage = () => {
  const { wishlistIds } = useWishlist();
  const navigate = useNavigate();
  const items = LEHENGAS_DATA.filter((l) => wishlistIds.includes(l.LehengaId));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#4A001D]">My Saved Wishlist</h2>
        <p className="text-xs text-[#5C444A] mt-1">{items.length} curated lehenga(s) saved for your upcoming occasions.</p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Explore our bridal & festive collection and save your favorite silhouettes here."
          actionLabel="Explore Collection"
          onAction={() => navigate('/collections')}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <LehengaCard key={item.LehengaId} lehenga={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerWishlistPage;
