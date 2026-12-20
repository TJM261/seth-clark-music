import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Inbox,
  Mail,
  Search,
  Trash2,
} from 'lucide-react';

export interface AdminLeadRecord {
  id: number;
  pageId: string;
  slug: string;
  pageTitle: string;
  emailSubject: string;
  firstName: string;
  email: string;
  marketingOptIn: string;
  fieldsJson: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  referrer: string;
  createdAt: string;
}

export interface LeadEmailStatus {
  smtpConfigured: boolean;
  provider?: 'resend' | 'smtp' | 'gmail-connector' | 'none';
  recipientEmail: string;
  senderEmail?: string;
}

interface AdminLeadsPanelProps {
  leads: AdminLeadRecord[];
  emailStatus: LeadEmailStatus;
  onDeleteLead: (lead: AdminLeadRecord) => Promise<void>;
}

type LeadSort = 'newest' | 'oldest' | 'page' | 'name';
type OptInFilter = 'all' | 'opted-in' | 'not-opted-in';

function formatLeadTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(date);
}

function parseFields(json: string): Record<string, string> {
  try {
    const parsed = JSON.parse(json);
    if (parsed && typeof parsed === 'object') return parsed as Record<string, string>;
  } catch {
    // ignore malformed JSON
  }
  return {};
}

function isOptedIn(value: string): boolean {
  return value.toLowerCase().startsWith('yes');
}

function formatFieldLabel(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase());
}

