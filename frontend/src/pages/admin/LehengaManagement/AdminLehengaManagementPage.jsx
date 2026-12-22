import React, { useState } from 'react';
import { Eye, CheckCircle2, XCircle } from 'lucide-react';
import DataTable from '../../../components/tables/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import ConfirmModal from '../../../components/modals/ConfirmModal';
import FormField from '../../../components/forms/FormField';
import { LEHENGAS_DATA } from '../../../data/mockData';
import { formatCurrency } from '../../../utils/formatters';
import { useToast } from '../../../context/ToastContext';

const AdminLehengaManagementPage = () => {
  const { showToast } = useToast();
  const [lehengas, setLehengas] = useState(LEHENGAS_DATA);
  const [selected, setSelected] = useState(null);
  const [remarks, setRemarks] = useState('');

  const updateStatus = (id, status) => {
    setLehengas((prev) => prev.map((l) => (l.LehengaId === id ? { ...l, Status: status } : l)));
    showToast(`Lehenga marked as ${status}.`, status === 'Approved' ? 'success' : 'info');
    setSelected(null);
    setRemarks('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Lehenga Management &amp; Approvals</h2>
        <p className="text-xs text-[#5C444A] mt-1">Inspect boutique submissions, imagery, and pricing prior to publishing.</p>
      </div>

      <DataTable
        data={lehengas}
        filterKey="Status"
        filterOptions={['Approved', 'Pending', 'Rejected', 'Inactive']}
        columns={[
          {
            header: 'Lehenga',
            accessor: 'Name',
            render: (r) => (
              <div className="flex items-center gap-2.5">
                <img src={r.Images?.[0]} alt="" className="w-10 h-12 rounded-lg object-cover" />
                <div>
                  <p className="text-xs font-semibold text-[#4A001D]">{r.Name}</p>
                  <p className="text-[11px] text-[#5C444A]">{r.VendorName}</p>
                </div>
              </div>
            ),
          },
          { header: 'Category', accessor: 'CategoryName' },
          { header: 'Rent / 3d', accessor: 'RentalPrice', render: (r) => formatCurrency(r.RentalPrice) },
          { header: 'Deposit', accessor: 'SecurityDeposit', render: (r) => formatCurrency(r.SecurityDeposit) },
          { header: 'Status', accessor: 'Status', render: (r) => <StatusBadge status={r.Status} /> },
          {
            header: 'Action',
            sortable: false,
            render: (r) => (
              <button
                onClick={() => setSelected(r)}
                className="px-3 py-1.5 rounded-lg bg-[#FFF8EF] border border-[#D4A33B]/60 text-[#4A001D] text-xs font-medium inline-flex items-center gap-1 cursor-pointer hover:bg-[#4A001D] hover:text-[#E8C77B]"
              >
                <Eye className="w-3.5 h-3.5" /> Review
              </button>
            ),
          },
        ]}
      />

      <ConfirmModal isOpen={Boolean(selected)} onClose={() => setSelected(null)} title="Review Lehenga Submission" maxWidth="max-w-2xl">
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {selected.Images?.map((img, i) => (
                <img key={i} src={img} alt="" className="w-full aspect-[3/4] object-cover rounded-xl border border-[#E9D8C0]" />
              ))}
            </div>
            <div className="p-4 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0] text-xs space-y-1">
              <p className="font-display text-base font-semibold text-[#4A001D]">{selected.Name}</p>
              <p className="text-[#5C444A]">{selected.Description}</p>
              <p className="pt-2"><strong>Fabric:</strong> {selected.FabricName} • <strong>Work:</strong> {selected.WorkType} • <strong>Rent:</strong> {formatCurrency(selected.RentalPrice)}</p>
            </div>
            <FormField label="Admin Remarks" as="textarea" value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Optional approval or revision notes..." />
            <div className="flex justify-end gap-3">
              <button onClick={() => updateStatus(selected.LehengaId, 'Rejected')} className="px-4 py-2 rounded-full bg-rose-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
                <XCircle className="w-3.5 h-3.5" /> Reject
              </button>
              <button onClick={() => updateStatus(selected.LehengaId, 'Approved')} className="btn-royal px-5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
                <CheckCircle2 className="w-3.5 h-3.5" /> Approve
              </button>
            </div>
          </div>
        )}
      </ConfirmModal>
    </div>
  );
};

export default AdminLehengaManagementPage;
