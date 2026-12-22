import React, { useState } from 'react';
import { Eye, CheckCircle2, XCircle, FileText, Ban } from 'lucide-react';
import DataTable from '../../../components/tables/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import ConfirmModal from '../../../components/modals/ConfirmModal';
import FormField from '../../../components/forms/FormField';
import { VENDORS_DATA } from '../../../data/mockData';
import { useToast } from '../../../context/ToastContext';

const AdminVendorApprovalsPage = () => {
  const { showToast } = useToast();
  const [vendors, setVendors] = useState(VENDORS_DATA);
  const [selected, setSelected] = useState(null);
  const [remarks, setRemarks] = useState('');

  const handleDecision = (vendorId, decision) => {
    setVendors((prev) =>
      prev.map((v) => (v.VendorId === vendorId ? { ...v, ApprovalStatus: decision } : v))
    );
    showToast(`Vendor status updated to ${decision}.`, decision === 'Approved' ? 'success' : 'info');
    setSelected(null);
    setRemarks('');
  };

  const columns = [
    { header: 'Boutique', accessor: 'BusinessName', render: (r) => <strong className="text-[#4A001D]">{r.BusinessName}</strong> },
    { header: 'Owner', accessor: 'OwnerName' },
    { header: 'City', accessor: 'City' },
    { header: 'GST #', accessor: 'GSTNumber' },
    { header: 'Docs', accessor: 'Documents', sortable: false, render: (r) => `${r.Documents?.length || 0} files` },
    { header: 'Status', accessor: 'ApprovalStatus', render: (r) => <StatusBadge status={r.ApprovalStatus} /> },
    {
      header: 'Action',
      sortable: false,
      render: (r) => (
        <button
          onClick={() => setSelected(r)}
          className="px-3 py-1.5 rounded-lg bg-[#FFF8EF] border border-[#D4A33B]/60 text-[#4A001D] text-xs font-medium inline-flex items-center gap-1 hover:bg-[#4A001D] hover:text-[#E8C77B] cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" /> Inspect
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#4A001D]">Vendor Approval &amp; Document Verification</h2>
        <p className="text-xs text-[#5C444A] mt-1">Verify GST, PAN, and boutique licenses before activating vendor storefronts.</p>
      </div>

      <DataTable
        columns={columns}
        data={vendors}
        searchPlaceholder="Search boutique, owner, GST..."
        filterKey="ApprovalStatus"
        filterOptions={['Pending', 'Approved', 'Rejected', 'Suspended']}
      />

      <ConfirmModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Verify ${selected.BusinessName}` : ''}
        maxWidth="max-w-2xl"
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-3 p-4 rounded-xl bg-[#FFF8EF] border border-[#E9D8C0] text-xs">
              <div><span className="text-[#5C444A] block">Owner</span><strong>{selected.OwnerName}</strong></div>
              <div><span className="text-[#5C444A] block">Status</span><StatusBadge status={selected.ApprovalStatus} /></div>
              <div><span className="text-[#5C444A] block">Email</span><strong>{selected.BusinessEmail}</strong></div>
              <div><span className="text-[#5C444A] block">Mobile</span><strong>{selected.BusinessMobile}</strong></div>
              <div><span className="text-[#5C444A] block">GST Number</span><strong>{selected.GSTNumber}</strong></div>
              <div><span className="text-[#5C444A] block">PAN Number</span><strong>{selected.PANNumber}</strong></div>
              <div className="sm:col-span-2"><span className="text-[#5C444A] block">Address</span><strong>{selected.BusinessAddress}, {selected.City}, {selected.State} - {selected.Pincode}</strong></div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4A001D] mb-2">Uploaded Documents</h4>
              <div className="space-y-2">
                {selected.Documents?.map((doc) => (
                  <div key={doc.DocumentId} className="p-3 rounded-xl border border-[#E9D8C0] flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-medium text-[#24151A]">
                      <FileText className="w-4 h-4 text-[#D4A33B]" /> {doc.DocumentType} — {doc.FileName}
                    </span>
                    <StatusBadge status={doc.Status} />
                  </div>
                ))}
              </div>
            </div>

            <FormField
              label="Admin Remarks"
              as="textarea"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Optional verification notes or rejection reason..."
            />

            <div className="flex flex-wrap gap-2.5 justify-end">
              <button
                onClick={() => handleDecision(selected.VendorId, 'Suspended')}
                className="px-4 py-2 rounded-full text-xs font-semibold border border-stone-300 text-stone-700 inline-flex items-center gap-1.5 cursor-pointer hover:bg-stone-100"
              >
                <Ban className="w-3.5 h-3.5" /> Suspend
              </button>
              <button
                onClick={() => handleDecision(selected.VendorId, 'Rejected')}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-rose-600 text-white inline-flex items-center gap-1.5 cursor-pointer hover:bg-rose-700"
              >
                <XCircle className="w-3.5 h-3.5" /> Reject
              </button>
              <button
                onClick={() => handleDecision(selected.VendorId, 'Approved')}
                className="btn-royal px-5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Approve Vendor
              </button>
            </div>
          </div>
        )}
      </ConfirmModal>
    </div>
  );
};

export default AdminVendorApprovalsPage;
