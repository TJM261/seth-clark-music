import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'wouter';
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileCheck2,
  FileText,
  KeyRound,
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
import '../styles/admin.css';

type CategoryId =
  | 'social-media-posts'
  | 'email-blasts'
  | 'newsletters'
  | 'docs-for-review'
  | 'content-for-review';

type SidebarTabId = CategoryId | 'marketing-plan-2027';

type ResourceStatus =
  | 'Draft'
  | 'Ready for Review'
  | 'Needs Revision'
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
      'Upcoming YouTube, Instagram, Facebook, and Spotify promotional posts queued for review and scheduling.',
    subtitlePlaceholder: 'e.g. Instagram · Promethean Conception Clip',
    icon: Share2,
  },
  {
    id: 'email-blasts',
    label: 'Email blasts',
    description:
      'Release announcements, show invitations, and targeted listener email campaigns.',
    subtitlePlaceholder: 'e.g. Subject: New Video Release This Friday',
    icon: Mail,
  },
  {
    id: 'newsletters',
    label: 'Newsletters',
    description:
      'Monthly and seasonal Seth Peter Clark Music newsletters planned across the year.',
    subtitlePlaceholder: 'e.g. Issue #01 · Q1 2027 Newsletter',
    icon: Newspaper,
  },
  {
    id: 'docs-for-review',
    label: 'Docs for review',
    description:
      'Press kits, one-sheets, licensing docs, and internal PDFs kept private for team sign-off.',
    subtitlePlaceholder: 'e.g. Press Kit · 2027 One-Sheet PDF',
    icon: FileText,
  },
  {
    id: 'content-for-review',
    label: 'Content for review',
    description:
      'Draft track stories, website copy, press releases, and talking points awaiting feedback.',
    subtitlePlaceholder: 'e.g. Website Copy · Gallery Notes',
    icon: FileCheck2,
  },
];

const STATUSES: ResourceStatus[] = [
  'Draft',
  'Ready for Review',
  'Needs Revision',
  'Approved',
  'Scheduled',
];

