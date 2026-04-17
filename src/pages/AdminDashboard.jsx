import { useState, useEffect } from 'react';
import { MessageSquare, Users, Mail, CheckCircle, Clock, RefreshCw, CalendarDays } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const TAB_STYLES = (active) => `px-4 py-2 text-sm font-bold rounded-lg transition-colors focus-orange ${active ? 'bg-safety-orange text-white' : 'text-ink-navy hover:bg-gray-100'}`;

const STATUS_COLORS = {
  new: 'bg-blue-100 text-blue-800',
  contacted: 'bg-yellow-100 text-yellow-800',
  scheduled: 'bg-purple-100 text-purple-800',
  completed: 'bg-green-100 text-green-800',
  closed: 'bg-gray-100 text-gray-600',
  pending: 'bg-yellow-100 text-yellow-800',
  reviewed: 'bg-blue-100 text-blue-800',
  accepted: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  open: 'bg-blue-100 text-blue-800',
  replied: 'bg-purple-100 text-purple-800',
};

export default function AdminDashboard() {
  const [tab, setTab] = useState('bookings');
  const [contacts, setContacts] = useState([]);
  const [affiliates, setAffiliates] = useState([]);
  const [chats, setChats] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const [c, a, ch, r, b] = await Promise.all([
      base44.entities.ContactSubmission.list('-created_date'),
      base44.entities.AffiliateApplication.list('-created_date'),
      base44.entities.ChatMessage.list('-created_date'),
      base44.entities.Review.list('-created_date'),
      base44.entities.Booking.list('-created_date'),
    ]);
    setContacts(c);
    setAffiliates(a);
    setChats(ch);
    setReviews(r);
    setBookings(b);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (entity, id, status) => {
    await base44.entities[entity].update(id, { status });
    load();
  };

  const approveReview = async (id) => {
    await base44.entities.Review.update(id, { approved: true });
    load();
  };

  const tabs = [
    { id: 'bookings', label: 'Bookings', count: bookings.filter(b => b.status === 'pending').length, icon: CalendarDays },
    { id: 'contacts', label: 'Contacts', count: contacts.filter(c => c.status === 'new').length, icon: Mail },
    { id: 'affiliates', label: 'Affiliates', count: affiliates.filter(a => a.status === 'pending').length, icon: Users },
    { id: 'chats', label: 'Chat Inbox', count: chats.filter(c => c.status === 'open').length, icon: MessageSquare },
    { id: 'reviews', label: 'Reviews', count: reviews.filter(r => !r.approved).length, icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen bg-arch-white">
      {/* Header */}
      <div className="bg-ink-navy py-10 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <div className="tech-label text-safety-orange mb-1">ADMIN ACCESS LEVEL</div>
            <h1 className="font-heading font-black text-white text-3xl">RPC Admin Dashboard</h1>
          </div>
          <button onClick={load} className="flex items-center gap-2 text-white/70 hover:text-white border border-white/20 px-4 py-2 rounded-lg transition-colors focus-orange text-sm font-mono">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} className={`bg-white rounded-xl p-5 border-2 text-left transition-all hover:shadow-md focus-orange ${tab === t.id ? 'border-safety-orange' : 'border-gray-200'}`}>
                <div className="flex items-center justify-between mb-3">
                  <Icon size={20} className="text-safety-orange" />
                  {t.count > 0 && <span className="bg-safety-orange text-white text-xs font-bold px-2 py-0.5 rounded-full">{t.count}</span>}
                </div>
                <div className="font-heading font-black text-ink-navy text-2xl">{loading ? '–' : t.count}</div>
                <div className="tech-label text-steel-grey">Pending {t.label}</div>
              </button>
            );
          })}
        </div>

        {/* Tab nav */}
        <div className="flex gap-2 mb-6">
          {tabs.map((t) => <button key={t.id} onClick={() => setTab(t.id)} className={TAB_STYLES(tab === t.id)}>{t.label}</button>)}
        </div>

        {/* Bookings tab */}
        {tab === 'bookings' && (
          <div className="space-y-3">
            {bookings.length === 0 && !loading && <div className="text-center py-12 text-steel-grey font-mono">No bookings yet.</div>}
            {bookings.map((b) => (
              <div key={b.id} className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="font-heading font-bold text-ink-navy text-lg">{b.name}</div>
                    <div className="font-mono text-sm text-steel-grey">{b.email} · {b.phone}</div>
                    <div className="tech-label text-safety-orange mt-1">SERVICE: {b.service_type}</div>
                    <div className="flex gap-4 mt-2">
                      <div className="tech-label text-ink-navy">📅 {b.date}</div>
                      <div className="tech-label text-ink-navy">🕐 {b.time_slot}</div>
                    </div>
                    {b.notes && <p className="text-steel-grey text-sm mt-2">{b.notes}</p>}
                    <div className="tech-label text-steel-grey mt-1">{new Date(b.created_date).toLocaleString()}</div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`tech-label px-2 py-1 rounded ${STATUS_COLORS[b.status] || 'bg-gray-100'}`}>{b.status}</span>
                    {['pending','confirmed','cancelled','completed'].filter(s => s !== b.status).map(s => (
                      <button key={s} onClick={() => updateStatus('Booking', b.id, s)} className="text-xs border border-gray-200 px-2 py-1 rounded hover:bg-gray-50 font-mono transition-colors">
                        → {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contacts tab */}
        {tab === 'contacts' && (
          <div className="space-y-3">
            {contacts.length === 0 && !loading && <div className="text-center py-12 text-steel-grey font-mono">No contact submissions yet.</div>}
            {contacts.map((c) => (
              <div key={c.id} className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="font-heading font-bold text-ink-navy text-lg">{c.name}</div>
                    <div className="font-mono text-sm text-steel-grey">{c.email} · {c.phone}</div>
                    {c.service_needed && <div className="tech-label text-safety-orange mt-1">SERVICE: {c.service_needed}</div>}
                    <p className="text-ink-navy text-sm mt-2 max-w-xl">{c.message}</p>
                    <div className="tech-label text-steel-grey mt-1">{new Date(c.created_date).toLocaleString()}</div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`tech-label px-2 py-1 rounded ${STATUS_COLORS[c.status] || 'bg-gray-100'}`}>{c.status}</span>
                    {['new','contacted','scheduled','completed','closed'].filter(s => s !== c.status).map(s => (
                      <button key={s} onClick={() => updateStatus('ContactSubmission', c.id, s)} className="text-xs border border-gray-200 px-2 py-1 rounded hover:bg-gray-50 font-mono transition-colors">
                        → {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Affiliates tab */}
        {tab === 'affiliates' && (
          <div className="space-y-3">
            {affiliates.length === 0 && !loading && <div className="text-center py-12 text-steel-grey font-mono">No affiliate applications yet.</div>}
            {affiliates.map((a) => (
              <div key={a.id} className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="font-heading font-bold text-ink-navy text-lg">{a.full_name}</div>
                    <div className="font-mono text-sm text-steel-grey">{a.email} · {a.phone}</div>
                    <div className="tech-label text-safety-orange mt-1">LOCATION: {a.city_location}</div>
                    <div className="text-sm text-ink-navy mt-1"><span className="font-semibold">Skills:</span> {a.skills}</div>
                    {a.experience && <div className="text-sm text-steel-grey mt-1">{a.experience}</div>}
                    <div className="tech-label text-steel-grey mt-1">{new Date(a.created_date).toLocaleString()}</div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`tech-label px-2 py-1 rounded ${STATUS_COLORS[a.status] || 'bg-gray-100'}`}>{a.status}</span>
                    {['pending','reviewed','accepted','rejected'].filter(s => s !== a.status).map(s => (
                      <button key={s} onClick={() => updateStatus('AffiliateApplication', a.id, s)} className="text-xs border border-gray-200 px-2 py-1 rounded hover:bg-gray-50 font-mono transition-colors">
                        → {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Chats tab */}
        {tab === 'chats' && (
          <div className="space-y-3">
            {chats.length === 0 && !loading && <div className="text-center py-12 text-steel-grey font-mono">No chat messages yet.</div>}
            {chats.map((c) => (
              <div key={c.id} className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`tech-label px-2 py-0.5 rounded ${c.sender === 'visitor' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'}`}>{c.sender}</span>
                      <span className="tech-label text-steel-grey">SESSION: {c.session_id?.slice(-8)}</span>
                    </div>
                    <p className="text-ink-navy text-sm mt-2 font-medium">{c.content}</p>
                    <div className="tech-label text-steel-grey mt-1">{new Date(c.created_date).toLocaleString()}</div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`tech-label px-2 py-1 rounded ${STATUS_COLORS[c.status] || 'bg-gray-100'}`}>{c.status}</span>
                    {['open','replied','closed'].filter(s => s !== c.status).map(s => (
                      <button key={s} onClick={() => updateStatus('ChatMessage', c.id, s)} className="text-xs border border-gray-200 px-2 py-1 rounded hover:bg-gray-50 font-mono transition-colors">
                        → {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reviews tab */}
        {tab === 'reviews' && (
          <div className="space-y-3">
            {reviews.length === 0 && !loading && <div className="text-center py-12 text-steel-grey font-mono">No reviews yet.</div>}
            {reviews.map((r) => (
              <div key={r.id} className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="font-heading font-bold text-ink-navy">{r.name}</div>
                    <div className="flex gap-0.5 my-1">{[...Array(r.rating || 0)].map((_, i) => <span key={i} className="text-safety-orange text-sm">★</span>)}</div>
                    <p className="text-sm text-ink-navy">{r.text}</p>
                    {r.service_type && <div className="tech-label text-steel-grey mt-1">SERVICE: {r.service_type}</div>}
                  </div>
                  <div>
                    {r.approved ? (
                      <span className="tech-label text-green-600 bg-green-50 px-3 py-1 rounded">APPROVED</span>
                    ) : (
                      <button onClick={() => approveReview(r.id)} className="bg-safety-orange text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors focus-orange">
                        Approve
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}