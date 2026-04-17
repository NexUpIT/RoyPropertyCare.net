import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { Upload, Plus, X, ChevronLeft, ChevronRight } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';

const CATEGORIES = ['All', 'General Repairs', 'Plumbing', 'Electrical', 'Painting & Drywall', 'Assembly & Installation'];

export default function ProjectGallerySection() {
  const { currentUser } = useAuth();
  const isAdmin = currentUser?.role === 'admin';

  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showUpload, setShowUpload] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'General Repairs', description: '', before_image: '', after_image: '' });
  const [beforeFile, setBeforeFile] = useState(null);
  const [afterFile, setAfterFile] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => { loadProjects(); }, []);

  const loadProjects = async () => {
    const all = await base44.entities.ProjectGallery.list('-created_date');
    setProjects(all.filter(p => p.published || isAdmin));
  };

  const filtered = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory);

  const handleUpload = async (e) => {
    e.preventDefault();
    setUploading(true);
    let beforeUrl = form.before_image;
    let afterUrl = form.after_image;
    if (beforeFile) { const r = await base44.integrations.Core.UploadFile({ file: beforeFile }); beforeUrl = r.file_url; }
    if (afterFile) { const r = await base44.integrations.Core.UploadFile({ file: afterFile }); afterUrl = r.file_url; }
    await base44.entities.ProjectGallery.create({ ...form, before_image: beforeUrl, after_image: afterUrl, published: true });
    setForm({ title: '', category: 'General Repairs', description: '', before_image: '', after_image: '' });
    setBeforeFile(null); setAfterFile(null);
    setShowUpload(false);
    setUploading(false);
    loadProjects();
  };

  const prev = () => setActiveIndex(i => Math.max(0, i - 1));
  const next = () => setActiveIndex(i => Math.min(filtered.length - 1, i + 1));

  return (
    <section className="py-20 bg-ink-navy">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div className="tech-label text-safety-orange mb-2">PROJECT RESULTS</div>
            <h2 className="font-heading font-black text-white text-3xl sm:text-4xl tracking-tight">Before &amp; After Gallery</h2>
            <p className="text-white/60 mt-2 text-sm max-w-lg">Drag the slider to compare our work — real projects, real results.</p>
          </div>
          {isAdmin && (
            <button onClick={() => setShowUpload(!showUpload)} className="flex items-center gap-2 bg-safety-orange text-white font-bold text-sm px-5 py-3 rounded-lg hover:bg-orange-600 transition-colors">
              <Plus size={16} /> Add Project
            </button>
          )}
        </div>

        {/* Admin upload form */}
        {isAdmin && showUpload && (
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-10">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-heading font-bold text-white text-lg">Upload New Project</h3>
              <button onClick={() => setShowUpload(false)} className="text-white/50 hover:text-white"><X size={18} /></button>
            </div>
            <form onSubmit={handleUpload} className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="tech-label text-white/60 block mb-1.5">Project Title *</label>
                <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-safety-orange text-sm" placeholder="e.g. Bathroom Leak Repair – Queens" />
              </div>
              <div>
                <label className="tech-label text-white/60 block mb-1.5">Category *</label>
                <select required value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-safety-orange text-sm">
                  {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c} className="bg-ink-navy">{c}</option>)}
                </select>
              </div>
              <div>
                <label className="tech-label text-white/60 block mb-1.5">Description</label>
                <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-safety-orange text-sm" placeholder="Short description of the project" />
              </div>
              <div>
                <label className="tech-label text-white/60 block mb-1.5">Before Image *</label>
                <label className="flex items-center gap-2 w-full bg-white/10 border border-dashed border-white/30 rounded-lg px-4 py-3 cursor-pointer hover:border-safety-orange transition-colors">
                  <Upload size={14} className="text-safety-orange" />
                  <span className="text-white/60 text-sm">{beforeFile ? beforeFile.name : 'Choose before image'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={e => setBeforeFile(e.target.files[0])} />
                </label>
              </div>
              <div>
                <label className="tech-label text-white/60 block mb-1.5">After Image *</label>
                <label className="flex items-center gap-2 w-full bg-white/10 border border-dashed border-white/30 rounded-lg px-4 py-3 cursor-pointer hover:border-safety-orange transition-colors">
                  <Upload size={14} className="text-safety-orange" />
                  <span className="text-white/60 text-sm">{afterFile ? afterFile.name : 'Choose after image'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={e => setAfterFile(e.target.files[0])} />
                </label>
              </div>
              <div className="sm:col-span-2 flex gap-3">
                <button type="submit" disabled={uploading || (!beforeFile && !form.before_image) || (!afterFile && !form.after_image)} className="bg-safety-orange text-white font-bold px-6 py-2.5 rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 text-sm">
                  {uploading ? 'Uploading...' : 'Publish Project'}
                </button>
                <button type="button" onClick={() => setShowUpload(false)} className="border border-white/20 text-white/70 px-6 py-2.5 rounded-lg hover:bg-white/5 text-sm">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => { setActiveCategory(c); setActiveIndex(0); }}
              className={`tech-label px-4 py-2 rounded-full transition-colors ${activeCategory === c ? 'bg-safety-orange text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}>
              {c}
            </button>
          ))}
        </div>

        {/* Gallery */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-white/40 font-mono text-sm">
            {isAdmin ? 'No projects yet — click "Add Project" to upload your first before & after.' : 'No projects in this category yet. Check back soon!'}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Featured slider */}
            <div className="lg:col-span-1">
              <BeforeAfterSlider
                key={filtered[activeIndex]?.id}
                beforeImage={filtered[activeIndex]?.before_image}
                afterImage={filtered[activeIndex]?.after_image}
                title={filtered[activeIndex]?.title}
              />
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <div className="font-heading font-bold text-white">{filtered[activeIndex]?.title}</div>
                  <div className="tech-label text-safety-orange">{filtered[activeIndex]?.category}</div>
                  {filtered[activeIndex]?.description && <p className="text-white/50 text-xs mt-1">{filtered[activeIndex]?.description}</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={prev} disabled={activeIndex === 0} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors disabled:opacity-30 text-white"><ChevronLeft size={14} /></button>
                  <button onClick={next} disabled={activeIndex === filtered.length - 1} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors disabled:opacity-30 text-white"><ChevronRight size={14} /></button>
                </div>
              </div>
            </div>

            {/* Thumbnail grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3 content-start">
              {filtered.map((p, i) => (
                <button key={p.id} onClick={() => setActiveIndex(i)}
                  className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all ${activeIndex === i ? 'border-safety-orange scale-[1.02]' : 'border-transparent opacity-60 hover:opacity-90'}`}>
                  <img src={p.after_image} alt={p.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-navy/70 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="text-white font-bold text-xs truncate">{p.title}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}