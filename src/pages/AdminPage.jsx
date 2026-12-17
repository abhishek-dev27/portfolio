import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Lock,
  Plus,
  Pencil,
  Trash2,
  Download,
  RotateCcw,
  LogOut,
  Check,
  X,
  FolderKanban,
  Cpu,
  User,
  FileText,
  Eye,
  EyeOff,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import { usePortfolio } from '../context/PortfolioContext';

const DEFAULT_ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || '190205';
const CUSTOM_PIN_KEY = 'abhishek_admin_custom_pin';

function getActiveAdminPin() {
  try {
    return localStorage.getItem(CUSTOM_PIN_KEY) || DEFAULT_ADMIN_PIN;
  } catch {
    return DEFAULT_ADMIN_PIN;
  }
}

const emptyProject = {
  slug: '',
  title: '',
  subtitle: 'Full-Stack / Web App',
  category: 'Full-Stack',
  tags: 'React, Node.js, MySQL',
  featured: false,
  status: 'Live in production',
  statusChip: 'Live',
  isPrivate: false,
  description: '',
  overview: '',
  features: '',
  metrics: 'Full-Stack, Production',
  github: '',
  live: '',
};

const emptyBlog = {
  slug: '',
  title: '',
  category: 'Java & DSA',
  readTime: '5 min read',
  date: 'NOV 2026',
  author: 'ADMIN',
  excerpt: '',
  content: '',
  codeTitle: '',
  codeBlock: '',
};

