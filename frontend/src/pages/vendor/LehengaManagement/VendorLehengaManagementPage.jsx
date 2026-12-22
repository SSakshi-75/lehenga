import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Eye, Edit, Trash2 } from 'lucide-react';
import DataTable from '../../../components/tables/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import { LEHENGAS_DATA } from '../../../data/mockData';
import { formatCurrency } from '../../../utils/formatters';
import { useToast } from '../../../context/ToastContext';

const VendorLehengaManagementPage = () => {
  const { showToast } = useToast();
  const [lehengas, setLehengas] = useState(LEHENGAS_DATA);

  const handleDelete = (id) => {
    setLehengas((prev) => prev.filter((l) => l.LehengaId !== id));
    showToast('Lehenga listing removed from catalog.', 'info');
  };

  const columns = [
    {
      header: 'Lehenga',
      accessor: 'Name',
      render: (r) => (
        <div className="flex items-center gap-3">
          <img src={r.Images?.[0]} alt="" className="w-10 h-12 rounded-lg object-cover border border-[#E9D8C0]" />
          <div>
            <p className="font-semibold text-xs text-[#4A001D]">{r.Name}</p>
            <p className="text-[11px] text-[#5C444A]">{r.FabricName} • {r.ColorName}</p>
          </div>
        </div>
      ),
    },
    { header: 'Category', accessor: 'CategoryName' },
    { header: 'Rent / 3d', accessor: 'RentalPrice', render: (r) => <strong>{formatCurrency(r.RentalPrice)}</strong> },
    { header: 'Deposit', accessor: 'SecurityDeposit', render: (r) => formatCurrency(r.SecurityDeposit) },
    { header: 'Qty', accessor: 'AvailableQuantity' },
    { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
    {
      header: 'Actions',
      sortable: false,
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <Link to={`/lehenga/${r.LehengaId}`} className="p-1.5 rounded-lg border border-[#E9D8C0] text-[#4A001D] hover:bg-[#FFF8EF]" title="View">
            <Eye className="w-3.5 h-3.5" />
          </Link>
          <Link to="/vendor/lehengas/add" className="p-1.5 rounded-lg border border-[#E9D8C0] text-[#A07219] hover:bg-[#FFF8EF]" title="Edit">
            <Edit className="w-3.5 h-3.5" />
          </Link>
          <button onClick={() => handleDelete(r.LehengaId)} className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer" title="Delete">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Lehenga Management</h2>
          <p className="text-xs text-[#5C444A] mt-1">Manage boutique catalog items, pricing tiers, sizes, and approval status.</p>
        </div>
        <Link to="/vendor/lehengas/add" className="btn-royal px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2">
          <PlusCircle className="w-4 h-4" /> Add New Lehenga
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={lehengas}
        searchPlaceholder="Search lehenga name or fabric..."
        filterKey="Status"
        filterOptions={['Approved', 'Pending', 'Rejected', 'Inactive', 'Damaged']}
      />
    </div>
  );
};

export default VendorLehengaManagementPage;
