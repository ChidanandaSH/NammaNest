import { useEffect, useState } from 'react';
import { leadService } from '../../services/authService';
import { LEAD_STATUSES } from '../../utils/constants';
import { timeAgo } from '../../utils/formatters';
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';

export default function AgentLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchLeads(); }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const res = await leadService.list({ page_size: 100 });
      setLeads(res.data.results || []);
    } catch { setLeads([]); } finally { setLoading(false); }
  };

  const handleStatusChange = async (id, status) => {
    await leadService.update(id, { status });
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
    if (selectedLead?.id === id) setSelectedLead(prev => ({ ...prev, status }));
    toast.success('Status updated');
  };

  const handleSaveNote = async () => {
    if (!selectedLead || !note.trim()) return;
    try {
      setSaving(true);
      await leadService.update(selectedLead.id, { notes: note });
      setLeads(prev => prev.map(l => l.id === selectedLead.id ? { ...l, notes: note } : l));
      setSelectedLead(prev => ({ ...prev, notes: note }));
      toast.success('Note saved');
    } catch { toast.error('Failed to save note'); } finally { setSaving(false); }
  };

  const filtered = filterStatus ? leads.filter(l => l.status === filterStatus) : leads;
  if (loading) return <Spinner className="py-16" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Leads</h1>

      {/* Status filters */}
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setFilterStatus('')} className={`text-xs px-3 py-1.5 rounded-full font-medium ${!filterStatus ? 'bg-brand-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>All ({leads.length})</button>
        {LEAD_STATUSES.map(({ value, label }) => (
          <button key={value} onClick={() => setFilterStatus(value)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium ${filterStatus === value ? 'bg-brand-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {label} ({leads.filter(l => l.status === value).length})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lead list */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-gray-400">No leads found.</div>
          ) : filtered.map(lead => (
            <div key={lead.id}
              onClick={() => { setSelectedLead(lead); setNote(lead.notes || ''); }}
              className={`bg-white dark:bg-gray-800 rounded-xl border p-4 cursor-pointer transition-all ${selectedLead?.id === lead.id ? 'border-brand-500 shadow-md' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{lead.buyer_name || `Client #${lead.buyer}`}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{lead.property_title || `Property #${lead.property}`}</p>
                </div>
                <select value={lead.status} onChange={(e) => { e.stopPropagation(); handleStatusChange(lead.id, e.target.value); }}
                  className="text-xs bg-gray-100 dark:bg-gray-700 rounded-lg px-2 py-1 border-0 outline-none text-gray-800 dark:text-gray-200">
                  {LEAD_STATUSES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-500">{lead.source} · {timeAgo(lead.created_at)}</span>
                {lead.notes && <span className="text-xs text-brand-500">📝 Has note</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Lead detail panel */}
        {selectedLead ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 space-y-4 sticky top-4">
            <h3 className="font-bold text-gray-900 dark:text-white">Lead Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Client</span><span className="font-medium text-gray-900 dark:text-white">{selectedLead.buyer_name || `#${selectedLead.buyer}`}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Property</span><span className="font-medium text-gray-900 dark:text-white truncate max-w-[180px]">{selectedLead.property_title || `#${selectedLead.property}`}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Source</span><span className="capitalize">{selectedLead.source?.toLowerCase()}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Status</span>
                <select value={selectedLead.status} onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                  className="text-xs bg-gray-100 dark:bg-gray-700 rounded-lg px-2 py-1 border-0 outline-none">
                  {LEAD_STATUSES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
              </div>
              <div className="flex justify-between"><span className="text-gray-500">Added</span><span>{timeAgo(selectedLead.created_at)}</span></div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} placeholder="Add notes about this lead..."
                className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-gray-200 resize-none" />
              <button onClick={handleSaveNote} disabled={saving}
                className="mt-2 w-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold py-2 rounded-xl disabled:opacity-50">
                {saving ? 'Saving…' : 'Save Note'}
              </button>
            </div>
          </div>
        ) : (
          <div className="hidden lg:flex items-center justify-center bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 text-gray-400 text-sm">
            Select a lead to view details
          </div>
        )}
      </div>
    </div>
  );
}