function csvCell(value: string): string {
  const safe = String(value ?? '').replace(/"/g, '""');
  return `"${safe}"`;
}

export default function AdminLeadsPanel({
  leads,
  emailStatus,
  onDeleteLead,
}: AdminLeadsPanelProps) {
  const [search, setSearch] = useState('');
  const [pageFilter, setPageFilter] = useState('all');
  const [optInFilter, setOptInFilter] = useState<OptInFilter>('all');
  const [sortBy, setSortBy] = useState<LeadSort>('newest');
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const pageOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const lead of leads) {
      if (!map.has(lead.slug)) {
        map.set(lead.slug, `${lead.pageTitle} (${lead.pageId})`);
      }
    }
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, [leads]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = leads.filter((lead) => {
      if (pageFilter !== 'all' && lead.slug !== pageFilter) return false;
      if (optInFilter === 'opted-in' && !isOptedIn(lead.marketingOptIn)) return false;
      if (optInFilter === 'not-opted-in' && isOptedIn(lead.marketingOptIn)) return false;
      if (!q) return true;
      return (
        lead.firstName.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.pageTitle.toLowerCase().includes(q) ||
        lead.slug.toLowerCase().includes(q) ||
        lead.fieldsJson.toLowerCase().includes(q) ||
        lead.utmSource.toLowerCase().includes(q) ||
        lead.utmCampaign.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === 'page') {
        return a.pageTitle.localeCompare(b.pageTitle) ||
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'name') {
        return a.firstName.localeCompare(b.firstName);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [leads, search, pageFilter, optInFilter, sortBy]);

  const stats = useMemo(() => {
    const uniqueEmails = new Set(leads.map((l) => l.email.toLowerCase())).size;
    const optedInCount = leads.filter((l) => isOptedIn(l.marketingOptIn)).length;
    const contactCount = leads.filter((l) => l.slug === 'contact').length;
    return { total: leads.length, uniqueEmails, optedInCount, contactCount };
  }, [leads]);

  function handleExportCsv() {
    const headers = [
      'ID',
      'Submitted (ET)',
      'Name',
      'Email',
      'Page ID',
      'Source Page',
      'Page URL',
      'Marketing Opt-In',
      'Answers',
      'UTM Source',
      'UTM Medium',
      'UTM Campaign',
      'Referrer',
    ];
    const rows = filtered.map((lead) => {
      const parsed = parseFields(lead.fieldsJson);
      const answersText = Object.entries(parsed)
        .filter(([, v]) => v && String(v).trim().length > 0)
        .map(([k, v]) => `${formatFieldLabel(k)}: ${v}`)
        .join(' | ');
      return [
        String(lead.id),
        formatLeadTimestamp(lead.createdAt),
        lead.firstName,
        lead.email,
        lead.pageId,
        lead.pageTitle,
        `https://sethpeterclarkmusic.com/${lead.slug}`,
        lead.marketingOptIn,
        answersText,
        lead.utmSource,
        lead.utmMedium,
        lead.utmCampaign,
        lead.referrer,
      ]
        .map(csvCell)
        .join(',');
    });

    const csv = [headers.map(csvCell).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seth-clark-form-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="portal-panel-header">
        <div>
          <span className="portal-panel-eyebrow">Lead Capture &amp; Inquiries</span>
          <h1>Form Submissions</h1>
          <p>
            Every submission from all 18 landing pages and the Contact page is saved here automatically with exact timestamps, source page, opt-in status, and UTM attribution.
          </p>
        </div>
        <button
          type="button"
          className="portal-btn portal-btn-primary"
          onClick={handleExportCsv}
          disabled={filtered.length === 0}
        >
          <Download size={16} />
          <span>Export CSV ({filtered.length})</span>
        </button>
      </div>

      {/* Email notification status banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '14px 18px',
          borderRadius: 12,
          marginBottom: 20,
          background: emailStatus.smtpConfigured ? '#ecfdf5' : '#fef3c7',
          border: emailStatus.smtpConfigured
            ? '1px solid #a7f3d0'
            : '1px solid #fcd34d',
          color: emailStatus.smtpConfigured ? '#065f46' : '#92400e',
          fontSize: '0.88rem',
          lineHeight: 1.5,
        }}
      >
        {emailStatus.smtpConfigured ? (
          <>
            <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
            <div>
              <strong>Email notifications active:</strong> Every form submission is saved here AND emailed to{' '}
              <strong>{emailStatus.recipientEmail}</strong>
              {emailStatus.provider === 'resend' && emailStatus.senderEmail
                ? ` (via Resend from ${emailStatus.senderEmail})`
                : emailStatus.provider === 'gmail-connector' && emailStatus.senderEmail
                  ? ` (sent via connected Gmail: ${emailStatus.senderEmail})`
                  : emailStatus.provider === 'smtp'
                    ? ' (via SMTP)'
                    : ''}
              .
            </div>
          </>
        ) : (
          <>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <div>
              <strong>Database logging active · Email notifications not yet configured:</strong> Submissions are saved here in PostgreSQL. Add{' '}
              <code>SMTP_USER</code>, <code>SMTP_PASS</code>, and <code>CONTACT_TO_EMAIL</code> in Replit Secrets to also receive instant email alerts.
            </div>
          </>
        )}
      </div>

      {/* Summary metrics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div className="portal-card" style={{ padding: '14px 18px', marginBottom: 0 }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6b5a70' }}>
            Total Submissions
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#230c28', marginTop: 4 }}>
            {stats.total}
          </div>
        </div>
        <div className="portal-card" style={{ padding: '14px 18px', marginBottom: 0 }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6b5a70' }}>
            Unique Contacts
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#230c28', marginTop: 4 }}>
            {stats.uniqueEmails}
          </div>
        </div>
        <div className="portal-card" style={{ padding: '14px 18px', marginBottom: 0 }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6b5a70' }}>
            Newsletter Opt-Ins
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#065f46', marginTop: 4 }}>
            {stats.optedInCount}
          </div>
        </div>
        <div className="portal-card" style={{ padding: '14px 18px', marginBottom: 0 }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6b5a70' }}>
            Contact Page Inquiries
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#230c28', marginTop: 4 }}>
            {stats.contactCount}
          </div>
        </div>
      </div>

      {/* Filter & Sort toolbar */}
      <div className="portal-toolbar" style={{ flexWrap: 'wrap', gap: 10 }}>
        <div className="portal-search" style={{ flex: '1 1 220px' }}>
          <Search size={16} />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, page, or answers…"
          />
        </div>

        <select
          className="portal-select"
          value={pageFilter}
          onChange={(e) => setPageFilter(e.target.value)}
          aria-label="Filter by source page"
        >
          <option value="all">All Source Pages ({leads.length})</option>
          {pageOptions.map(([slug, label]) => (
            <option key={slug} value={slug}>
              {label}
            </option>
          ))}
        </select>

        <select
          className="portal-select"
          value={optInFilter}
          onChange={(e) => setOptInFilter(e.target.value as OptInFilter)}
          aria-label="Filter by newsletter opt-in"
        >
          <option value="all">All Opt-In Statuses</option>
          <option value="opted-in">Opted In for Updates</option>
          <option value="not-opted-in">Not Opted In</option>
        </select>

        <select
          className="portal-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as LeadSort)}
          aria-label="Sort submissions"
        >
          <option value="newest">Sort: Newest First</option>
          <option value="oldest">Sort: Oldest First</option>
          <option value="page">Sort: Source Page (A–Z)</option>
          <option value="name">Sort: Name (A–Z)</option>
        </select>
      </div>

      {/* Submissions list */}
      {filtered.length === 0 ? (
        <div className="portal-empty">
          <Inbox size={32} style={{ margin: '0 auto 10px', opacity: 0.5 }} />
          <h3>No form submissions match your filters</h3>
          <p>
            {leads.length === 0
              ? 'As soon as a visitor submits any landing page form or the Contact page, their details will appear here immediately.'
              : 'Try clearing your search or changing the page/opt-in filter above.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 14 }}>
          {filtered.map((lead) => {
            const fields = parseFields(lead.fieldsJson);
            const fieldEntries = Object.entries(fields).filter(
              ([, v]) => v && String(v).trim().length > 0,
            );
            const optedIn = isOptedIn(lead.marketingOptIn);
            const hasUtm = Boolean(lead.utmSource || lead.utmMedium || lead.utmCampaign);

            return (
              <article key={lead.id} className="portal-card" style={{ marginBottom: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 12,
                    marginBottom: 12,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span className="portal-status completed" style={{ fontSize: '0.7rem' }}>
                        {lead.pageId} · {lead.pageTitle}
                      </span>
                      <span
                        className={`portal-status ${optedIn ? 'approved' : 'draft'}`}
                        style={{ fontSize: '0.7rem' }}
                      >
                        {optedIn ? 'Opted In' : 'No Newsletter Opt-In'}
                      </span>
                    </div>
                    <h3 style={{ margin: '4px 0 2px', fontSize: '1.08rem', color: '#230c28' }}>
                      {lead.firstName}{' '}
                      <a
                        href={`mailto:${lead.email}`}
                        style={{
                          fontWeight: 500,
                          fontSize: '0.92rem',
                          color: '#6b3fa0',
                          textDecoration: 'none',
                          marginLeft: 6,
                        }}
                      >
                        <Mail size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                        {lead.email}
                      </a>
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, fontSize: '0.8rem', color: '#6b5a70', marginTop: 4 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Clock size={13} />
                        {formatLeadTimestamp(lead.createdAt)}
                      </span>
                      <a
                        href={`/${lead.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          color: '#7c4d1f',
                          textDecoration: 'none',
                          fontWeight: 600,
                        }}
                      >
                        <span>/{lead.slug}</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="portal-btn portal-btn-danger"
                    disabled={deletingId === lead.id}
                    onClick={async () => {
                      if (!window.confirm(`Delete submission from ${lead.firstName} (${lead.email})?`)) {
                        return;
                      }
                      setDeletingId(lead.id);
                      try {
                        await onDeleteLead(lead);
                      } finally {
                        setDeletingId(null);
                      }
                    }}
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                  >
                    <Trash2 size={14} />
                    <span>{deletingId === lead.id ? 'Deleting…' : 'Delete'}</span>
                  </button>
                </div>

                {fieldEntries.length > 0 && (
                  <div
                    style={{
                      display: 'grid',
                      gap: 8,
                      padding: '12px 14px',
                      borderRadius: 10,
                      background: '#faf6f0',
                      border: '1px solid #eadfce',
                      marginBottom: hasUtm || lead.referrer ? 10 : 0,
                    }}
                  >
                    {fieldEntries.map(([k, v]) => (
                      <div key={k} style={{ fontSize: '0.86rem', lineHeight: 1.5, color: '#2b102f' }}>
                        <strong style={{ color: '#6b5a70', marginRight: 6 }}>
                          {formatFieldLabel(k)}:
                        </strong>
                        <span>{String(v)}</span>
                      </div>
                    ))}
                  </div>
                )}

                {(hasUtm || lead.referrer) && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: '0.75rem', color: '#6b5a70' }}>
                    {lead.utmSource && <span>utm_source: <strong>{lead.utmSource}</strong></span>}
                    {lead.utmMedium && <span>utm_medium: <strong>{lead.utmMedium}</strong></span>}
                    {lead.utmCampaign && <span>utm_campaign: <strong>{lead.utmCampaign}</strong></span>}
                    {lead.referrer && <span>referrer: <strong>{lead.referrer}</strong></span>}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
