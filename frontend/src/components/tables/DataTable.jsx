import React, { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

const DataTable = ({
  columns,
  data = [],
  searchPlaceholder = 'Search records...',
  filterKey,
  filterOptions,
  pageSize = 6,
  emptyMessage = 'No matching records found.',
  actions,
}) => {
  const [search, setSearch] = useState('');
  const [filterValue, setFilterValue] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [page, setPage] = useState(1);

  const filteredData = useMemo(() => {
    let result = [...data];
    if (filterKey && filterValue !== 'All') {
      result = result.filter(
        (row) => String(row[filterKey] || '').toLowerCase() === filterValue.toLowerCase()
      );
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((row) =>
        columns.some((col) => {
          const val = col.accessor ? row[col.accessor] : '';
          return String(val ?? '').toLowerCase().includes(q);
        })
      );
    }
    if (sortConfig.key) {
      result.sort((a, b) => {
        const av = a[sortConfig.key] ?? '';
        const bv = b[sortConfig.key] ?? '';
        if (typeof av === 'number' && typeof bv === 'number') {
          return sortConfig.direction === 'asc' ? av - bv : bv - av;
        }
        return sortConfig.direction === 'asc'
          ? String(av).localeCompare(String(bv))
          : String(bv).localeCompare(String(av));
      });
    }
    return result;
  }, [data, search, filterKey, filterValue, sortConfig, columns]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (key) => {
    if (!key) return;
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  return (
    <div className="luxury-card rounded-2xl overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 border-b border-[#E9D8C0]/70 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-[#FFF8EF]/50">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#5C444A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder={searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white border border-[#E9D8C0] focus:outline-none focus:border-[#D4A33B] text-[#24151A]"
          />
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {filterKey && filterOptions && (
            <select
              value={filterValue}
              onChange={(e) => {
                setFilterValue(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 text-sm rounded-xl bg-white border border-[#E9D8C0] focus:outline-none focus:border-[#D4A33B] text-[#24151A]"
            >
              <option value="All">All Status</option>
              {filterOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          )}
          {actions}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#4A001D] text-[#FFF8EF] text-xs uppercase tracking-wider">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.header}
                  onClick={() => col.sortable !== false && col.accessor && handleSort(col.accessor)}
                  className={`px-4 py-3.5 font-medium whitespace-nowrap ${
                    col.sortable !== false && col.accessor ? 'cursor-pointer select-none hover:text-[#E8C77B]' : ''
                  }`}
                >
                  <div className="inline-flex items-center gap-1">
                    {col.header}
                    {sortConfig.key === col.accessor &&
                      (sortConfig.direction === 'asc' ? (
                        <ChevronUp className="w-3.5 h-3.5 text-[#E8C77B]" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-[#E8C77B]" />
                      ))}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9D8C0]/60 bg-white">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center text-[#5C444A]">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rIdx) => (
                <tr key={row.id || row.BookingId || row.VendorId || row.UserId || row.LehengaId || rIdx} className="hover:bg-[#FFF8EF]/70 transition-colors">
                  {columns.map((col) => (
                    <td key={col.header} className="px-4 py-3.5 whitespace-nowrap text-[#24151A]">
                      {col.render ? col.render(row) : row[col.accessor] ?? '—'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-4 py-3 border-t border-[#E9D8C0]/70 flex items-center justify-between text-xs text-[#5C444A] bg-[#FFF8EF]/40">
        <span>
          Showing <strong className="text-[#4A001D]">{filteredData.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}</strong>–
          <strong className="text-[#4A001D]">{Math.min(currentPage * pageSize, filteredData.length)}</strong> of{' '}
          <strong className="text-[#4A001D]">{filteredData.length}</strong>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            disabled={currentPage === 1}
            onClick={() => setPage((p) => p - 1)}
            className="p-1.5 rounded-lg border border-[#E9D8C0] bg-white disabled:opacity-40 hover:border-[#D4A33B] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-2 font-medium text-[#4A001D]">
            {currentPage} / {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="p-1.5 rounded-lg border border-[#E9D8C0] bg-white disabled:opacity-40 hover:border-[#D4A33B] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
