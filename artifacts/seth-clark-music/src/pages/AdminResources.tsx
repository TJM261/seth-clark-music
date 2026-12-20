import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'wouter';
import {
  ArrowUpDown,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileCheck2,
  FileText,
  Inbox,
  KeyRound,
  LayoutTemplate,
  Link2,
  LogOut,
  Mail,
  MessageSquare,
  Newspaper,
  Pencil,
  Plus,
  Search,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import {
  MARKETING_EVENTS_2027,
  MARKETING_GUARDRAILS_2027,
  MARKETING_MONTHS_2027,
  MARKETING_PLAN_2027_SHEET_URL,
  PROPOSED_LANDING_PAGES_2027,
} from '../data/marketing-plan-2027';
import { LANDING_PAGE_BY_PATH } from '../data/landing-pages';
import MarketingCalendar2027, {
  type CalendarResourceItem,
} from '../components/MarketingCalendar2027';
import AdminLeadsPanel, {
  type AdminLeadRecord,
  type LeadEmailStatus,
} from '../components/AdminLeadsPanel';
import '../styles/admin.css';

type CategoryId =
  | 'social-media-posts'
  | 'email-blasts'
  | 'newsletters'
  | 'docs-for-review'
  | 'content-for-review';

type SidebarTabId =
  | CategoryId
  | 'marketing-calendar-2027'
  | 'marketing-plan-2027'
  | 'landing-pages'
  | 'form-submissions'
  | 'short-links';

type ShortLinkCategory = 'social' | 'email' | 'newsletter' | 'general';

interface ShortLinkItem {
  id: number;
  slug: string;
  targetUrl: string;
  label: string;
  category: ShortLinkCategory;
  clicks: number;
  createdAt: string;
  updatedAt: string;
}

interface ShortLinkDraft {
  id?: number;
  slug: string;
  targetUrl: string;
  label: string;
  category: ShortLinkCategory;
}

type SortOrder = 'oldest' | 'newest' | 'updated';

type ResourceStatus =
  | 'Draft'
  | 'Ready for Review'
  | 'Needs Revision'
  | 'Completed, Ready'
  | 'Approved'
  | 'Scheduled';

interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

interface AdminResource {
  id: number;
  category: CategoryId;
  title: string;
  subtitle: string;
  status: ResourceStatus;
  scheduledDate: string;
  body: string;
  linkUrl: string;
  linkLabel: string;
  reviewNotes: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
}

const CATEGORIES: {
  id: CategoryId;
  label: string;
  description: string;
  subtitlePlaceholder: string;
  icon: typeof Share2;
}[] = [
  {
    id: 'social-media-posts',
    label: 'Social media posts',
    description:
      'Upcoming Facebook, Instagram, X, and LinkedIn posts queued for review and scheduling across 2027.',
    subtitlePlaceholder: 'e.g. Fingerstyle · Choose your listening path',
    icon: Share2,
  },
  {
    id: 'email-blasts',
    label: 'Email blasts',
    description:
      'Tuesday Listening Emails, Friday Studio Emails, and Welcome / Follow-Up drafts.',
    subtitlePlaceholder: 'e.g. Listening Email · Electronic · Campaign',
    icon: Mail,
  },
  {
    id: 'newsletters',
    label: 'Newsletters',
    description:
      'Complete monthly Seth Peter Clark Music newsletters planned from January through December 2027.',
    subtitlePlaceholder: 'e.g. NEWS-01 · Choose your listening path',
    icon: Newspaper,
  },
  {
    id: 'docs-for-review',
    label: 'Docs for review',
    description:
      'Proposed landing page briefs, hashtag rules, and link attribution docs kept private for team sign-off.',
    subtitlePlaceholder: 'e.g. Internal Reference · Proposed Brief',
    icon: FileText,
  },
  {
    id: 'content-for-review',
    label: 'Content for review',
    description:
      'Proposed live sessions, streams, and long-form editorial items awaiting approval.',
    subtitlePlaceholder: 'e.g. Proposed Live Session · 30 minutes',
    icon: FileCheck2,
  },
];

const STATUSES: ResourceStatus[] = [
  'Draft',
  'Ready for Review',
  'Needs Revision',
  'Completed, Ready',
  'Approved',
  'Scheduled',
];

function statusClass(status: string): string {
  switch (status) {
    case 'Completed, Ready':
      return 'portal-status completed';
    case 'Approved':
      return 'portal-status approved';
    case 'Scheduled':
      return 'portal-status scheduled';
    case 'Needs Revision':
      return 'portal-status revision';
    case 'Ready for Review':
      return 'portal-status review';
    default:
      return 'portal-status draft';
  }
}

function dateSortKey(scheduledDate: string, fallbackHigh: boolean): string {
  const trimmed = (scheduledDate || '').trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 10);
  }
  return fallbackHigh ? '9999-99-99' : '0000-00-00';
}

interface EditorDraft {
  id?: number;
  category: CategoryId;
  title: string;
  subtitle: string;
  status: ResourceStatus;
  scheduledDate: string;
  body: string;
  linkUrl: string;
  linkLabel: string;
  reviewNotes: string;
}

