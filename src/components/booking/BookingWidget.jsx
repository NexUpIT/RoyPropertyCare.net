import { useState } from 'react';
import { Calendar, Clock, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameDay, isBefore, startOfDay } from 'date-fns';

const SERVICES = ['Property Repair', 'General Maintenance', 'Landscaping', 'Other'];
const TIME_SLOTS = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

function MiniCalendar({ selected, onSelect }) {
  const [viewDate, setViewDate] = useState(new Date());
  const today = startOfDay(new Date());
  const monthStart = startOfMonth(viewDate);
  const monthEnd = endOfMonth(viewDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startPad = getDay(monthStart);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <button onClick={() => setViewDate(d => subMonths(d, 1))} className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white">
          <ChevronLeft size={14} />
        </button>
        <span className="font-heading font-bold text-white text-sm">{format(viewDate, 'MMMM yyyy')}</span>
        <button onClick={() => setViewDate(d => addMonths(d, 1))} className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white">
          <ChevronRight size={14} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
          <div key={d} className="tech-label text-white/40 text-center text-[10px] py-1">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: startPad }).map((_, i) => <div key={`pad-${i}`} />)}
        {days.map(day => {
          const isPast = isBefore(startOfDay(day), today);
          const isSelected = selected && isSameDay(day, selected);
          const isWeekend = getDay(day) === 0 || getDay(day) === 6;
          const disabled = isPast || isWeekend;
          return (
            <button key={day.toISOString()} disabled={disabled} onClick={() => onSelect(day)}
              className={`aspect-square rounded-lg text-xs font-mono transition-colors flex items-center justify-center
                ${isSelected ? 'bg-safety-orange text-white font-bold' : ''}
                ${!isSelected && !disabled ? 'text-white hover:bg-white/20' : ''}
                ${disabled ? 'text-white/20 cursor-not-allowed' : ''}
              `}>
              {format(day, 'd')}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function BookingWidget() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service_type: '', date: null, time_slot: '', name: '', email: '', phone: '', notes: '' });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.entities.Booking.create({
      ...form,
      date: format(form.date, 'yyyy-MM-dd'),
      status: 'pending'
    });
    setDone(true);
    setSubmitting(false);
  };

  const canProceed1 = form.service_type !== '';
  const canProceed2 = form.date && form.time_slot;

  return (
    <section className="py-20 bg-arch-white blueprint-grid">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="tech-label text-safety-orange mb-2">DISPATCH SCHEDULER</div>
          <h2 className="font-heading font-black text-ink-navy text-3xl sm:text-4xl tracking-tight">Book a Service Visit</h2>
          <p className="text-steel-grey mt-2">Select a service, pick a date and time — we'll confirm within 1 hour.</p>
        </div>

        <div className="bg-ink-navy rounded-2xl overflow-hidden shadow-2xl">
          {done ? (
            <div className="p-12 text-center">
              <div className="w-20 h-20 bg-green-500/20 border-2 border-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-400" />
              </div>
              <div className="tech-label text-safety-orange mb-3">BOOKING CONFIRMED</div>
              <h3 className="font-heading font-black text-white text-2xl mb-2">Request Received!</h3>
              <p className="text-white/60 mb-1">Service: <span className="text-white font-semibold">{form.service_type}</span></p>
              <p className="text-white/60 mb-1">Date: <span className="text-white font-semibold">{form.date && format(form.date, 'EEEE, MMMM d, yyyy')}</span></p>
              <p className="text-white/60 mb-6">Time: <span className="text-white font-semibold">{form.time_slot}</span></p>
              <p className="text-white/50 text-sm">We'll contact you at <span className="text-safety-orange">{form.email}</span> to confirm your booking.</p>
              <button onClick={() => { setDone(false); setStep(1); setForm({ service_type: '', date: null, time_slot: '', name: '', email: '', phone: '', notes: '' }); }}
                className="mt-8 border border-white/20 text-white px-6 py-2.5 rounded-lg hover:bg-white/10 transition-colors text-sm font-bold">
                Book Another
              </button>
            </div>
          ) : (
            <>
              {/* Step indicator */}
              <div className="flex border-b border-white/10">
                {[{ n: 1, label: 'Service' }, { n: 2, label: 'Date & Time' }, { n: 3, label: 'Your Info' }].map(s => (
                  <div key={s.n} className={`flex-1 px-4 py-4 text-center transition-colors ${step === s.n ? 'bg-safety-orange/20 border-b-2 border-safety-orange' : 'opacity-40'}`}>
                    <div className={`tech-label ${step === s.n ? 'text-safety-orange' : 'text-white/50'}`}>STEP {s.n}</div>
                    <div className={`font-heading font-bold text-sm ${step === s.n ? 'text-white' : 'text-white/50'}`}>{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="p-8">
                {/* Step 1: Service */}
                {step === 1 && (
                  <div>
                    <h3 className="font-heading font-bold text-white text-xl mb-6">What service do you need?</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                      {SERVICES.map(s => (
                        <button key={s} onClick={() => setForm({ ...form, service_type: s })}
                          className={`p-4 rounded-xl border-2 text-left transition-all ${form.service_type === s ? 'border-safety-orange bg-safety-orange/10' : 'border-white/10 bg-white/5 hover:border-white/30'}`}>
                          <div className={`font-heading font-bold text-sm ${form.service_type === s ? 'text-safety-orange' : 'text-white'}`}>{s}</div>
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep(2)} disabled={!canProceed1}
                      className="w-full bg-safety-orange text-white font-black py-3.5 rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-40 text-sm">
                      Continue to Date &amp; Time →
                    </button>
                  </div>
                )}

                {/* Step 2: Date & Time */}
                {step === 2 && (
                  <div>
                    <h3 className="font-heading font-bold text-white text-xl mb-6">Pick a date and time</h3>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <div className="tech-label text-white/50 mb-3 flex items-center gap-1.5"><Calendar size={12} /> SELECT DATE (Mon–Fri)</div>
                        <MiniCalendar selected={form.date} onSelect={d => setForm({ ...form, date: d })} />
                      </div>
                      <div>
                        <div className="tech-label text-white/50 mb-3 flex items-center gap-1.5"><Clock size={12} /> SELECT TIME SLOT</div>
                        <div className="grid grid-cols-2 gap-2">
                          {TIME_SLOTS.map(t => (
                            <button key={t} onClick={() => setForm({ ...form, time_slot: t })}
                              className={`py-2.5 rounded-lg border text-sm font-mono transition-all ${form.time_slot === t ? 'border-safety-orange bg-safety-orange text-white font-bold' : 'border-white/10 text-white/70 hover:border-white/30 hover:bg-white/5'}`}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-8">
                      <button onClick={() => setStep(1)} className="border border-white/20 text-white px-6 py-3 rounded-xl hover:bg-white/5 transition-colors text-sm font-bold">← Back</button>
                      <button onClick={() => setStep(3)} disabled={!canProceed2}
                        className="flex-1 bg-safety-orange text-white font-black py-3 rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-40 text-sm">
                        Continue to Your Info →
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Contact info */}
                {step === 3 && (
                  <form onSubmit={handleSubmit}>
                    <h3 className="font-heading font-bold text-white text-xl mb-6">Your contact details</h3>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6 text-sm">
                      <div className="flex flex-wrap gap-4">
                        <div><span className="tech-label text-white/40">SERVICE</span><div className="text-white font-bold mt-0.5">{form.service_type}</div></div>
                        <div><span className="tech-label text-white/40">DATE</span><div className="text-white font-bold mt-0.5">{form.date && format(form.date, 'MMM d, yyyy')}</div></div>
                        <div><span className="tech-label text-white/40">TIME</span><div className="text-white font-bold mt-0.5">{form.time_slot}</div></div>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="tech-label text-white/50 block mb-1.5">Full Name *</label>
                        <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-safety-orange text-sm font-mono" placeholder="John Smith" />
                      </div>
                      <div>
                        <label className="tech-label text-white/50 block mb-1.5">Phone</label>
                        <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-safety-orange text-sm font-mono" placeholder="(555) 000-0000" />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="tech-label text-white/50 block mb-1.5">Email *</label>
                      <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-safety-orange text-sm font-mono" placeholder="you@example.com" />
                    </div>
                    <div className="mb-6">
                      <label className="tech-label text-white/50 block mb-1.5">Notes (optional)</label>
                      <textarea rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-safety-orange text-sm font-mono resize-none" placeholder="Address, access instructions, or any extra details..." />
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(2)} className="border border-white/20 text-white px-6 py-3 rounded-xl hover:bg-white/5 transition-colors text-sm font-bold">← Back</button>
                      <button type="submit" disabled={submitting} className="flex-1 bg-safety-orange text-white font-black py-3 rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-40 text-sm">
                        {submitting ? 'Confirming...' : 'Confirm Booking ✓'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}