export default function AdminPage() {
  const {
    projects,
    skills,
    site,
    about,
    blog,
    addProject,
    updateProject,
    deleteProject,
    addSkill,
    updateSkill,
    deleteSkill,
    addBlogPost,
    updateBlogPost,
    deleteBlogPost,
    updateSite,
    updateAbout,
    resetAllData,
  } = usePortfolio();

  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState('');
  const [newPinForm, setNewPinForm] = useState({ current: '', next: '', confirm: '' });
  const [pinChangeMsg, setPinChangeMsg] = useState('');
  const [tab, setTab] = useState('projects');
  const [toast, setToast] = useState('');

  // Project modal state
  const [editingSlug, setEditingSlug] = useState(null);
  const [projectForm, setProjectForm] = useState(null);

  // Skill add/edit state
  const [newSkill, setNewSkill] = useState({ name: '', percentage: 85, iconKey: 'code' });

  // Blog modal state
  const [editingBlogSlug, setEditingBlogSlug] = useState(null);
  const [blogForm, setBlogForm] = useState(null);

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    firstName: site.firstName,
    lastName: site.lastName,
    role: site.role,
    email: site.email,
    phone: site.phone,
    location: site.location,
    resumePath: site.resumePath || site.resumeUrl || '',
    github: site.socials.github,
    linkedin: site.socials.linkedin,
    shortBio: about.shortBio,
    fullBio: about.fullBio,
  });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (pinInput.trim() === getActiveAdminPin()) {
      setUnlocked(true);
      setPinInput('');
      setShowPin(false);
      setPinError('');
    } else {
      setPinError('Incorrect passcode.');
    }
  };

  const handleChangePin = (e) => {
    e.preventDefault();
    setPinChangeMsg('');
    if (newPinForm.current !== getActiveAdminPin()) {
      setPinChangeMsg('Current passcode is incorrect.');
      return;
    }
    if (newPinForm.next.trim().length < 4) {
      setPinChangeMsg('New passcode must be at least 4 characters.');
      return;
    }
    if (newPinForm.next !== newPinForm.confirm) {
      setPinChangeMsg('New passcodes do not match.');
      return;
    }
    try {
      localStorage.setItem(CUSTOM_PIN_KEY, newPinForm.next.trim());
    } catch {
      // ignore
    }
    setNewPinForm({ current: '', next: '', confirm: '' });
    notify('Admin passcode updated!');
  };

  const handleLogout = () => {
    setUnlocked(false);
    setPinInput('');
    setShowPin(false);
  };

  const openNewProject = () => {
    setEditingSlug('__new__');
    setProjectForm({ ...emptyProject });
  };

  const openEditProject = (p) => {
    setEditingSlug(p.slug);
    setProjectForm({
      ...p,
      tags: Array.isArray(p.tags) ? p.tags.join(', ') : '',
      features: Array.isArray(p.features) ? p.features.join('\n') : '',
      metrics: Array.isArray(p.metrics) ? p.metrics.join(', ') : '',
    });
  };

  const saveProject = (e) => {
    e.preventDefault();
    if (!projectForm.title.trim()) return;
    const slug =
      projectForm.slug.trim() ||
      projectForm.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const payload = {
      ...projectForm,
      slug,
      tags: projectForm.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      features: projectForm.features
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      metrics: projectForm.metrics
        .split(',')
        .map((m) => m.trim())
        .filter(Boolean),
    };

    if (editingSlug === '__new__') {
      addProject(payload);
      notify(`Added "${payload.title}"`);
    } else {
      updateProject(editingSlug, payload);
      notify(`Updated "${payload.title}"`);
    }
    setProjectForm(null);
    setEditingSlug(null);
  };

  const openNewBlog = () => {
    setEditingBlogSlug('__new__');
    setBlogForm({ ...emptyBlog });
  };

  const openEditBlog = (post) => {
    setEditingBlogSlug(post.slug);
    setBlogForm({
      ...post,
      content: Array.isArray(post.content) ? post.content.join('\n\n') : '',
    });
  };

  const saveBlog = (e) => {
    e.preventDefault();
    if (!blogForm.title.trim()) return;
    const slug =
      blogForm.slug.trim() ||
      blogForm.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const payload = {
      ...blogForm,
      slug,
      content: blogForm.content
        .split('\n\n')
        .map((p) => p.trim())
        .filter(Boolean),
    };

    if (editingBlogSlug === '__new__') {
      addBlogPost(payload);
      notify(`Added article "${payload.title}"`);
    } else {
      updateBlogPost(editingBlogSlug, payload);
      notify(`Updated article "${payload.title}"`);
    }
    setBlogForm(null);
    setEditingBlogSlug(null);
  };

  const saveProfile = (e) => {
    e.preventDefault();
    updateSite({
      firstName: profileForm.firstName,
      lastName: profileForm.lastName,
      role: profileForm.role,
      email: profileForm.email,
      phone: profileForm.phone,
      location: profileForm.location,
      resumePath: profileForm.resumePath.trim(),
      socials: {
        ...site.socials,
        github: profileForm.github,
        linkedin: profileForm.linkedin,
      },
    });
    updateAbout({
      shortBio: profileForm.shortBio,
      fullBio: profileForm.fullBio,
    });
    notify('Profile & Contact info updated!');
  };

  const exportBackup = () => {
    const data = JSON.stringify({ projects, skills, site, about, blog }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported portfolio-data-backup.json');
  };

  if (!unlocked) {
    return (
      <Section tone="midnight" glow className="min-h-[85vh] flex items-center justify-center px-5 pt-28 pb-20">
        <PageMeta title="Owner Access — abhishek.dev" description="Private owner dashboard." />
        <form onSubmit={handleLogin} className="glass-card p-8 sm:p-10 w-[min(90vw,28rem)] mx-auto space-y-5">
          <div className="w-12 h-12 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[#22D3EE] mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <div className="text-center">
            <span className="section-mono-label block mb-1">// owner only</span>
            <h1 className="text-2xl font-bold text-[var(--sec-text)]">Portfolio Manager</h1>
            <p className="text-xs text-[var(--sec-muted)] mt-1">
              Enter your private passcode to add, edit, or delete portfolio items.
            </p>
          </div>
          <div>
            <div className="relative">
              <input
                type={showPin ? 'text' : 'password'}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter passcode"
                autoFocus
                className="w-full px-11 py-3 rounded-xl bg-transparent border border-[var(--sec-border)] text-[var(--sec-text)] text-center tracking-widest focus:outline-none focus:border-[#22D3EE]"
              />
              <button
                type="button"
                onClick={() => setShowPin((prev) => !prev)}
                aria-label={showPin ? 'Hide passcode' : 'Show passcode'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[var(--sec-muted)] hover:text-[var(--sec-text)] cursor-pointer"
              >
                {showPin ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
              </button>
            </div>
            {pinError && <p className="text-xs text-rose-400 text-center mt-2">{pinError}</p>}
          </div>
          <button type="submit" className="w-full py-3 btn-gradient text-sm cursor-pointer">
            Unlock Dashboard
          </button>
        </form>
      </Section>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-24"
    >
      <PageMeta title="Owner CMS — abhishek.dev" />

      <PageHeader
        label="// owner cms (private)"
        title="Manage"
        highlight="Portfolio"
        subtitle="Add, edit, or delete projects, skills, articles, and profile details. Changes save immediately in your browser; export JSON anytime to commit permanently."
        breadcrumbs={[{ label: 'Owner CMS' }]}
      />

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full btn-gradient text-xs font-semibold shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4" /> {toast}
        </div>
      )}

      <Section tone="slate" glow>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          {/* Top Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'projects', label: `Projects (${projects.length})`, Icon: FolderKanban },
                { id: 'skills', label: `Skills (${skills.length})`, Icon: Cpu },
                { id: 'blog', label: `Blog (${blog.length})`, Icon: FileText },
                { id: 'profile', label: 'Profile & Contact', Icon: User },
              ].map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-code font-semibold cursor-pointer ${
                    tab === id ? 'btn-gradient' : 'btn-outline text-[var(--sec-muted)]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" /> {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={exportBackup}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-outline text-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export JSON
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset all edits back to default data?')) {
                    resetAllData();
                    notify('Reset to default data');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-outline text-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-outline text-xs cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Lock
              </button>
            </div>
          </div>

          {/* PROJECTS TAB */}
          {tab === 'projects' && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-[var(--sec-text)]">Projects</h2>
                <button
                  type="button"
                  onClick={openNewProject}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs btn-gradient cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Project
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((p) => (
                  <div key={p.slug} className="glass-card p-5 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-bold text-[var(--sec-text)]">{p.title}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[var(--sec-surface)] border border-[var(--sec-border)] font-mono-code text-[10px] text-[var(--accent)]">
                          {p.statusChip || p.status}
                        </span>
                        {p.featured && (
                          <span className="px-2 py-0.5 rounded-full bg-[var(--accent-2)]/15 text-[var(--accent-2)] font-mono-code text-[10px]">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--sec-muted)] line-clamp-2">{p.description}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditProject(p)}
                        aria-label={`Edit ${p.title}`}
                        className="w-8 h-8 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[var(--sec-muted)] hover:text-[var(--accent)] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete "${p.title}"?`)) {
                            deleteProject(p.slug);
                            notify(`Deleted "${p.title}"`);
                          }
                        }}
                        aria-label={`Delete ${p.title}`}
                        className="w-8 h-8 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[var(--sec-muted)] hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SKILLS TAB */}
          {tab === 'skills' && (
            <div className="space-y-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newSkill.name.trim()) return;
                  addSkill({ ...newSkill, percentage: Number(newSkill.percentage) });
                  setNewSkill({ name: '', percentage: 85, iconKey: 'code' });
                  notify('Added skill');
                }}
                className="glass-card p-5 flex flex-wrap items-end gap-4"
              >
                <div className="flex-1 min-w-[180px]">
                  <label className="block font-mono-code text-[11px] text-[var(--sec-muted)] mb-1">
                    Skill Name
                  </label>
                  <input
                    type="text"
                    value={newSkill.name}
                    onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                    placeholder="e.g. Docker"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                  />
                </div>
                <div className="w-28">
                  <label className="block font-mono-code text-[11px] text-[var(--sec-muted)] mb-1">
                    Level (%)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={newSkill.percentage}
                    onChange={(e) => setNewSkill({ ...newSkill, percentage: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                  />
                </div>
                <button type="submit" className="px-5 py-2.5 text-xs btn-gradient cursor-pointer inline-flex items-center gap-1.5">
                  <Plus className="w-4 h-4" /> Add Skill
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills.map((s, idx) => (
                  <div key={`${s.name}-${idx}`} className="glass-card p-4 flex items-center justify-between gap-3">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={s.name}
                        onChange={(e) => updateSkill(idx, { name: e.target.value })}
                        className="font-bold text-sm text-[var(--sec-text)] bg-transparent border-b border-transparent focus:border-[var(--accent)] focus:outline-none w-full"
                      />
                      <div className="flex items-center gap-2 mt-1">
                        <input
                          type="number"
                          min="1"
                          max="100"
                          value={s.percentage}
                          onChange={(e) => updateSkill(idx, { percentage: Number(e.target.value) })}
                          className="w-16 text-xs font-mono-code text-[var(--accent)] bg-[var(--sec-surface)] rounded px-2 py-0.5"
                        />
                        <span className="text-xs text-[var(--sec-muted)]">%</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        deleteSkill(idx);
                        notify(`Removed ${s.name}`);
                      }}
                      className="w-8 h-8 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[var(--sec-muted)] hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BLOG TAB */}
          {tab === 'blog' && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-[var(--sec-text)]">Articles</h2>
                <button
                  type="button"
                  onClick={openNewBlog}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs btn-gradient cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Article
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {blog.map((post) => (
                  <div key={post.slug} className="glass-card p-5 flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono-code text-[10px] text-[var(--accent)]">{post.category}</span>
                      <h3 className="font-bold text-[var(--sec-text)] text-sm mt-0.5">{post.title}</h3>
                      <p className="text-xs text-[var(--sec-muted)] mt-1 line-clamp-2">{post.excerpt}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditBlog(post)}
                        className="w-8 h-8 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[var(--sec-muted)] hover:text-[var(--accent)] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete "${post.title}"?`)) {
                            deleteBlogPost(post.slug);
                            notify('Deleted article');
                          }
                        }}
                        className="w-8 h-8 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[var(--sec-muted)] hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE TAB */}
          {tab === 'profile' && (
            <>
            <form onSubmit={saveProfile} className="glass-card p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'firstName', label: 'First Name' },
                  { key: 'lastName', label: 'Last Name' },
                  { key: 'role', label: 'Role Title' },
                  { key: 'email', label: 'Email' },
                  { key: 'phone', label: 'Phone' },
                  { key: 'location', label: 'Location' },
                  { key: 'resumePath', label: 'Resume URL (Drive / PDF Link)' },
                  { key: 'github', label: 'GitHub URL' },
                  { key: 'linkedin', label: 'LinkedIn URL' },
                ].map(({ key, label }) => (
                  <div key={key}>
                    <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">
                      {label}
                    </label>
                    <input
                      type="text"
                      value={profileForm[key]}
                      onChange={(e) => setProfileForm({ ...profileForm, [key]: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">
                  Short Bio (Home)
                </label>
                <textarea
                  rows={2}
                  value={profileForm.shortBio}
                  onChange={(e) => setProfileForm({ ...profileForm, shortBio: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
              </div>
              <div>
                <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">
                  Full Bio (About Page)
                </label>
                <textarea
                  rows={3}
                  value={profileForm.fullBio}
                  onChange={(e) => setProfileForm({ ...profileForm, fullBio: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
              </div>
              <button type="submit" className="px-7 py-3 text-sm btn-gradient cursor-pointer">
                Save Profile Changes
              </button>
            </form>

            {/* Change Admin Passcode */}
            <form onSubmit={handleChangePin} className="glass-card p-6 sm:p-8 space-y-4 mt-6">
              <h3 className="text-lg font-bold text-[var(--sec-text)]">Change Admin Passcode</h3>
              <p className="text-xs text-[var(--sec-muted)]">
                Updates your passcode in this browser. For production across all devices, also set{' '}
                <code className="font-mono-code text-[#22D3EE]">VITE_ADMIN_PIN</code> in Netlify environment variables.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="password"
                  required
                  placeholder="Current passcode"
                  value={newPinForm.current}
                  onChange={(e) => setNewPinForm({ ...newPinForm, current: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-transparent border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
                <input
                  type="password"
                  required
                  placeholder="New passcode (4+ chars)"
                  value={newPinForm.next}
                  onChange={(e) => setNewPinForm({ ...newPinForm, next: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-transparent border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
                <input
                  type="password"
                  required
                  placeholder="Confirm new passcode"
                  value={newPinForm.confirm}
                  onChange={(e) => setNewPinForm({ ...newPinForm, confirm: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-transparent border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
              </div>
              {pinChangeMsg && <p className="text-xs text-rose-400">{pinChangeMsg}</p>}
              <button type="submit" className="px-6 py-2.5 text-xs btn-outline cursor-pointer">
                Update Passcode
              </button>
            </form>
            </>
          )}
        </div>
      </Section>

      {/* PROJECT MODAL */}
      {projectForm && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={saveProject}
            className="glass-card p-6 sm:p-8 w-full max-w-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[var(--sec-text)]">
                {editingSlug === '__new__' ? 'Add Project' : 'Edit Project'}
              </h3>
              <button
                type="button"
                onClick={() => setProjectForm(null)}
                className="w-8 h-8 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[var(--sec-muted)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">Title *</label>
                <input
                  required
                  type="text"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
              </div>
              <div>
                <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">Subtitle</label>
                <input
                  type="text"
                  value={projectForm.subtitle}
                  onChange={(e) => setProjectForm({ ...projectForm, subtitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
              </div>
              <div>
                <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">Category</label>
                <select
                  value={projectForm.category}
                  onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-bg)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                >
                  <option value="Full-Stack">Full-Stack</option>
                  <option value="AI & ML">AI & ML</option>
                  <option value="Enterprise & CRM">Enterprise & CRM</option>
                  <option value="Frontend">Frontend</option>
                </select>
              </div>
              <div>
                <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">Status</label>
                <select
                  value={projectForm.statusChip || projectForm.status}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      statusChip: e.target.value,
                      status: e.target.value === 'Live' ? 'Live in production' : e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-bg)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                >
                  <option value="Live">Live</option>
                  <option value="Deployed">Deployed</option>
                  <option value="In development">In development</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  value={projectForm.tags}
                  onChange={(e) => setProjectForm({ ...projectForm, tags: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
              </div>
              <div>
                <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">Metrics (comma separated)</label>
                <input
                  type="text"
                  value={projectForm.metrics}
                  onChange={(e) => setProjectForm({ ...projectForm, metrics: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
              </div>
              <div>
                <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={projectForm.github}
                  onChange={(e) => setProjectForm({ ...projectForm, github: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
              </div>
              <div>
                <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">Live URL</label>
                <input
                  type="text"
                  value={projectForm.live}
                  onChange={(e) => setProjectForm({ ...projectForm, live: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-5 pt-1">
              <label className="inline-flex items-center gap-2 text-sm text-[var(--sec-text)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!projectForm.featured}
                  onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                />
                Show in Home Featured
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-[var(--sec-text)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!projectForm.isPrivate}
                  onChange={(e) => setProjectForm({ ...projectForm, isPrivate: e.target.checked })}
                />
                Private / Client Project
              </label>
            </div>

            <div>
              <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">Short Description</label>
              <textarea
                rows={2}
                value={projectForm.description}
                onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
              />
            </div>

            <div>
              <label className="block font-mono-code text-xs text-[var(--sec-muted)] mb-1">
                Key Features (one per line)
              </label>
              <textarea
                rows={3}
                value={projectForm.features}
                onChange={(e) => setProjectForm({ ...projectForm, features: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setProjectForm(null)} className="px-5 py-2.5 text-xs btn-outline cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-6 py-2.5 text-xs btn-gradient cursor-pointer">
                Save Project
              </button>
            </div>
          </form>
        </div>
      )}

      {/* BLOG MODAL */}
      {blogForm && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={saveBlog}
            className="glass-card p-6 sm:p-8 w-full max-w-xl space-y-4 my-8"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[var(--sec-text)]">
                {editingBlogSlug === '__new__' ? 'Add Article' : 'Edit Article'}
              </h3>
              <button
                type="button"
                onClick={() => setBlogForm(null)}
                className="w-8 h-8 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[var(--sec-muted)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              required
              type="text"
              placeholder="Article Title"
              value={blogForm.title}
              onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Category"
                value={blogForm.category}
                onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
              />
              <input
                type="text"
                placeholder="Read time"
                value={blogForm.readTime}
                onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Excerpt"
              value={blogForm.excerpt}
              onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
            />
            <textarea
              rows={4}
              placeholder="Article body (separate paragraphs with blank line)"
              value={blogForm.content}
              onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
            />
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setBlogForm(null)} className="px-5 py-2.5 text-xs btn-outline cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-6 py-2.5 text-xs btn-gradient cursor-pointer">
                Save Article
              </button>
            </div>
          </form>
        </div>
      )}
    </motion.main>
  );
}
