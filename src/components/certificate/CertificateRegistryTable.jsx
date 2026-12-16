import React, { useMemo, useState } from 'react';
import {
  ArrowDownUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Pencil,
  Search,
  Trash2,
  X
} from 'lucide-react';
import {
  exportRegistryToCsv,
  exportRegistryToExcelXml,
  formatReadableDate
} from '../../utils/certificateRenderer';

function formatDlTimestamp(iso) {
  if (!iso) return { date: '—', time: '' };
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { date: iso, time: '' };
  return {
    date: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    time: d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  };
}

export default function CertificateRegistryTable({
  records,
  onEditRecord,
  onRedownloadPdf,
  onDeleteRecord,
  onClearAll
}) {
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('downloadedDesc');
  const [copiedId, setCopiedId] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const uniqueGrades = useMemo(() => {
    const set = new Set();
    records.forEach((r) => {
      if (r.grade?.trim()) set.add(r.grade.trim());
    });
    return Array.from(set).sort();
  }, [records]);

  const stats = useMemo(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayCount = records.filter((r) => (r.downloadedAt || r.createdAt || '').startsWith(todayStr)).length;
    const uniqueSchools = new Set(
      records.map((r) => (r.school || '').trim().toLowerCase()).filter(Boolean)
    ).size;
    return {
      total: records.length,
      today: todayCount,
      schools: uniqueSchools
    };
  }, [records]);

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = records.filter((row) => {
      if (gradeFilter !== 'ALL' && (row.grade || '').trim() !== gradeFilter) return false;
      if (!q) return true;
      return [
        row.studentName,
        row.refNo,
        row.grade,
        row.board,
        row.school,
        row.programTitle,
        row.honor,
        row.issueDate
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'nameAsc') return (a.studentName || '').localeCompare(b.studentName || '');
      if (sortBy === 'issueDesc') return (b.issueDate || '').localeCompare(a.issueDate || '');
      if (sortBy === 'schoolAsc') return (a.school || '').localeCompare(b.school || '');
      if (sortBy === 'gradeAsc') return (a.grade || '').localeCompare(b.grade || '');
      return (b.downloadedAt || b.createdAt || '').localeCompare(a.downloadedAt || a.createdAt || '');
    });
  }, [records, search, gradeFilter, sortBy]);

  const copyRef = async (refNo) => {
    try {
      await navigator.clipboard.writeText(refNo);
      setCopiedId(refNo);
      setTimeout(() => setCopiedId(''), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="certificate-registry-table"
      className="mt-6 sm:mt-8 bg-white rounded-[24px] sm:rounded-[28px] border border-slate-200/90 shadow-sm overflow-hidden min-w-0 scroll-mt-32"
    >
      {/* Top Registry Header + KPI Bar */}
      <div className="px-4 sm:px-7 py-4 sm:py-5 border-b border-slate-200/80 bg-gradient-to-r from-[#F3FBF7] via-white to-[#F8FAFC] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 sm:gap-4">
        <div className="min-w-0">
          <div className="flex items-start sm:items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#0F5132] text-white flex items-center justify-center shadow-sm shrink-0 mt-0.5 sm:mt-0">
              <FileSpreadsheet className="w-4 h-4 text-[#4ADE80]" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[15.5px] sm:text-lg font-extrabold text-slate-900 tracking-tight">
                Issued Certificates Excel Ledger
              </h2>
              <p className="text-xs text-slate-500 leading-snug">
                Searchable audit ledger with Name, Class, School, Dates &amp; 1-click PDF re-download.
              </p>
            </div>
          </div>
        </div>

        {/* Mini KPI Pills */}
        <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2">
          <div className="px-2.5 sm:px-3.5 py-2 rounded-xl sm:rounded-2xl bg-white border border-slate-200 text-[11px] sm:text-xs text-center sm:text-left">
            <span className="text-slate-500 font-medium block sm:inline">Total: </span>
            <strong className="text-slate-900 font-extrabold">{stats.total}</strong>
          </div>
          <div className="px-2.5 sm:px-3.5 py-2 rounded-xl sm:rounded-2xl bg-emerald-50 border border-emerald-200 text-[11px] sm:text-xs text-center sm:text-left">
            <span className="text-emerald-800 font-medium block sm:inline">Today: </span>
            <strong className="text-emerald-950 font-extrabold">{stats.today}</strong>
          </div>
          <div className="px-2.5 sm:px-3.5 py-2 rounded-xl sm:rounded-2xl bg-white border border-slate-200 text-[11px] sm:text-xs text-center sm:text-left">
            <span className="text-slate-500 font-medium block sm:inline">Schools: </span>
            <strong className="text-slate-900 font-extrabold">{stats.schools}</strong>
          </div>
        </div>
      </div>

      {/* Excel Filter & Export Toolbar */}
      <div className="px-4 sm:px-7 py-3.5 sm:py-4 border-b border-slate-200/80 bg-slate-50/70 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 flex-1 min-w-0">
          <div className="relative w-full sm:flex-1 sm:max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student, Ref ID, school, class..."
              className="w-full pl-9 pr-8 py-2.5 sm:py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-900 focus:border-[#1CC84C] outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2">
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="w-full sm:w-auto px-3 py-2.5 sm:py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 outline-none focus:border-[#1CC84C]"
            >
              <option value="ALL">All Classes ({records.length})</option>
              {uniqueGrades.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-2 sm:py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 min-w-0">
              <ArrowDownUp className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent outline-none text-xs font-bold text-slate-700 w-full min-w-0"
              >
                <option value="downloadedDesc">Newest Downloaded</option>
                <option value="issueDesc">Newest Issue Date</option>
                <option value="nameAsc">Name (A–Z)</option>
                <option value="gradeAsc">Class / Grade</option>
                <option value="schoolAsc">School (A–Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Excel & CSV Export Buttons */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={filteredRecords.length === 0}
            onClick={() => exportRegistryToExcelXml(filteredRecords)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl bg-[#0F5132] hover:bg-[#0B3D26] text-white text-xs font-extrabold shadow-sm transition-colors disabled:opacity-40"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
            Export Excel (.xls)
          </button>

          <button
            type="button"
            disabled={filteredRecords.length === 0}
            onClick={() => exportRegistryToCsv(filteredRecords)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors disabled:opacity-40"
          >
            <FileText className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            Download CSV
          </button>

          {records.length > 0 && (
            !confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Table
              </button>
            ) : (
              <div className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 bg-rose-50 border border-rose-200 px-2.5 py-1.5 rounded-xl">
                <span className="text-[11px] font-bold text-rose-800">Confirm?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="px-2 py-0.5 rounded-md bg-rose-600 text-white text-[11px] font-bold"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-[11px] font-bold"
                >
                  Cancel
                </button>
              </div>
            )
          )}
        </div>
      </div>

      {/* Records Output: Empty | Mobile Stacked Cards | Tablet/Desktop Excel Table */}
      {filteredRecords.length === 0 ? (
        <div className="py-12 sm:py-14 px-5 sm:px-6 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <FileSpreadsheet className="w-6 h-6" />
          </div>
          <p className="text-sm font-bold text-slate-700">
            {records.length === 0
              ? 'No certificates generated yet'
              : 'No matching rows for your current search or filter'}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {records.length === 0
              ? 'Every time you download a PDF or PNG certificate above, a full row is logged here automatically.'
              : 'Try clearing the search query or class filter.'}
          </p>
        </div>
      ) : (
        <>
          {/* Mobile Friendly Stacked Cards (< 768px) — Zero Horizontal Scrolling Needed */}
          <div className="md:hidden divide-y divide-slate-200/80">
            {filteredRecords.map((row, idx) => {
              const dl = formatDlTimestamp(row.downloadedAt || row.createdAt);
              return (
                <div key={row.id || row.refNo} className="p-4 space-y-3 bg-white">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[11px] font-extrabold text-slate-400">#{idx + 1}</span>
                        <h3 className="text-[14.5px] font-extrabold text-slate-900 truncate">
                          {row.studentName}
                        </h3>
                      </div>
                      <div className="text-xs font-semibold text-slate-600">
                        {row.grade || '—'}
                        {row.board ? ` • ${row.board}` : ''}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyRef(row.refNo)}
                      className="inline-flex items-center gap-1 font-mono font-extrabold text-[10.5px] px-2 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 shrink-0"
                    >
                      <span>{row.refNo}</span>
                      {copiedId === row.refNo ? (
                        <Check className="w-3 h-3 text-[#1CC84C]" />
                      ) : (
                        <Copy className="w-3 h-3 text-slate-400" />
                      )}
                    </button>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 text-xs space-y-1.5">
                    <div className="font-bold text-slate-800">{row.programTitle}</div>
                    {row.honor && (
                      <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800">
                        {row.honor}
                      </span>
                    )}
                    {row.school && (
                      <div className="text-slate-600 font-medium">{row.school}</div>
                    )}
                    <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-slate-200/70 text-[11px]">
                      <div>
                        <span className="text-slate-400 block uppercase font-bold">Issued</span>
                        <span className="font-bold text-slate-800">
                          {formatReadableDate(row.issueDate) || row.issueDate || '—'}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block uppercase font-bold">Downloaded ({row.format === 'PNG' ? 'PNG' : 'PDF'})</span>
                        <span className="font-bold text-slate-800">
                          {dl.date}{dl.time ? `, ${dl.time}` : ''}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onRedownloadPdf(row)}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#111827] hover:bg-black text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-[#1CC84C]" /> PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => onEditRecord(row)}
                      className="py-2 px-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit
                    </button>
                    {row.verifyUrl && (
                      <a
                        href={row.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-bold inline-flex items-center gap-1"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Verify
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeleteRecord(row.refNo)}
                      aria-label="Delete Entry"
                      className="p-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Excel-Style Spreadsheet Table (Tablet & Desktop md+) */}
          <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#111827] text-white uppercase tracking-wider text-[10.5px] font-extrabold">
                <th className="py-3 px-3.5 border-r border-white/10 w-10 text-center">#</th>
                <th className="py-3 px-3.5 border-r border-white/10 whitespace-nowrap">Reference ID</th>
                <th className="py-3 px-3.5 border-r border-white/10 whitespace-nowrap">Student Name</th>
                <th className="py-3 px-3.5 border-r border-white/10 whitespace-nowrap">Class &amp; Board</th>
                <th className="py-3 px-3.5 border-r border-white/10 whitespace-nowrap">School &amp; City</th>
                <th className="py-3 px-3.5 border-r border-white/10 whitespace-nowrap">Program &amp; Award</th>
                <th className="py-3 px-3.5 border-r border-white/10 whitespace-nowrap">Issued Date</th>
                <th className="py-3 px-3.5 border-r border-white/10 whitespace-nowrap">Downloaded Date &amp; Time</th>
                <th className="py-3 px-3.5 text-center whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80">
              {filteredRecords.map((row, idx) => {
                const dl = formatDlTimestamp(row.downloadedAt || row.createdAt);
                return (
                  <tr
                    key={row.id || row.refNo}
                    className={`${
                      idx % 2 === 1 ? 'bg-[#F8FCFA]' : 'bg-white'
                    } hover:bg-emerald-50/60 transition-colors`}
                  >
                    <td className="py-3 px-3.5 border-r border-slate-200/70 text-center font-bold text-slate-400">
                      {idx + 1}
                    </td>

                    <td className="py-3 px-3.5 border-r border-slate-200/70 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5 font-mono font-extrabold text-[11px] px-2 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                        <span>{row.refNo}</span>
                        <button
                          type="button"
                          onClick={() => copyRef(row.refNo)}
                          title="Copy Reference ID"
                          className="text-slate-400 hover:text-emerald-700"
                        >
                          {copiedId === row.refNo ? (
                            <Check className="w-3 h-3 text-[#1CC84C]" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </td>

                    <td className="py-3 px-3.5 border-r border-slate-200/70 font-extrabold text-slate-900 whitespace-nowrap">
                      {row.studentName}
                    </td>

                    <td className="py-3 px-3.5 border-r border-slate-200/70 whitespace-nowrap">
                      <span className="font-bold text-slate-800">{row.grade || '—'}</span>
                      {row.board && (
                        <span className="ml-1.5 text-[10.5px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                          {row.board}
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-3.5 border-r border-slate-200/70 max-w-[220px] truncate text-slate-700 font-medium">
                      {row.school || <span className="text-slate-400">—</span>}
                    </td>

                    <td className="py-3 px-3.5 border-r border-slate-200/70 min-w-[200px] max-w-[260px]">
                      <div className="font-bold text-slate-800 truncate">{row.programTitle}</div>
                      {row.honor && (
                        <span className="inline-block mt-0.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800">
                          {row.honor}
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-3.5 border-r border-slate-200/70 whitespace-nowrap font-semibold text-slate-700">
                      {formatReadableDate(row.issueDate) || row.issueDate || '—'}
                    </td>

                    <td className="py-3 px-3.5 border-r border-slate-200/70 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900">{dl.date}</span>
                        <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {row.format === 'PNG' ? 'PNG' : 'PDF'}
                        </span>
                      </div>
                      {dl.time && <div className="text-[11px] text-slate-500">{dl.time}</div>}
                    </td>

                    <td className="py-3 px-3.5 whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onRedownloadPdf(row)}
                          title="Re-download HD PDF"
                          className="p-1.5 rounded-lg bg-[#111827] hover:bg-black text-white transition-colors"
                        >
                          <Download className="w-3.5 h-3.5 text-[#1CC84C]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditRecord(row)}
                          title="Load into Editor"
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        {row.verifyUrl && (
                          <a
                            href={row.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Open Verification Record"
                            className="p-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => onDeleteRecord(row.refNo)}
                          title="Delete Entry"
                          className="p-1.5 rounded-lg border border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          </div>
        </>
      )}
    </section>
  );
}