export default function AdminResources() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<AdminResource[]>([]);
  const [activeTab, setActiveTab] = useState<SidebarTabId>('marketing-plan-2027');
  const [highlightedResourceId, setHighlightedResourceId] = useState<number | null>(null);

  const activeCategory: CategoryId =
    activeTab === 'marketing-calendar-2027' ||
    activeTab === 'marketing-plan-2027' ||
    activeTab === 'landing-pages' ||
    activeTab === 'form-submissions' ||
    activeTab === 'short-links'
      ? 'social-media-posts'
      : activeTab;

  const datedCalendarCount = useMemo(() => {
    const resourceDates = items.filter((it) =>
      /\b2027-\d{2}-\d{2}\b/.test(it.scheduledDate || '')
    ).length;
    const eventDates = MARKETING_EVENTS_2027.filter((ev) =>
      /\b2027-\d{2}-\d{2}\b/.test(ev.startDate || '')
    ).length;
    return resourceDates + eventDates;
  }, [items]);

  const handleJumpToResource = useCallback((resource: CalendarResourceItem) => {
    setActiveTab(resource.category);
    setStatusFilter('All');
    setSearchQuery('');
    setHighlightedResourceId(resource.id);
    window.setTimeout(() => {
      const el = document.getElementById(`portal-item-${resource.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
    window.setTimeout(() => {
      setHighlightedResourceId((curr) => (curr === resource.id ? null : curr));
    }, 3600);
  }, []);

  const [shortLinks, setShortLinks] = useState<ShortLinkItem[]>([]);
  const [leads, setLeads] = useState<AdminLeadRecord[]>([]);
  const [leadEmailStatus, setLeadEmailStatus] = useState<LeadEmailStatus>({
    smtpConfigured: false,
    recipientEmail: '',
  });
  const [shortLinkSearch, setShortLinkSearch] = useState('');
  const [shortLinkCatFilter, setShortLinkCatFilter] = useState<string>('All');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [slModalOpen, setSlModalOpen] = useState(false);
  const [slSaving, setSlSaving] = useState(false);
  const [slError, setSlError] = useState<string | null>(null);
  const [slDraft, setSlDraft] = useState<ShortLinkDraft>({
    slug: '',
    targetUrl: '',
    label: '',
    category: 'social',
  });

  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<SortOrder>('oldest');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  // Add / Edit modal state
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorSaving, setEditorSaving] = useState(false);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [draft, setDraft] = useState<EditorDraft>({
    category: 'social-media-posts',
    title: '',
    subtitle: '',
    status: 'Ready for Review',
    scheduledDate: '',
    body: '',
    linkUrl: '',
    linkLabel: '',
    reviewNotes: '',
  });

  // Inline note editor state
  const [noteEditId, setNoteEditId] = useState<number | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  // Change password modal state
  const [pwOpen, setPwOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwSaving, setPwSaving] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);

  const flashBanner = useCallback((msg: string) => {
    setFeedbackBanner(msg);
    window.setTimeout(() => {
      setFeedbackBanner((cur) => (cur === msg ? null : cur));
    }, 3500);
  }, []);

  const loadPortal = useCallback(async () => {
    try {
      const meRes = await fetch(`${import.meta.env.BASE_URL}api/admin/me`, {
        credentials: 'include',
      });
      const meData = await meRes.json();
      if (!meData?.authenticated || !meData?.user) {
        setLocation('/admin/login');
        return;
      }
      setUser(meData.user);

      const [res, slRes, leadsRes] = await Promise.all([
        fetch(`${import.meta.env.BASE_URL}api/admin/resources`, {
          credentials: 'include',
        }),
        fetch(`${import.meta.env.BASE_URL}api/admin/short-links`, {
          credentials: 'include',
        }),
        fetch(`${import.meta.env.BASE_URL}api/admin/leads`, {
          credentials: 'include',
        }),
      ]);
      if (res.status === 401 || slRes.status === 401 || leadsRes.status === 401) {
        setLocation('/admin/login');
        return;
      }
      const data = await res.json();
      if (data?.ok && Array.isArray(data.items)) {
        setItems(data.items);
      }
      const slData = await slRes.json().catch(() => ({}));
      if (slData?.ok && Array.isArray(slData.links)) {
        setShortLinks(slData.links);
      }
      const leadsData = await leadsRes.json().catch(() => ({}));
      if (leadsData?.ok && Array.isArray(leadsData.leads)) {
        setLeads(leadsData.leads);
        if (leadsData.emailStatus) {
          setLeadEmailStatus(leadsData.emailStatus);
        }
      }
    } catch {
      // Keep UI safe on transient error
    } finally {
      setLoading(false);
    }
  }, [setLocation]);

  useEffect(() => {
    void loadPortal();
  }, [loadPortal]);

  const countsByCategory = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      'social-media-posts': 0,
      'email-blasts': 0,
      newsletters: 0,
      'docs-for-review': 0,
      'content-for-review': 0,
    };
    for (const item of items) {
      if (item.category in counts) {
        counts[item.category] += 1;
      }
    }
    return counts;
  }, [items]);

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategory) ?? CATEGORIES[0],
    [activeCategory],
  );

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = items.filter((item) => {
      if (item.category !== activeCategory) return false;
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.reviewNotes.toLowerCase().includes(q) ||
        item.scheduledDate.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortOrder === 'oldest') {
        const ka = dateSortKey(a.scheduledDate, true);
        const kb = dateSortKey(b.scheduledDate, true);
        if (ka !== kb) return ka.localeCompare(kb);
        return a.id - b.id;
      }
      if (sortOrder === 'newest') {
        const ka = dateSortKey(a.scheduledDate, false);
        const kb = dateSortKey(b.scheduledDate, false);
        if (ka !== kb) return kb.localeCompare(ka);
        return b.id - a.id;
      }
      const ua = new Date(a.updatedAt).getTime() || 0;
      const ub = new Date(b.updatedAt).getTime() || 0;
      if (ua !== ub) return ub - ua;
      return b.id - a.id;
    });
  }, [items, activeCategory, statusFilter, searchQuery, sortOrder]);

  const visibleShortLinks = useMemo(() => {
    const q = shortLinkSearch.trim().toLowerCase();
    return shortLinks.filter((l) => {
      if (shortLinkCatFilter !== 'All' && l.category !== shortLinkCatFilter) {
        return false;
      }
      if (!q) return true;
      return (
        l.slug.toLowerCase().includes(q) ||
        l.label.toLowerCase().includes(q) ||
        l.targetUrl.toLowerCase().includes(q)
      );
    });
  }, [shortLinks, shortLinkSearch, shortLinkCatFilter]);

  function openNewShortLinkModal() {
    setSlError(null);
    setSlDraft({ slug: '', targetUrl: '', label: '', category: 'social' });
    setSlModalOpen(true);
  }

  function openEditShortLinkModal(link: ShortLinkItem) {
    setSlError(null);
    setSlDraft({
      id: link.id,
      slug: link.slug,
      targetUrl: link.targetUrl,
      label: link.label ?? '',
      category: link.category ?? 'general',
    });
    setSlModalOpen(true);
  }

  async function handleSaveShortLink(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSlError(null);
    setSlSaving(true);
    try {
      const isEdit = typeof slDraft.id === 'number';
      const url = isEdit
        ? `${import.meta.env.BASE_URL}api/admin/short-links/${slDraft.id}`
        : `${import.meta.env.BASE_URL}api/admin/short-links`;
      const res = await fetch(url, {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          slug: slDraft.slug.trim().toLowerCase(),
          targetUrl: slDraft.targetUrl.trim(),
          label: slDraft.label.trim(),
          category: slDraft.category,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setSlError(data.error || 'Unable to save short link.');
        return;
      }
      if (isEdit) {
        setShortLinks((prev) =>
          prev.map((l) => (l.id === data.link.id ? data.link : l)),
        );
        flashBanner(`Updated /go/${data.link.slug}.`);
      } else {
        setShortLinks((prev) => [data.link, ...prev]);
        flashBanner(`Created /go/${data.link.slug}.`);
      }
      setSlModalOpen(false);
    } catch {
      setSlError('Network error while saving short link.');
    } finally {
      setSlSaving(false);
    }
  }

  async function handleDeleteShortLink(link: ShortLinkItem) {
    if (!window.confirm(`Delete short link "/go/${link.slug}"?`)) return;
    try {
      const res = await fetch(
        `${import.meta.env.BASE_URL}api/admin/short-links/${link.id}`,
        { method: 'DELETE', credentials: 'include' },
      );
      if (res.ok) {
        setShortLinks((prev) => prev.filter((l) => l.id !== link.id));
        flashBanner(`Deleted /go/${link.slug}.`);
      }
    } catch {
      // ignore
    }
  }

  async function handleCopyShortUrl(slug: string) {
    const full = `https://sethpeterclarkmusic.com/go/${slug}`;
    try {
      await navigator.clipboard.writeText(full);
      setCopiedSlug(slug);
      window.setTimeout(() => {
        setCopiedSlug((cur) => (cur === slug ? null : cur));
      }, 2000);
    } catch {
      // ignore
    }
  }

  async function handleSignOut() {
    await fetch(`${import.meta.env.BASE_URL}api/admin/logout`, {
      method: 'POST',
      credentials: 'include',
    }).catch(() => {});
    setLocation('/admin/login');
  }

  function openNewModal(categoryOverride?: CategoryId) {
    setEditorError(null);
    setDraft({
      category: categoryOverride ?? activeCategory,
      title: '',
      subtitle: '',
      status: 'Ready for Review',
      scheduledDate: '',
      body: '',
      linkUrl: '',
      linkLabel: '',
      reviewNotes: '',
    });
    setEditorOpen(true);
  }

  function openEditModal(item: AdminResource) {
    setEditorError(null);
    setDraft({
      id: item.id,
      category: item.category,
      title: item.title ?? '',
      subtitle: item.subtitle ?? '',
      status: item.status ?? 'Ready for Review',
      scheduledDate: item.scheduledDate ?? '',
      body: item.body ?? '',
      linkUrl: item.linkUrl ?? '',
      linkLabel: item.linkLabel ?? '',
      reviewNotes: item.reviewNotes ?? '',
    });
    setEditorOpen(true);
  }

  async function handleSaveDraft(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEditorError(null);
    setEditorSaving(true);
    try {
      const isEdit = typeof draft.id === 'number';
      const url = isEdit
        ? `${import.meta.env.BASE_URL}api/admin/resources/${draft.id}`
        : `${import.meta.env.BASE_URL}api/admin/resources`;
      const res = await fetch(url, {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          category: draft.category,
          title: draft.title,
          subtitle: draft.subtitle,
          status: draft.status,
          scheduledDate: draft.scheduledDate,
          body: draft.body,
          linkUrl: draft.linkUrl,
          linkLabel: draft.linkLabel,
          reviewNotes: draft.reviewNotes,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setEditorError(data.error || 'Unable to save item.');
        return;
      }
      if (isEdit) {
        setItems((prev) =>
          prev.map((it) => (it.id === data.item.id ? data.item : it)),
        );
        flashBanner('Updated item.');
      } else {
        setItems((prev) => [data.item, ...prev]);
        setActiveTab(data.item.category);
        flashBanner('Added new item to the portal.');
      }
      setEditorOpen(false);
    } catch {
      setEditorError('Network error while saving.');
    } finally {
      setEditorSaving(false);
    }
  }

  async function handleQuickUpdate(
    item: AdminResource,
    patch: Partial<Pick<AdminResource, 'status' | 'reviewNotes'>>,
    message: string,
  ) {
    setBusyId(item.id);
    try {
      const res = await fetch(
        `${import.meta.env.BASE_URL}api/admin/resources/${item.id}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(patch),
        },
      );
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setItems((prev) =>
          prev.map((it) => (it.id === item.id ? data.item : it)),
        );
        setNoteEditId(null);
        flashBanner(message);
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(item: AdminResource) {
    if (!window.confirm(`Delete "${item.title}" from the admin portal?`)) {
      return;
    }
    setBusyId(item.id);
    try {
      const res = await fetch(
        `${import.meta.env.BASE_URL}api/admin/resources/${item.id}`,
        {
          method: 'DELETE',
          credentials: 'include',
        },
      );
      if (res.ok) {
        setItems((prev) => prev.filter((it) => it.id !== item.id));
        flashBanner('Item deleted.');
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleCopyText(item: AdminResource) {
    const text = [item.title, item.subtitle, '', item.body]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === item.id ? null : cur));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  async function handleChangePassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPwError(null);
    if (newPassword.length < 8) {
      setPwError('New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('New passwords do not match.');
      return;
    }
    setPwSaving(true);
    try {
      const res = await fetch(
        `${import.meta.env.BASE_URL}api/admin/change-password`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ currentPassword, newPassword }),
        },
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setPwError(data.error || 'Unable to change password.');
        return;
      }
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPwOpen(false);
      flashBanner('Password updated.');
    } catch {
      setPwError('Network error while updating password.');
    } finally {
      setPwSaving(false);
    }
  }

  if (loading || !user) {
    return (
      <div id="scm-admin-root">
        <section className="portal-loading-section">
          <div className="portal-loading-card">
            <span className="portal-kicker portal-kicker--dark">Private Portal</span>
            <h1>Verifying session…</h1>
            <p>Loading your Seth Peter Clark Music marketing workspace.</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div id="scm-admin-root">
      <div className="portal-topbar">
        <div className="portal-topbar-inner">
          <div>
            <span className="portal-kicker">Private Marketing Portal</span>
            <h1>Seth Peter Clark · Resources &amp; Review Hub</h1>
          </div>
          <div className="portal-topbar-actions">
            <div className="portal-user-pill">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </div>
            <button
              type="button"
              className="portal-btn portal-btn--gold"
              onClick={() => openNewModal()}
            >
              <Plus size={17} />
              Add Item
            </button>
            <button
              type="button"
              className="portal-outline-btn"
              onClick={() => {
                setPwError(null);
                setPwOpen(true);
              }}
            >
              <KeyRound size={16} />
              Password
            </button>
            <button
              type="button"
              className="portal-outline-btn"
              onClick={handleSignOut}
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {feedbackBanner && (
        <div className="portal-toast" role="status">
          <CheckCircle2 size={17} />
          <span>{feedbackBanner}</span>
        </div>
      )}

      <div className="portal-workspace">
        <aside
          className="portal-sidebar"
          aria-label="Marketing resource categories"
        >
          <div className="portal-sidebar-heading">Marketing Library</div>
          <ul className="portal-sidebar-list">
            <li>
              <button
                type="button"
                className={`portal-sidebar-btn ${
                  activeTab === 'marketing-calendar-2027' ? 'active' : ''
                }`}
                aria-current={
                  activeTab === 'marketing-calendar-2027' ? 'page' : undefined
                }
                onClick={() => {
                  setActiveTab('marketing-calendar-2027');
                  setSearchQuery('');
                }}
              >
                <span className="portal-sidebar-btn-left">
                  <CalendarDays size={17} />
                  <span>Marketing Calendar</span>
                </span>
                <span className="portal-sidebar-count">
                  {datedCalendarCount}
                </span>
              </button>
            </li>

            <li>
              <button
                type="button"
                className={`portal-sidebar-btn ${
                  activeTab === 'marketing-plan-2027' ? 'active' : ''
                }`}
                aria-current={
                  activeTab === 'marketing-plan-2027' ? 'page' : undefined
                }
                onClick={() => {
                  setActiveTab('marketing-plan-2027');
                  setSearchQuery('');
                }}
              >
                <span className="portal-sidebar-btn-left">
                  <Calendar size={17} />
                  <span>2027 Marketing Plan</span>
                </span>
                <span className="portal-sidebar-count">12 mo</span>
              </button>
            </li>

            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeTab;
              return (
                <li key={cat.id}>
                  <button
                    type="button"
                    className={`portal-sidebar-btn ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      setActiveTab(cat.id);
                      setStatusFilter('All');
                      setSearchQuery('');
                    }}
                  >
                    <span className="portal-sidebar-btn-left">
                      <Icon size={17} />
                      <span>{cat.label}</span>
                    </span>
                    <span className="portal-sidebar-count">
                      {countsByCategory[cat.id]}
                    </span>
                  </button>
                </li>
              );
            })}

            <li className="portal-sidebar-divider">
              <button
                type="button"
                className={`portal-sidebar-btn ${
                  activeTab === 'short-links' ? 'active' : ''
                }`}
                aria-current={activeTab === 'short-links' ? 'page' : undefined}
                onClick={() => {
                  setActiveTab('short-links');
                  setSearchQuery('');
                }}
              >
                <span className="portal-sidebar-btn-left">
                  <Link2 size={17} />
                  <span>Short Links (/go)</span>
                </span>
                <span className="portal-sidebar-count">
                  {shortLinks.length}
                </span>
              </button>
            </li>

            <li>
              <button
                type="button"
                className={`portal-sidebar-btn ${
                  activeTab === 'landing-pages' ? 'active' : ''
                }`}
                aria-current={
                  activeTab === 'landing-pages' ? 'page' : undefined
                }
                onClick={() => {
                  setActiveTab('landing-pages');
                  setSearchQuery('');
                }}
              >
                <span className="portal-sidebar-btn-left">
                  <LayoutTemplate size={17} />
                  <span>Landing pages</span>
                </span>
                <span className="portal-sidebar-count">
                  {PROPOSED_LANDING_PAGES_2027.length}
                </span>
              </button>
            </li>

            <li>
              <button
                type="button"
                className={`portal-sidebar-btn ${
                  activeTab === 'form-submissions' ? 'active' : ''
                }`}
                aria-current={
                  activeTab === 'form-submissions' ? 'page' : undefined
                }
                onClick={() => {
                  setActiveTab('form-submissions');
                  setSearchQuery('');
                }}
              >
                <span className="portal-sidebar-btn-left">
                  <Inbox size={17} />
                  <span>Form Submissions</span>
                </span>
                <span className="portal-sidebar-count">{leads.length}</span>
              </button>
            </li>
          </ul>

          <div className="portal-sidebar-note">
            <strong>Private &amp; Unlisted</strong>
            <p>
              Everything posted here stays behind login for Seth &amp; Jared —
              never indexed or shown publicly.
            </p>
          </div>
        </aside>

        <div className="portal-panel">
          {activeTab === 'form-submissions' ? (
            <AdminLeadsPanel
              leads={leads}
              emailStatus={leadEmailStatus}
              onDeleteLead={async (lead) => {
                const res = await fetch(
                  `${import.meta.env.BASE_URL}api/admin/leads/${lead.id}`,
                  {
                    method: 'DELETE',
                    credentials: 'include',
                  },
                );
                const data = await res.json().catch(() => ({}));
                if (res.ok && data?.ok) {
                  setLeads((prev) => prev.filter((item) => item.id !== lead.id));
                  flashBanner(`Deleted submission from ${lead.firstName}.`);
                }
              }}
            />
          ) : activeTab === 'marketing-calendar-2027' ? (
            <MarketingCalendar2027
              resources={items}
              onOpenResource={handleJumpToResource}
              onOpenMarketingPlan={() => setActiveTab('marketing-plan-2027')}
            />
          ) : activeTab === 'marketing-plan-2027' ? (
            <>
              <div className="portal-panel-head">
                <div>
                  <h2>2027 Seth Peter Clark Marketing Plan Overview</h2>
                  <p>
                    12-month campaign roadmap, operating guardrails, and
                    calendar hooks pulled from the master 2027 plan. All 104
                    dated social posts, 99 email blasts &amp; follow-ups, 12
                    complete newsletters, 16 docs, and 6 session proposals are
                    loaded in the sidebar tabs for review and approval.
                  </p>
                </div>
                <div className="portal-panel-head-actions">
                  <button
                    type="button"
                    className="portal-btn portal-btn--accent"
                    onClick={() => setActiveTab('marketing-calendar-2027')}
                  >
                    <CalendarDays size={16} />
                    View 2027 Calendar
                  </button>
                  <a
                    href={MARKETING_PLAN_2027_SHEET_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portal-btn"
                  >
                    Open Master 2027 Sheet
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>

              <div className="portal-cards-list" style={{ marginTop: 20 }}>
                {/* Guardrails */}
                <article className="portal-item-card">
                  <div className="portal-item-top">
                    <div className="portal-item-meta">
                      <span className="portal-status approved">Operating Rules</span>
                      <span className="portal-date-chip">
                        104 Social · 12 Newsletters · 92 Short Emails · 7 Welcome
                      </span>
                    </div>
                  </div>
                  <h3>Core 2027 Guardrails, Channel Rhythm &amp; Naming Rules</h3>
                  <div className="portal-plan-placeholder-grid">
                    {MARKETING_GUARDRAILS_2027.map((g) => (
                      <div key={g.title} className="portal-plan-card">
                        <strong>{g.title}</strong>
                        <p>{g.detail}</p>
                      </div>
                    ))}
                  </div>
                </article>

                {/* 12-Month Roadmap */}
                <article className="portal-item-card">
                  <div className="portal-item-top">
                    <div className="portal-item-meta">
                      <span className="portal-status scheduled">
                        12-Month Calendar
                      </span>
                      <span className="portal-date-chip">
                        Jan–Dec 2027 · Oldest to Newest
                      </span>
                    </div>
                  </div>
                  <h3>Monthly Campaign Roadmap</h3>
                  <div className="portal-roadmap-list">
                    {MARKETING_MONTHS_2027.map((m) => (
                      <div key={m.month} className="portal-roadmap-row">
                        <div className="portal-roadmap-head">
                          <strong>
                            {m.month} — {m.campaign}
                          </strong>
                          <span className="portal-date-chip">
                            Lead: {m.leadWork} · {m.socialThemes} social ·{' '}
                            {m.emailSlots} emails
                          </span>
                        </div>
                        <p className="portal-roadmap-obj">{m.objective}</p>
                        <div className="portal-roadmap-meta">
                          <span>Newsletter: {m.newsletterDate}</span>
                          {m.calendarHooks && (
                            <span>Hooks: {m.calendarHooks}</span>
                          )}
                          {m.assetIds && (
                            <span>Internal Assets: {m.assetIds}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>

                {/* 2027 Events */}
                <article className="portal-item-card">
                  <div className="portal-item-top">
                    <div className="portal-item-meta">
                      <span className="portal-status review">
                        Calendar Hooks &amp; Events
                      </span>
                      <span className="portal-date-chip">
                        {MARKETING_EVENTS_2027.length} tracked dates
                      </span>
                    </div>
                  </div>
                  <h3>2027 Key Dates, Anniversaries &amp; Regional Listings</h3>
                  <div className="portal-roadmap-list">
                    {MARKETING_EVENTS_2027.map((ev, idx) => (
                      <div
                        key={`${ev.startDate}-${ev.name}-${idx}`}
                        className="portal-roadmap-row"
                      >
                        <div className="portal-roadmap-head">
                          <strong>{ev.name}</strong>
                          <span className="portal-date-chip">
                            {ev.startDate}
                            {ev.endDate && ev.endDate !== ev.startDate
                              ? ` → ${ev.endDate}`
                              : ''}{' '}
                            · {ev.type}
                          </span>
                        </div>
                        <p className="portal-roadmap-obj">{ev.angle}</p>
                        <div className="portal-roadmap-meta">
                          <span>Scope: {ev.location}</span>
                          <span>Audience: {ev.audience}</span>
                          {ev.calendarUse && (
                            <span>Use: {ev.calendarUse}</span>
                          )}
                          {ev.sourceUrl && (
                            <a
                              href={ev.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="portal-inline-link"
                            >
                              Source ↗
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </>
          ) : activeTab === 'short-links' ? (
            <>
              <div className="portal-panel-head">
                <div>
                  <h2>Short Links (sethpeterclarkmusic.com/go)</h2>
                  <p>
                    Self-hosted SEF short links that redirect visitors to full
                    UTM-tracked listening pages while keeping social posts,
                    emails, and newsletters clean. Click counts update
                    automatically.
                  </p>
                </div>
                <button
                  type="button"
                  className="portal-btn"
                  onClick={openNewShortLinkModal}
                >
                  <Plus size={16} />
                  New Short Link
                </button>
              </div>

              <div className="portal-toolbar">
                <div className="portal-toolbar-row">
                  <label className="portal-search-wrap">
                    <Search size={16} aria-hidden="true" />
                    <input
                      type="search"
                      value={shortLinkSearch}
                      onChange={(e) => setShortLinkSearch(e.target.value)}
                      placeholder="Search by slug, label, or destination URL…"
                    />
                  </label>
                </div>

                <div className="portal-toolbar-bottom">
                  <div className="portal-status-tabs" role="tablist">
                    {['All', 'social', 'email', 'newsletter', 'general'].map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          role="tab"
                          aria-selected={shortLinkCatFilter === cat}
                          className={`portal-filter-pill ${
                            shortLinkCatFilter === cat ? 'active' : ''
                          }`}
                          onClick={() => setShortLinkCatFilter(cat)}
                        >
                          {cat === 'All'
                            ? 'All'
                            : cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </button>
                      ),
                    )}
                  </div>
                  <span className="portal-showing-count">
                    Showing {visibleShortLinks.length} of {shortLinks.length}
                  </span>
                </div>
              </div>

              <div className="portal-cards-list">
                {visibleShortLinks.length === 0 ? (
                  <div className="portal-empty">
                    <h3>No short links match this search</h3>
                    <p>
                      Clear your search filter or create a new /go short link.
                    </p>
                    <button
                      type="button"
                      className="portal-btn"
                      onClick={openNewShortLinkModal}
                    >
                      <Plus size={16} />
                      New Short Link
                    </button>
                  </div>
                ) : (
                  visibleShortLinks.map((link) => (
                    <article key={link.id} className="portal-item-card">
                      <div className="portal-item-top">
                        <div className="portal-item-meta">
                          <span className="portal-status scheduled">
                            /go/{link.slug}
                          </span>
                          <span className="portal-date-chip">
                            {link.category}
                          </span>
                          <span className="portal-author-chip">
                            {link.clicks}{' '}
                            {link.clicks === 1 ? 'click' : 'clicks'}
                          </span>
                        </div>
                        <div className="portal-item-actions">
                          <button
                            type="button"
                            className="portal-icon-btn"
                            onClick={() => void handleCopyShortUrl(link.slug)}
                          >
                            {copiedSlug === link.slug ? (
                              <>
                                <Check size={15} />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy size={15} />
                                Copy /go URL
                              </>
                            )}
                          </button>
                          <a
                            href={`${import.meta.env.BASE_URL}go/${link.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="portal-icon-btn"
                            style={{ textDecoration: 'none' }}
                          >
                            <ExternalLink size={15} />
                            Test
                          </a>
                          <button
                            type="button"
                            className="portal-icon-btn"
                            onClick={() => openEditShortLinkModal(link)}
                          >
                            <Pencil size={15} />
                            Edit
                          </button>
                          <button
                            type="button"
                            className="portal-icon-btn danger"
                            onClick={() => void handleDeleteShortLink(link)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>

                      <h3>
                        https://sethpeterclarkmusic.com/go/{link.slug}
                      </h3>
                      {link.label && (
                        <div className="portal-item-subtitle">{link.label}</div>
                      )}
                      <div
                        className="portal-muted"
                        style={{
                          fontSize: '0.8rem',
                          wordBreak: 'break-all',
                          marginTop: 6,
                        }}
                      >
                        Redirects to: {link.targetUrl}
                      </div>
                    </article>
                  ))
                )}
              </div>
            </>
          ) : activeTab === 'landing-pages' ? (
            <>
              <div className="portal-panel-head">
                <div>
                  <h2>Live Landing Pages, Thank-You Pages &amp; Offers</h2>
                  <p>
                    All 14 listener landing pages and thank-you pages are live on
                    the website. Click any button below to open the landing page,
                    preview its thank-you page directly without submitting the
                    form, or jump straight to its featured listening tracks. Keep
                    LP01–LP14 codes strictly internal.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a
                    href={`${import.meta.env.BASE_URL}resources`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portal-btn portal-btn--gold"
                  >
                    Open Public /resources Hub
                    <ExternalLink size={15} />
                  </a>
                  <a
                    href={MARKETING_PLAN_2027_SHEET_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portal-btn"
                  >
                    Open Master Sheet
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>

              <div className="portal-cards-list" style={{ marginTop: 20 }}>
                {PROPOSED_LANDING_PAGES_2027.map((lp) => {
                  const localPath = lp.proposedUrl.replace(
                    /^https?:\/\/[^/]+/,
                    '',
                  );
                  const localThankYouPath = lp.thankYouUrl.replace(
                    /^https?:\/\/[^/]+/,
                    '',
                  );
                  const basePrefix = import.meta.env.BASE_URL.replace(/\/$/, '');
                  const liveHref = `${basePrefix}${localPath}`;
                  const thankYouHref = `${basePrefix}${localThankYouPath}`;
                  const liveConfig = LANDING_PAGE_BY_PATH[localPath];

                  return (
                    <article key={lp.id} className="portal-item-card">
                      <div className="portal-item-top">
                        <div className="portal-item-meta">
                          <span className="portal-status draft">
                            Internal Code: {lp.id}
                          </span>
                          <span className="portal-status approved">
                            {lp.availability}
                          </span>
                          <span className="portal-date-chip">
                            Windows: {lp.campaignWindows}
                          </span>
                        </div>
                        <div className="portal-item-actions">
                          <a
                            href={liveHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="portal-icon-btn"
                            style={{
                              textDecoration: 'none',
                              background: '#2b102f',
                              color: '#ffffff',
                              borderColor: '#2b102f',
                            }}
                          >
                            <ExternalLink size={14} />
                            Open Landing Page
                          </a>
                          <a
                            href={thankYouHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="portal-icon-btn"
                            style={{ textDecoration: 'none' }}
                          >
                            <CheckCircle2 size={14} />
                            Preview Thank-You
                          </a>
                          <button
                            type="button"
                            className="portal-icon-btn"
                            onClick={() => {
                              void navigator.clipboard
                                ?.writeText(lp.proposedUrl)
                                .then(() =>
                                  flashBanner(`Copied ${lp.proposedUrl}`),
                                );
                            }}
                          >
                            <Copy size={14} />
                            Copy URL
                          </button>
                        </div>
                      </div>

                      <h3>
                        <a
                          href={liveHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: 'inherit',
                            textDecoration: 'none',
                          }}
                        >
                          {lp.title}
                        </a>
                      </h3>
                      <div className="portal-item-subtitle">
                        Audience: {lp.audience} · Headline: “{lp.headline}” ·
                        CTA: “{lp.cta}”
                      </div>

                      <div
                        style={{
                          display: 'grid',
                          gap: 10,
                          marginTop: 12,
                          padding: '12px 14px',
                          background: '#faf6f1',
                          border: '1px solid #eadfce',
                          borderRadius: 10,
                          fontSize: '0.88rem',
                        }}
                      >
                        <div>
                          <strong style={{ color: '#2b102f' }}>
                            Deliverable:{' '}
                          </strong>
                          <span>{lp.deliverable}</span>{' '}
                          <span
                            className="portal-status draft"
                            style={{
                              marginLeft: 6,
                              fontSize: '0.72rem',
                              verticalAlign: 'middle',
                            }}
                          >
                            Download file not uploaded yet
                          </span>
                        </div>
                        <div>
                          <strong style={{ color: '#2b102f' }}>Purpose: </strong>
                          <span>{lp.purpose}</span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 14,
                            fontSize: '0.82rem',
                          }}
                        >
                          <span>
                            <strong>Landing URL: </strong>
                            <a
                              href={liveHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="portal-inline-link"
                            >
                              {localPath} ↗
                            </a>
                          </span>
                          <span>
                            <strong>Thank-You URL: </strong>
                            <a
                              href={thankYouHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="portal-inline-link"
                            >
                              {localThankYouPath} ↗
                            </a>
                          </span>
                        </div>

                        {liveConfig && liveConfig.featuredTracks.length > 0 && (
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              gap: 8,
                              paddingTop: 6,
                              borderTop: '1px solid #eadfce',
                            }}
                          >
                            <strong
                              style={{
                                fontSize: '0.8rem',
                                color: '#2b102f',
                              }}
                            >
                              Featured Listening Links:
                            </strong>
                            {liveConfig.featuredTracks.map((tr) => (
                              <a
                                key={tr.href}
                                href={`${basePrefix}${tr.href}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="portal-icon-btn"
                                style={{
                                  textDecoration: 'none',
                                  padding: '4px 10px',
                                  fontSize: '0.78rem',
                                }}
                              >
                                <ExternalLink size={12} />
                                {tr.title}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="portal-panel-head">
                <div>
                  <h2>{activeCategoryMeta.label}</h2>
                  <p>{activeCategoryMeta.description}</p>
                </div>
                <button
                  type="button"
                  className="portal-btn"
                  onClick={() => openNewModal(activeCategory)}
                >
                  <Plus size={16} />
                  Add to {activeCategoryMeta.label}
                </button>
              </div>

              <div className="portal-toolbar">
                <div className="portal-toolbar-row">
                  <label className="portal-search-wrap">
                    <Search size={16} aria-hidden="true" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={`Search ${activeCategoryMeta.label.toLowerCase()} by title, date, or copy…`}
                    />
                  </label>

                  <label className="portal-sort-wrap">
                    <ArrowUpDown size={15} aria-hidden="true" />
                    <select
                      aria-label="Sort items"
                      value={sortOrder}
                      onChange={(e) =>
                        setSortOrder(e.target.value as SortOrder)
                      }
                    >
                      <option value="oldest">Oldest to Newest</option>
                      <option value="newest">Newest to Oldest</option>
                      <option value="updated">Recently Updated</option>
                    </select>
                  </label>
                </div>

                <div className="portal-toolbar-bottom">
                  <div className="portal-status-tabs" role="tablist">
                    {['All', ...STATUSES].map((st) => (
                      <button
                        key={st}
                        type="button"
                        role="tab"
                        aria-selected={statusFilter === st}
                        className={`portal-filter-pill ${
                          statusFilter === st ? 'active' : ''
                        }`}
                        onClick={() => setStatusFilter(st)}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <span className="portal-showing-count">
                    Showing {visibleItems.length} of{' '}
                    {countsByCategory[activeCategory]}
                  </span>
                </div>
              </div>

              <div className="portal-cards-list">
                {visibleItems.length === 0 ? (
                  <div className="portal-empty">
                    <h3>No items match this view</h3>
                    <p>
                      Try clearing your search or status filter, or create a new
                      item in {activeCategoryMeta.label}.
                    </p>
                    <button
                      type="button"
                      className="portal-btn"
                      onClick={() => openNewModal(activeCategory)}
                    >
                      <Plus size={16} />
                      Add New Item
                    </button>
                  </div>
                ) : (
                  visibleItems.map((item) => (
                    <article
                      key={item.id}
                      id={`portal-item-${item.id}`}
                      className={`portal-item-card ${
                        highlightedResourceId === item.id ? 'is-highlighted' : ''
                      }`}
                    >
                      <div className="portal-item-top">
                        <div className="portal-item-meta">
                          <span className={statusClass(item.status)}>
                            {item.status}
                          </span>
                          {item.scheduledDate && (
                            <span className="portal-date-chip">
                              <Calendar size={14} />
                              Target: {item.scheduledDate}
                            </span>
                          )}
                          <span className="portal-author-chip">
                            Posted by {item.authorName}
                          </span>
                        </div>

                        <div className="portal-item-actions">
                          <button
                            type="button"
                            className="portal-icon-btn"
                            title="Copy text"
                            onClick={() => void handleCopyText(item)}
                          >
                            {copiedId === item.id ? (
                              <>
                                <Check size={15} />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy size={15} />
                                Copy
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            className="portal-icon-btn"
                            title="Edit item"
                            onClick={() => openEditModal(item)}
                          >
                            <Pencil size={15} />
                            Edit
                          </button>
                          <button
                            type="button"
                            className="portal-icon-btn danger"
                            title="Delete item"
                            disabled={busyId === item.id}
                            onClick={() => void handleDelete(item)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>

                      <h3>{item.title}</h3>
                      {item.subtitle && (
                        <div className="portal-item-subtitle">{item.subtitle}</div>
                      )}

                      {item.body && (
                        <div className="portal-item-body">{item.body}</div>
                      )}

                      {item.linkUrl && (
                        <div className="portal-item-link-row">
                          <a
                            href={item.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="portal-resource-link"
                          >
                            <ExternalLink size={15} />
                            {item.linkLabel || item.linkUrl}
                          </a>
                        </div>
                      )}

                      <div className="portal-review-bar">
                        <div className="portal-review-notes">
                          <MessageSquare size={15} />
                          <div>
                            <strong>Review Notes:</strong>{' '}
                            {item.reviewNotes ? (
                              <span>{item.reviewNotes}</span>
                            ) : (
                              <span className="portal-muted">No notes yet.</span>
                            )}
                          </div>
                        </div>

                        <div className="portal-quick-review">
                          {item.status !== 'Approved' && (
                            <button
                              type="button"
                              className="portal-quick-btn approve"
                              disabled={busyId === item.id}
                              onClick={() =>
                                void handleQuickUpdate(
                                  item,
                                  { status: 'Approved' },
                                  `Marked "${item.title}" as Approved.`,
                                )
                              }
                            >
                              <Check size={14} />
                              Approve
                            </button>
                          )}
                          {item.status !== 'Needs Revision' && (
                            <button
                              type="button"
                              className="portal-quick-btn"
                              disabled={busyId === item.id}
                              onClick={() =>
                                void handleQuickUpdate(
                                  item,
                                  { status: 'Needs Revision' },
                                  `Marked "${item.title}" as Needs Revision.`,
                                )
                              }
                            >
                              Needs Revision
                            </button>
                          )}
                          <button
                            type="button"
                            className="portal-quick-btn"
                            onClick={() => {
                              setNoteEditId(
                                noteEditId === item.id ? null : item.id,
                              );
                              setNoteDraft(item.reviewNotes || '');
                            }}
                          >
                            {noteEditId === item.id
                              ? 'Cancel Note'
                              : 'Add / Edit Note'}
                          </button>
                        </div>
                      </div>

                      {noteEditId === item.id && (
                        <div className="portal-note-editor">
                          <textarea
                            rows={2}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            placeholder="Leave feedback or revision notes for this item…"
                          />
                          <button
                            type="button"
                            className="portal-btn"
                            disabled={busyId === item.id}
                            onClick={() =>
                              void handleQuickUpdate(
                                item,
                                { reviewNotes: noteDraft.trim() },
                                'Saved review note.',
                              )
                            }
                          >
                            Save Note
                          </button>
                        </div>
                      )}
                    </article>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Add / Edit Item Modal */}
      {editorOpen && (
        <div
          className="portal-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={draft.id ? 'Edit portal item' : 'Add portal item'}
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditorOpen(false);
          }}
        >
          <div className="portal-modal">
            <div className="portal-modal-head">
              <h2>{draft.id ? 'Edit Portal Item' : 'Add New Portal Item'}</h2>
              <button
                type="button"
                className="portal-icon-btn"
                aria-label="Close"
                onClick={() => setEditorOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="portal-modal-form" onSubmit={handleSaveDraft}>
              <div className="portal-form-grid">
                <label className="portal-field">
                  <span>Section / Category *</span>
                  <select
                    value={draft.category}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        category: e.target.value as CategoryId,
                      }))
                    }
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="portal-field">
                  <span>Status</span>
                  <select
                    value={draft.status}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        status: e.target.value as ResourceStatus,
                      }))
                    }
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="portal-field">
                <span>Title *</span>
                <input
                  type="text"
                  required
                  value={draft.title}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, title: e.target.value }))
                  }
                  placeholder="e.g. Two paths, and a place to begin"
                />
              </label>

              <div className="portal-form-grid">
                <label className="portal-field">
                  <span>Subtitle / Platform / Subject</span>
                  <input
                    type="text"
                    value={draft.subtitle}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, subtitle: e.target.value }))
                    }
                    placeholder={
                      CATEGORIES.find((c) => c.id === draft.category)
                        ?.subtitlePlaceholder || ''
                    }
                  />
                </label>

                <label className="portal-field">
                  <span>Target / Scheduled Date</span>
                  <input
                    type="text"
                    value={draft.scheduledDate}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, scheduledDate: e.target.value }))
                    }
                    placeholder="YYYY-MM-DD (e.g. 2027-01-05)"
                  />
                </label>
              </div>

              <label className="portal-field">
                <span>Post Copy / Notes / Body</span>
                <textarea
                  rows={8}
                  value={draft.body}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, body: e.target.value }))
                  }
                  placeholder="Paste the draft post copy, email text, or internal description…"
                />
              </label>

              <div className="portal-form-grid">
                <label className="portal-field">
                  <span>External Link URL (optional)</span>
                  <input
                    type="text"
                    inputMode="url"
                    value={draft.linkUrl}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, linkUrl: e.target.value }))
                    }
                    placeholder="https://sethpeterclarkmusic.com/..."
                  />
                </label>

                <label className="portal-field">
                  <span>Link Button Label (optional)</span>
                  <input
                    type="text"
                    value={draft.linkLabel}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, linkLabel: e.target.value }))
                    }
                    placeholder="e.g. Hear the full piece"
                  />
                </label>
              </div>

              <label className="portal-field">
                <span>Review Notes (optional)</span>
                <textarea
                  rows={2}
                  value={draft.reviewNotes}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, reviewNotes: e.target.value }))
                  }
                  placeholder="Feedback, questions, or revision requests…"
                />
              </label>

              {editorError && (
                <div className="portal-error" role="alert">
                  {editorError}
                </div>
              )}

              <div className="portal-modal-actions">
                <button
                  type="button"
                  className="portal-outline-btn portal-outline-btn--light"
                  onClick={() => setEditorOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="portal-btn"
                  disabled={editorSaving}
                >
                  {editorSaving
                    ? 'Saving…'
                    : draft.id
                      ? 'Save Changes'
                      : 'Add to Portal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Short Link Modal */}
      {slModalOpen && (
        <div
          className="portal-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={slDraft.id ? 'Edit short link' : 'Create short link'}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSlModalOpen(false);
          }}
        >
          <div className="portal-modal portal-modal--sm">
            <div className="portal-modal-head">
              <h2>{slDraft.id ? 'Edit Short Link' : 'New Short Link'}</h2>
              <button
                type="button"
                className="portal-icon-btn"
                aria-label="Close"
                onClick={() => setSlModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="portal-modal-form" onSubmit={handleSaveShortLink}>
              <label className="portal-field">
                <span>Short Slug (after /go/) *</span>
                <input
                  type="text"
                  required
                  value={slDraft.slug}
                  onChange={(e) =>
                    setSlDraft((d) => ({ ...d, slug: e.target.value }))
                  }
                  placeholder="e.g. pet-tiger"
                />
              </label>

              <label className="portal-field">
                <span>Destination URL (with tracking params) *</span>
                <input
                  type="text"
                  inputMode="url"
                  required
                  value={slDraft.targetUrl}
                  onChange={(e) =>
                    setSlDraft((d) => ({ ...d, targetUrl: e.target.value }))
                  }
                  placeholder="https://sethpeterclarkmusic.com/albums/..."
                />
              </label>

              <div className="portal-form-grid">
                <label className="portal-field">
                  <span>Label / Description</span>
                  <input
                    type="text"
                    value={slDraft.label}
                    onChange={(e) =>
                      setSlDraft((d) => ({ ...d, label: e.target.value }))
                    }
                    placeholder="e.g. Pet Tiger · Facebook"
                  />
                </label>

                <label className="portal-field">
                  <span>Category</span>
                  <select
                    value={slDraft.category}
                    onChange={(e) =>
                      setSlDraft((d) => ({
                        ...d,
                        category: e.target.value as ShortLinkCategory,
                      }))
                    }
                  >
                    <option value="social">Social</option>
                    <option value="email">Email</option>
                    <option value="newsletter">Newsletter</option>
                    <option value="general">General</option>
                  </select>
                </label>
              </div>

              {slError && (
                <div className="portal-error" role="alert">
                  {slError}
                </div>
              )}

              <div className="portal-modal-actions">
                <button
                  type="button"
                  className="portal-outline-btn portal-outline-btn--light"
                  onClick={() => setSlModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="portal-btn"
                  disabled={slSaving}
                >
                  {slSaving
                    ? 'Saving…'
                    : slDraft.id
                      ? 'Save Short Link'
                      : 'Create Short Link'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {pwOpen && (
        <div
          className="portal-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Change password"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPwOpen(false);
          }}
        >
          <div className="portal-modal portal-modal--sm">
            <div className="portal-modal-head">
              <h2>Change Password</h2>
              <button
                type="button"
                className="portal-icon-btn"
                aria-label="Close"
                onClick={() => setPwOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="portal-modal-form" onSubmit={handleChangePassword}>
              <label className="portal-field">
                <span>Current Password</span>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </label>

              <label className="portal-field">
                <span>New Password (8+ characters)</span>
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </label>

              <label className="portal-field">
                <span>Confirm New Password</span>
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </label>

              {pwError && (
                <div className="portal-error" role="alert">
                  {pwError}
                </div>
              )}

              <div className="portal-modal-actions">
                <button
                  type="button"
                  className="portal-outline-btn portal-outline-btn--light"
                  onClick={() => setPwOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="portal-btn" disabled={pwSaving}>
                  {pwSaving ? 'Updating…' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
