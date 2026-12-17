import { createContext, useContext, useState, useEffect } from 'react';
import { projectsData as defaultProjects } from '../data/projects';
import { skillsData as defaultSkills } from '../data/skills';
import { statsData as defaultStats } from '../data/stats';
import { siteConfig as defaultSite, aboutData as defaultAbout } from '../data/siteConfig';
import { blogPosts as defaultBlogPosts } from '../data/blogPosts';

const STORAGE_KEY = 'abhishek_portfolio_cms_v6';

const PortfolioContext = createContext(null);

function loadStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function normalizeStoredSite(rawSite) {
  if (!rawSite || typeof rawSite !== 'object') return defaultSite;
  const merged = { ...defaultSite, ...rawSite };
  // Promote legacy Admin saves that wrote `resumeUrl` instead of `resumePath`
  if (rawSite.resumeUrl && (!rawSite.resumePath || rawSite.resumePath === '/Abhishek_Kumar_Resume.pdf')) {
    merged.resumePath = rawSite.resumeUrl;
  } else if (!merged.resumePath || merged.resumePath === '/Abhishek_Kumar_Resume.pdf') {
    merged.resumePath = defaultSite.resumePath;
  }
  return merged;
}

export function PortfolioProvider({ children }) {
  const stored = loadStored();

  const [projects, setProjects] = useState(() => stored?.projects || defaultProjects);
  const [skills, setSkills] = useState(() => stored?.skills || defaultSkills);
  const [stats, setStats] = useState(() => stored?.stats || defaultStats);
  const [site, setSite] = useState(() => normalizeStoredSite(stored?.site));
  const [about, setAbout] = useState(() => stored?.about || defaultAbout);
  const [blog, setBlog] = useState(() => stored?.blog || defaultBlogPosts);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ projects, skills, stats, site, about, blog })
      );
    } catch {
      // ignore quota errors
    }
  }, [projects, skills, stats, site, about, blog]);

  const addProject = (project) => setProjects((prev) => [project, ...prev]);
  const updateProject = (slug, updated) =>
    setProjects((prev) => prev.map((p) => (p.slug === slug ? { ...p, ...updated } : p)));
  const deleteProject = (slug) =>
    setProjects((prev) => prev.filter((p) => p.slug !== slug));

  const addSkill = (skill) => setSkills((prev) => [...prev, skill]);
  const updateSkill = (index, updated) =>
    setSkills((prev) => prev.map((s, i) => (i === index ? { ...s, ...updated } : s)));
  const deleteSkill = (index) =>
    setSkills((prev) => prev.filter((_, i) => i !== index));

  const addBlogPost = (post) => setBlog((prev) => [post, ...prev]);
  const updateBlogPost = (slug, updated) =>
    setBlog((prev) => prev.map((b) => (b.slug === slug ? { ...b, ...updated } : b)));
  const deleteBlogPost = (slug) =>
    setBlog((prev) => prev.filter((b) => b.slug !== slug));

  const updateSite = (updated) =>
    setSite((prev) => ({
      ...prev,
      ...updated,
      ...(updated.resumePath !== undefined ? { resumeUrl: updated.resumePath } : {}),
    }));
  const updateAbout = (updated) => setAbout((prev) => ({ ...prev, ...updated }));

  const resetAllData = () => {
    setProjects(defaultProjects);
    setSkills(defaultSkills);
    setStats(defaultStats);
    setSite(defaultSite);
    setAbout(defaultAbout);
    setBlog(defaultBlogPosts);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        skills,
        stats,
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
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
