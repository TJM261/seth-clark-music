import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Mail,
  Newspaper,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import {
  MARKETING_EVENTS_2027,
  MARKETING_MONTHS_2027,
  type MarketingEvent2027,
} from '../data/marketing-plan-2027';

export type CalendarResourceCategory =
  | 'social-media-posts'
  | 'email-blasts'
  | 'newsletters'
  | 'docs-for-review'
  | 'content-for-review';

export interface CalendarResourceItem {
  id: number;
  category: CalendarResourceCategory;
  title: string;
  subtitle: string;
  status: string;
  scheduledDate: string;
  body: string;
  linkUrl: string;
  linkLabel: string;
}

type CalendarKind =
  | 'social-media-posts'
  | 'email-blasts'
  | 'newsletters'
  | 'docs-content'
  | 'calendar-event';

interface CalendarEntry {
  uid: string;
  date: string; // YYYY-MM-DD
  kind: CalendarKind;
  shortLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  status?: string;
  linkUrl?: string;
  resource?: CalendarResourceItem;
  event?: MarketingEvent2027;
}

interface MarketingCalendar2027Props {
  resources: CalendarResourceItem[];
  onOpenResource: (resource: CalendarResourceItem) => void;
  onOpenMarketingPlan: () => void;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const KIND_META: Record<
  CalendarKind,
  { label: string; shortTag: string; icon: typeof Share2 }
> = {
  'social-media-posts': {
    label: 'Social Media Posts',
    shortTag: 'Social',
    icon: Share2,
  },
  'email-blasts': {
    label: 'Email Blasts',
    shortTag: 'Email',
    icon: Mail,
  },
  newsletters: {
    label: 'Monthly Newsletters',
    shortTag: 'Newsletter',
    icon: Newspaper,
  },
  'docs-content': {
    label: 'Docs & Content',
    shortTag: 'Doc / Content',
    icon: FileText,
  },
  'calendar-event': {
    label: 'Calendar Hooks & Events',
    shortTag: 'Event Hook',
    icon: Sparkles,
  },
};

const ALL_KINDS: CalendarKind[] = [
  'social-media-posts',
  'email-blasts',
  'newsletters',
  'docs-content',
  'calendar-event',
];

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

function formatReadableDate(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return iso;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function makeBriefSummary(body: string, subtitle: string): string {
  const cleaned = (body || '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[#*_`>]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const source = cleaned || subtitle || 'Scheduled 2027 marketing item.';
  if (source.length <= 175) return source;
  return `${source.slice(0, 172).trimEnd()}…`;
}

function extractFirstIso2027(raw: string): string | null {
  const m = (raw || '').match(/\b(2027-\d{2}-\d{2})\b/);
  return m ? m[1] : null;
}

export default function MarketingCalendar2027({
  resources,
  onOpenResource,
  onOpenMarketingPlan,
}: MarketingCalendar2027Props) {
  const [monthIdx, setMonthIdx] = useState(0); // 0 = Jan 2027 .. 11 = Dec 2027
  const [enabledKinds, setEnabledKinds] = useState<Record<CalendarKind, boolean>>({
    'social-media-posts': true,
    'email-blasts': true,
    newsletters: true,
    'docs-content': true,
    'calendar-event': true,
  });

  const [hovered, setHovered] = useState<{
    entry: CalendarEntry;
    top: number;
    left: number;
    placement: 'above' | 'below';
  } | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const openTimerRef = useRef<number | null>(null);

  const clearOpenTimer = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearOpenTimer();
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setHovered(null);
    }, 650);
  }, [clearCloseTimer, clearOpenTimer]);

  useEffect(() => {
    return () => {
      clearCloseTimer();
      clearOpenTimer();
    };
  }, [clearCloseTimer, clearOpenTimer]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHovered(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Build unified list of all 2027 dated calendar entries
  const allEntries = useMemo<CalendarEntry[]>(() => {
    const list: CalendarEntry[] = [];

    for (const r of resources) {
      const iso = extractFirstIso2027(r.scheduledDate);
      if (!iso) continue;
      const kind: CalendarKind =
        r.category === 'social-media-posts'
          ? 'social-media-posts'
          : r.category === 'email-blasts'
            ? 'email-blasts'
            : r.category === 'newsletters'
              ? 'newsletters'
              : 'docs-content';

      list.push({
        uid: `res-${r.id}`,
        date: iso,
        kind,
        shortLabel: r.title,
        title: r.title,
        subtitle: r.subtitle || KIND_META[kind].label,
        summary: makeBriefSummary(r.body, r.subtitle),
        status: r.status,
        linkUrl: r.linkUrl || undefined,
        resource: r,
      });
    }

    MARKETING_EVENTS_2027.forEach((ev, idx) => {
      const iso = extractFirstIso2027(ev.startDate);
      if (!iso) return;
      list.push({
        uid: `ev-${idx}-${iso}`,
        date: iso,
        kind: 'calendar-event',
        shortLabel: ev.name,
        title: ev.name,
        subtitle: `${ev.type}${ev.location ? ` · ${ev.location}` : ''}`,
        summary: ev.angle || ev.calendarUse || ev.audience,
        status: ev.priority ? `Priority ${ev.priority}` : undefined,
        linkUrl: ev.sourceUrl || undefined,
        event: ev,
      });
    });

    // Sort cleanly within each day: Newsletter -> Email -> Social -> Docs -> Events
    const order: Record<CalendarKind, number> = {
      newsletters: 0,
      'email-blasts': 1,
      'social-media-posts': 2,
      'docs-content': 3,
      'calendar-event': 4,
    };
    list.sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return order[a.kind] - order[b.kind];
    });

    return list;
  }, [resources]);

  // Count visible entries per month for quick-jump month pills
  const monthCounts = useMemo(() => {
    const counts = new Array(12).fill(0);
    for (const item of allEntries) {
      if (!enabledKinds[item.kind]) continue;
      const m = Number(item.date.slice(5, 7)) - 1;
      if (m >= 0 && m < 12) counts[m] += 1;
    }
    return counts;
  }, [allEntries, enabledKinds]);

  // Group active month's entries by ISO date
  const entriesByDate = useMemo(() => {
    const prefix = `2027-${pad2(monthIdx + 1)}-`;
    const map = new Map<string, CalendarEntry[]>();
    for (const item of allEntries) {
      if (!enabledKinds[item.kind]) continue;
      if (!item.date.startsWith(prefix)) continue;
      const bucket = map.get(item.date) || [];
      bucket.push(item);
      map.set(item.date, bucket);
    }
    return map;
  }, [allEntries, enabledKinds, monthIdx]);

  // Build 35 or 42 day cells for the active 2027 month
  const calendarCells = useMemo(() => {
    const firstDayUtc = new Date(Date.UTC(2027, monthIdx, 1));
    const startWeekday = firstDayUtc.getUTCDay(); // 0 = Sun .. 6 = Sat
    const daysInMonth = new Date(Date.UTC(2027, monthIdx + 1, 0)).getUTCDate();
    const daysInPrevMonth = new Date(Date.UTC(2027, monthIdx, 0)).getUTCDate();

    const totalCells = startWeekday + daysInMonth > 35 ? 42 : 35;
    const cells: {
      iso: string;
      dayNum: number;
      inMonth: boolean;
      entries: CalendarEntry[];
    }[] = [];

    for (let i = 0; i < totalCells; i += 1) {
      if (i < startWeekday) {
        const dayNum = daysInPrevMonth - startWeekday + 1 + i;
        const prevMonth = monthIdx === 0 ? 12 : monthIdx;
        const prevYear = monthIdx === 0 ? 2026 : 2027;
        cells.push({
          iso: `${prevYear}-${pad2(prevMonth)}-${pad2(dayNum)}`,
          dayNum,
          inMonth: false,
          entries: [],
        });
      } else if (i < startWeekday + daysInMonth) {
        const dayNum = i - startWeekday + 1;
        const iso = `2027-${pad2(monthIdx + 1)}-${pad2(dayNum)}`;
        cells.push({
          iso,
          dayNum,
          inMonth: true,
          entries: entriesByDate.get(iso) || [],
        });
      } else {
        const dayNum = i - (startWeekday + daysInMonth) + 1;
        const nextMonth = monthIdx === 11 ? 1 : monthIdx + 2;
        const nextYear = monthIdx === 11 ? 2028 : 2027;
        cells.push({
          iso: `${nextYear}-${pad2(nextMonth)}-${pad2(dayNum)}`,
          dayNum,
          inMonth: false,
          entries: [],
        });
      }
    }

    return cells;
  }, [monthIdx, entriesByDate]);

  const activeMonthMeta = MARKETING_MONTHS_2027[monthIdx];

  const openPopoverFor = useCallback(
    (entry: CalendarEntry, targetEl: HTMLElement) => {
      clearOpenTimer();
      clearCloseTimer();
      const rect = targetEl.getBoundingClientRect();
      const popWidth = 340;
      const estimatedHeight = 250;
      const margin = 12;

      const spaceAbove = rect.top;
      const placement: 'above' | 'below' =
        spaceAbove > estimatedHeight + 20 ? 'above' : 'below';

      const top =
        placement === 'above' ? rect.top - 10 : rect.bottom + 10;

      let left = rect.left + rect.width / 2 - popWidth / 2;
      if (left < margin) left = margin;
      if (left + popWidth > window.innerWidth - margin) {
        left = window.innerWidth - popWidth - margin;
      }

      setHovered({ entry, top, left, placement });
    },
    [clearCloseTimer, clearOpenTimer]
  );

  const scheduleOpenPopoverFor = useCallback(
    (entry: CalendarEntry, targetEl: HTMLElement) => {
      clearCloseTimer();
      clearOpenTimer();
      openTimerRef.current = window.setTimeout(() => {
        openPopoverFor(entry, targetEl);
      }, 300);
    },
    [clearCloseTimer, clearOpenTimer, openPopoverFor]
  );

  const toggleKind = (kind: CalendarKind) => {
    setHovered(null);
    setEnabledKinds((prev) => ({ ...prev, [kind]: !prev[kind] }));
  };

  const handleSeeMore = (entry: CalendarEntry) => {
    setHovered(null);
    if (entry.resource) {
      onOpenResource(entry.resource);
    } else {
      onOpenMarketingPlan();
    }
  };

  return (
    <div className="mcal-wrap">
      <div className="portal-panel-head mcal-head">
        <div>
          <h2>2027 Marketing Calendar</h2>
          <p>
            Monthly schedule from January through December 2027. Hover over any
            scheduled post, email, newsletter, or event hook for a quick brief
            and click <strong>See more</strong> to jump straight to that item.
          </p>
        </div>

        <div className="mcal-nav-controls" aria-label="Calendar month navigation">
          <button
            type="button"
            className="mcal-arrow-btn"
            aria-label="Previous month"
            disabled={monthIdx === 0}
            onClick={() => {
              setHovered(null);
              setMonthIdx((m) => Math.max(0, m - 1));
            }}
          >
            <ChevronLeft size={18} />
            <span>Prev</span>
          </button>

          <div className="mcal-current-month" aria-live="polite">
            <CalendarDays size={17} />
            <span>
              {MONTH_NAMES[monthIdx]} 2027
            </span>
          </div>

          <button
            type="button"
            className="mcal-arrow-btn"
            aria-label="Next month"
            disabled={monthIdx === 11}
            onClick={() => {
              setHovered(null);
              setMonthIdx((m) => Math.min(11, m + 1));
            }}
          >
            <span>Next</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Quick 12-month switcher */}
      <div className="mcal-month-strip" role="tablist" aria-label="Jump to month in 2027">
        {MONTH_SHORT.map((label, idx) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={idx === monthIdx}
            className={`mcal-month-pill ${idx === monthIdx ? 'active' : ''}`}
            onClick={() => {
              setHovered(null);
              setMonthIdx(idx);
            }}
          >
            <span>{label}</span>
            <span className="mcal-month-pill-count">{monthCounts[idx]}</span>
          </button>
        ))}
      </div>

      {/* Active month campaign summary bar */}
      {activeMonthMeta && (
        <div className="mcal-campaign-bar">
          <div className="mcal-campaign-bar-main">
            <span className="mcal-campaign-kicker">
              {activeMonthMeta.month} 2027 Campaign
            </span>
            <strong>{activeMonthMeta.campaign}</strong>
            <span className="mcal-campaign-sep" aria-hidden="true">·</span>
            <span>
              Lead work: <strong>{activeMonthMeta.leadWork}</strong>
            </span>
          </div>
          <div className="mcal-campaign-bar-count">
            {monthCounts[monthIdx]} scheduled{' '}
            {monthCounts[monthIdx] === 1 ? 'item' : 'items'} shown
          </div>
        </div>
      )}

      {/* Color-coded legend & filter chips */}
      <div className="mcal-legend" aria-label="Filter calendar by item type">
        {ALL_KINDS.map((kind) => {
          const meta = KIND_META[kind];
          const Icon = meta.icon;
          const active = enabledKinds[kind];
          return (
            <button
              key={kind}
              type="button"
              className={`mcal-legend-chip mcal-kind-${kind} ${
                active ? 'is-on' : 'is-off'
              }`}
              aria-pressed={active}
              onClick={() => toggleKind(kind)}
            >
              <span className="mcal-legend-dot" aria-hidden="true" />
              <Icon size={13} />
              <span>{meta.label}</span>
            </button>
          );
        })}
      </div>

      {/* 7-column calendar grid */}
      <div className="mcal-grid-scroll">
        <div className="mcal-grid" role="grid" aria-label={`${MONTH_NAMES[monthIdx]} 2027`}>
          {WEEKDAYS.map((day) => (
            <div key={day} className="mcal-weekday" role="columnheader">
              {day}
            </div>
          ))}

          {calendarCells.map((cell) => (
            <div
              key={cell.iso}
              role="gridcell"
              className={`mcal-cell ${cell.inMonth ? '' : 'is-outside'} ${
                cell.entries.length > 0 ? 'has-items' : ''
              }`}
            >
              <div className="mcal-cell-head">
                <span className="mcal-day-num">{cell.dayNum}</span>
                {cell.inMonth && cell.entries.length > 0 && (
                  <span className="mcal-day-count">{cell.entries.length}</span>
                )}
              </div>

              {cell.inMonth && cell.entries.length > 0 && (
                <div className="mcal-cell-items">
                  {cell.entries.map((entry) => {
                    const isFocused = hovered?.entry.uid === entry.uid;
                    return (
                      <button
                        key={entry.uid}
                        type="button"
                        className={`mcal-item-chip mcal-kind-${entry.kind} ${
                          isFocused ? 'is-active' : ''
                        }`}
                        onMouseEnter={(e) =>
                          scheduleOpenPopoverFor(entry, e.currentTarget)
                        }
                        onMouseLeave={scheduleClose}
                        onFocus={(e) => openPopoverFor(entry, e.currentTarget)}
                        onClick={(e) => openPopoverFor(entry, e.currentTarget)}
                      >
                        <span className="mcal-item-dot" aria-hidden="true" />
                        <span className="mcal-item-tag">
                          {KIND_META[entry.kind].shortTag}
                        </span>
                        <span className="mcal-item-title">{entry.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Hover / focus floating preview popover */}
      {hovered && (
        <div
          className={`mcal-popover mcal-popover-${hovered.placement}`}
          style={{ top: hovered.top, left: hovered.left }}
          role="dialog"
          aria-label={`Preview: ${hovered.entry.title}`}
          onMouseEnter={() => {
            clearCloseTimer();
            clearOpenTimer();
          }}
          onMouseLeave={scheduleClose}
        >
          <div className="mcal-popover-top">
            <span
              className={`mcal-popover-badge mcal-kind-${hovered.entry.kind}`}
            >
              {KIND_META[hovered.entry.kind].label}
            </span>
            <button
              type="button"
              className="mcal-popover-close"
              aria-label="Close preview"
              onClick={() => setHovered(null)}
            >
              <X size={14} />
            </button>
          </div>

          <div className="mcal-popover-date">
            <span>{formatReadableDate(hovered.entry.date)}</span>
            {hovered.entry.status && (
              <span className="mcal-popover-status">{hovered.entry.status}</span>
            )}
          </div>

          <h4 className="mcal-popover-title">{hovered.entry.title}</h4>
          {hovered.entry.subtitle && (
            <div className="mcal-popover-sub">{hovered.entry.subtitle}</div>
          )}

          <p className="mcal-popover-summary">{hovered.entry.summary}</p>

          <div className="mcal-popover-actions">
            <button
              type="button"
              className="mcal-popover-btn-primary"
              onClick={() => handleSeeMore(hovered.entry)}
            >
              <span>See more</span>
              <ArrowRight size={14} />
            </button>

            {hovered.entry.linkUrl && (
              <a
                href={hovered.entry.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mcal-popover-btn-secondary"
              >
                <span>Open link</span>
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