function statusClass(status: string): string {
  switch (status) {
    case 'Approved':
      return 'ad-status approved';
    case 'Scheduled':
      return 'ad-status scheduled';
    case 'Needs Revision':
      return 'ad-status revision';
    case 'Ready for Review':
      return 'ad-status review';
    default:
      return 'ad-status draft';
  }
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

  const activeCategory: CategoryId =
    activeTab === 'marketing-plan-2027' ? 'social-media-posts' : activeTab;

  const [statusFilter, setStatusFilter] = useState<string>('All');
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

      const res = await fetch(
        `${import.meta.env.BASE_URL}api/admin/resources`,
        { credentials: 'include' },
      );
      if (res.status === 401) {
        setLocation('/admin/login');
        return;
      }
      const data = await res.json();
      if (data?.ok && Array.isArray(data.items)) {
        setItems(data.items);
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
    return items.filter((item) => {
      if (item.category !== activeCategory) return false;
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.reviewNotes.toLowerCase().includes(q)
      );
    });
  }, [items, activeCategory, statusFilter, searchQuery]);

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
      title: item.title,
      subtitle: item.subtitle,
      status: item.status,
      scheduledDate: item.scheduledDate,
      body: item.body,
      linkUrl: item.linkUrl,
      linkLabel: item.linkLabel,
      reviewNotes: item.reviewNotes,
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
        <section className="ad-loading-section">
          <div className="ad-loading-card">
            <span className="ad-kicker ad-kicker--dark">Private Portal</span>
            <h1>Verifying session…</h1>
            <p>Loading your Seth Peter Clark Music marketing workspace.</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div id="scm-admin-root">
      <div className="ad-topbar">
        <div className="ad-topbar-inner">
          <div>
            <span className="ad-kicker">Private Marketing Portal</span>
            <h1>Seth Peter Clark · Resources &amp; Review Hub</h1>
          </div>
          <div className="ad-topbar-actions">
            <div className="ad-user-pill">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </div>
            <button
              type="button"
              className="ad-btn ad-btn--gold"
              onClick={() => openNewModal()}
            >
              <Plus size={17} />
              Add Item
            </button>
            <button
              type="button"
              className="ad-outline-btn"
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
              className="ad-outline-btn"
              onClick={handleSignOut}
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {feedbackBanner && (
        <div className="ad-toast" role="status">
          <CheckCircle2 size={17} />
          <span>{feedbackBanner}</span>
        </div>
      )}

      <div className="ad-workspace">
        <aside
          className="ad-sidebar"
          aria-label="Marketing resource categories"
        >
          <div className="ad-sidebar-heading">Marketing Library</div>
          <ul className="ad-sidebar-list">
            <li>
              <button
                type="button"
                className={`ad-sidebar-btn ${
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
                <span className="ad-sidebar-btn-left">
                  <Calendar size={17} />
                  <span>2027 Marketing Plan</span>
                </span>
                <span className="ad-sidebar-count">Ready</span>
              </button>
            </li>

            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeTab;
              return (
                <li key={cat.id}>
                  <button
                    type="button"
                    className={`ad-sidebar-btn ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      setActiveTab(cat.id);
                      setStatusFilter('All');
                      setSearchQuery('');
                    }}
                  >
                    <span className="ad-sidebar-btn-left">
                      <Icon size={17} />
                      <span>{cat.label}</span>
                    </span>
                    <span className="ad-sidebar-count">
                      {countsByCategory[cat.id]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="ad-sidebar-note">
            <strong>Private &amp; Unlisted</strong>
            <p>
              Everything posted here stays behind login for Seth &amp; Jared —
              never indexed or shown publicly.
            </p>
          </div>
        </aside>

        <div className="ad-panel">
          {activeTab === 'marketing-plan-2027' ? (
            <>
              <div className="ad-panel-head">
                <div>
                  <h2>2027 Marketing Plan Overview</h2>
                  <p>
                    This section is ready for Seth Peter Clark’s 2027 marketing
                    plan, monthly campaign roadmap, and master spreadsheet link.
                    Use the sidebar tabs to post and review individual social
                    posts, email blasts, newsletters, and documents right away.
                  </p>
                </div>
                <button
                  type="button"
                  className="ad-btn"
                  onClick={() => openNewModal('social-media-posts')}
                >
                  <Plus size={16} />
                  Post First Resource
                </button>
              </div>

              <div className="ad-empty" style={{ marginTop: 22 }}>
                <h3>Ready for your 2027 Marketing Plan</h3>
                <p>
                  Once your 2027 plan is finalized, we can load the 12-month
                  calendar, key release dates, guardrails, and master sheet link
                  directly into this overview tab.
                </p>
                <div className="ad-plan-placeholder-grid">
                  <div className="ad-plan-card">
                    <strong>Monthly Campaign Roadmap</strong>
                    <p>
                      Track monthly themes, release hooks, social post targets,
                      and email dates across all 12 months.
                    </p>
                  </div>
                  <div className="ad-plan-card">
                    <strong>Review &amp; Approval Queue</strong>
                    <p>
                      Draft social posts, newsletters, email blasts, and docs
                      with one-click Approve, Needs Revision, and inline notes.
                    </p>
                  </div>
                  <div className="ad-plan-card">
                    <strong>Shared Links &amp; Assets</strong>
                    <p>
                      Attach Google Docs, Sheets, Drive folders, YouTube links,
                      or press assets to any item in the library.
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="ad-panel-head">
                <div>
                  <h2>{activeCategoryMeta.label}</h2>
                  <p>{activeCategoryMeta.description}</p>
                </div>
                <button
                  type="button"
                  className="ad-btn"
                  onClick={() => openNewModal(activeCategory)}
                >
                  <Plus size={16} />
                  Add to {activeCategoryMeta.label}
                </button>
              </div>

              <div className="ad-toolbar">
                <label className="ad-search-wrap">
                  <Search size={16} aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${activeCategoryMeta.label.toLowerCase()}…`}
                  />
                </label>

                <div className="ad-status-tabs" role="tablist">
                  {['All', ...STATUSES].map((st) => (
                    <button
                      key={st}
                      type="button"
                      role="tab"
                      aria-selected={statusFilter === st}
                      className={`ad-filter-pill ${
                        statusFilter === st ? 'active' : ''
                      }`}
                      onClick={() => setStatusFilter(st)}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="ad-cards-list">
                {visibleItems.length === 0 ? (
                  <div className="ad-empty">
                    <h3>No items in {activeCategoryMeta.label} yet</h3>
                    <p>
                      Add a draft, paste copy, or attach a link so Seth and
                      Jared can review and approve it here.
                    </p>
                    <button
                      type="button"
                      className="ad-btn"
                      onClick={() => openNewModal(activeCategory)}
                    >
                      <Plus size={16} />
                      Create First Item
                    </button>
                  </div>
                ) : (
                  visibleItems.map((item) => (
                    <article key={item.id} className="ad-item-card">
                      <div className="ad-item-top">
                        <div className="ad-item-meta">
                          <span className={statusClass(item.status)}>
                            {item.status}
                          </span>
                          {item.scheduledDate && (
                            <span className="ad-date-chip">
                              <Calendar size={14} />
                              Target: {item.scheduledDate}
                            </span>
                          )}
                          <span className="ad-author-chip">
                            Posted by {item.authorName}
                          </span>
                        </div>

                        <div className="ad-item-actions">
                          <button
                            type="button"
                            className="ad-icon-btn"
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
                            className="ad-icon-btn"
                            title="Edit item"
                            onClick={() => openEditModal(item)}
                          >
                            <Pencil size={15} />
                            Edit
                          </button>
                          <button
                            type="button"
                            className="ad-icon-btn danger"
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
                        <div className="ad-item-subtitle">{item.subtitle}</div>
                      )}

                      {item.body && (
                        <div className="ad-item-body">{item.body}</div>
                      )}

                      {item.linkUrl && (
                        <div className="ad-item-link-row">
                          <a
                            href={item.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ad-resource-link"
                          >
                            <ExternalLink size={15} />
                            {item.linkLabel || item.linkUrl}
                          </a>
                        </div>
                      )}

                      <div className="ad-review-bar">
                        <div className="ad-review-notes">
                          <MessageSquare size={15} />
                          <div>
                            <strong>Review Notes:</strong>{' '}
                            {item.reviewNotes ? (
                              <span>{item.reviewNotes}</span>
                            ) : (
                              <span className="ad-muted">No notes yet.</span>
                            )}
                          </div>
                        </div>

                        <div className="ad-quick-review">
                          {item.status !== 'Approved' && (
                            <button
                              type="button"
                              className="ad-quick-btn approve"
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
                              className="ad-quick-btn"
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
                            className="ad-quick-btn"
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
                        <div className="ad-note-editor">
                          <textarea
                            rows={2}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            placeholder="Leave feedback or revision notes for this item…"
                          />
                          <button
                            type="button"
                            className="ad-btn"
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
          className="ad-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={draft.id ? 'Edit portal item' : 'Add portal item'}
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditorOpen(false);
          }}
        >
          <div className="ad-modal">
            <div className="ad-modal-head">
              <h2>{draft.id ? 'Edit Portal Item' : 'Add New Portal Item'}</h2>
              <button
                type="button"
                className="ad-icon-btn"
                aria-label="Close"
                onClick={() => setEditorOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="ad-modal-form" onSubmit={handleSaveDraft}>
              <div className="ad-form-grid">
                <label className="ad-field">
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

                <label className="ad-field">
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

              <label className="ad-field">
                <span>Title *</span>
                <input
                  type="text"
                  required
                  value={draft.title}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, title: e.target.value }))
                  }
                  placeholder="e.g. Q1 Newsletter — Promethean Conception Stories"
                />
              </label>

              <div className="ad-form-grid">
                <label className="ad-field">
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

                <label className="ad-field">
                  <span>Target / Scheduled Date</span>
                  <input
                    type="text"
                    value={draft.scheduledDate}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, scheduledDate: e.target.value }))
                    }
                    placeholder="e.g. 2027-01-15 or Mid-January"
                  />
                </label>
              </div>

              <label className="ad-field">
                <span>Post Copy / Notes / Body</span>
                <textarea
                  rows={6}
                  value={draft.body}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, body: e.target.value }))
                  }
                  placeholder="Paste the draft post copy, email text, or internal description…"
                />
              </label>

              <div className="ad-form-grid">
                <label className="ad-field">
                  <span>External Link URL (optional)</span>
                  <input
                    type="url"
                    value={draft.linkUrl}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, linkUrl: e.target.value }))
                    }
                    placeholder="https://docs.google.com/..."
                  />
                </label>

                <label className="ad-field">
                  <span>Link Button Label (optional)</span>
                  <input
                    type="text"
                    value={draft.linkLabel}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, linkLabel: e.target.value }))
                    }
                    placeholder="e.g. Open Google Doc"
                  />
                </label>
              </div>

              <label className="ad-field">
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
                <div className="ad-error" role="alert">
                  {editorError}
                </div>
              )}

              <div className="ad-modal-actions">
                <button
                  type="button"
                  className="ad-outline-btn ad-outline-btn--light"
                  onClick={() => setEditorOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="ad-btn"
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

      {/* Change Password Modal */}
      {pwOpen && (
        <div
          className="ad-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Change password"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPwOpen(false);
          }}
        >
          <div className="ad-modal ad-modal--sm">
            <div className="ad-modal-head">
              <h2>Change Password</h2>
              <button
                type="button"
                className="ad-icon-btn"
                aria-label="Close"
                onClick={() => setPwOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="ad-modal-form" onSubmit={handleChangePassword}>
              <label className="ad-field">
                <span>Current Password</span>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </label>

              <label className="ad-field">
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

              <label className="ad-field">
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
                <div className="ad-error" role="alert">
                  {pwError}
                </div>
              )}

              <div className="ad-modal-actions">
                <button
                  type="button"
                  className="ad-outline-btn ad-outline-btn--light"
                  onClick={() => setPwOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="ad-btn" disabled={pwSaving}>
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
