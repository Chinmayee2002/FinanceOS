import { useMemo, useRef, useState, useCallback } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import "./FinanceCalendar.css";

/**
 * Category config — one entry per FinanceOS module this calendar covers.
 */
export const CALENDAR_CATEGORIES = {
  AR: {
    label: "Accounts Receivable",
    color: "#1F8A63",
    bg: "#E7F5EF",
  },
  AP: {
    label: "Accounts Payable",
    color: "#B5602E",
    bg: "#FBEEE4",
  },
  LOANS: {
    label: "Loans",
    color: "#4553B8",
    bg: "#EBEDFB",
  },
  INVESTMENTS: {
    label: "Investments",
    color: "#0E7C86",
    bg: "#E5F4F5",
  },
  TREASURY: {
    label: "Treasury",
    color: "#33456B",
    bg: "#EAEDF3",
  },
  TAXES: {
    label: "Taxes",
    color: "#A6334A",
    bg: "#F8E9EC",
  },
  PAYROLL: {
    label: "Payroll",
    color: "#7B4B94",
    bg: "#F1E9F5",
  },
};

const ALL_CATEGORY_KEYS = Object.keys(CALENDAR_CATEGORIES);

/**
 * Format compact currency amount.
 */
function formatCompactAmount(amount, currency = "INR") {
  if (amount == null) return "";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(amount);
}

/**
 * Format full currency amount.
 */
function formatFullAmount(amount, currency = "INR") {
  if (amount == null) return "";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

/**
 * Convert Date -> YYYY-MM
 *
 * Used by the month picker.
 */
function toISOMonth(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}`;
}

/**
 * FinanceCalendar
 *
 * Displays finance-related events in a FullCalendar month/week calendar.
 *
 * Props:
 *
 * @param {Array} events
 * {
 *   id: string,
 *   title: string,
 *   date: string,
 *   endDate?: string,
 *   category:
 *     "AR" |
 *     "AP" |
 *     "LOANS" |
 *     "INVESTMENTS" |
 *     "TREASURY" |
 *     "TAXES" |
 *     "PAYROLL",
 *   amount?: number,
 *   currency?: string,
 *   status?: string,
 *   description?: string,
 * }
 *
 * @param {(event: object) => void} onEventClick
 * @param {(dateStr: string) => void} onDateClick
 * @param {string} initialView
 * @param {string[]} visibleCategories
 * @param {(keys: string[]) => void} onVisibleCategoriesChange
 * @param {string|number} height
 * @param {string} currency
 */
export default function FinanceCalendar({
  events = [],
  onEventClick,
  onDateClick,
  initialView = "dayGridMonth",
  visibleCategories: controlledVisible,
  onVisibleCategoriesChange,
  height = "auto",
  currency = "INR",
}) {
  const calendarRef = useRef(null);

  const [internalVisible, setInternalVisible] = useState(
    new Set(ALL_CATEGORY_KEYS)
  );

  const [selected, setSelected] = useState(null);

  /**
   * Month picker value.
   *
   * Format:
   * YYYY-MM
   *
   * Example:
   * 2026-08
   */
  const [calendarMonth, setCalendarMonth] = useState("2026-08");

  /**
   * Controlled / uncontrolled category visibility.
   */
  const visible = controlledVisible
    ? new Set(controlledVisible)
    : internalVisible;

  /**
   * Toggle category visibility.
   */
  const toggleCategory = useCallback(
    (key) => {
      const next = new Set(visible);

      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }

      if (onVisibleCategoriesChange) {
        onVisibleCategoriesChange(Array.from(next));
      } else {
        setInternalVisible(next);
      }
    },
    [visible, onVisibleCategoriesChange]
  );

  /**
   * Calculate category event counts.
   */
  const categoryCounts = useMemo(() => {
    const counts = {};

    for (const key of ALL_CATEGORY_KEYS) {
      counts[key] = 0;
    }

    for (const event of events) {
      if (counts[event.category] != null) {
        counts[event.category] += 1;
      }
    }

    return counts;
  }, [events]);

  /**
   * Convert application events into FullCalendar events.
   */
  const fcEvents = useMemo(() => {
    return events
      .filter((event) => visible.has(event.category))
      .map((event) => {
        const config =
          CALENDAR_CATEGORIES[event.category] ||
          CALENDAR_CATEGORIES.TREASURY;

        return {
          id: event.id,
          title: event.title,
          start: event.date,
          end: event.endDate,
          allDay: true,

          backgroundColor: config.bg,
          borderColor: config.color,
          textColor: config.color,

          extendedProps: {
            raw: event,
            config,
          },
        };
      });
  }, [events, visible]);

  /**
   * Event click handler.
   */
  const handleEventClick = useCallback(
    (info) => {
      info.jsEvent?.preventDefault?.();

      const rawEvent = info.event.extendedProps.raw;

      const rect = info.el.getBoundingClientRect();

      const x = Math.min(
        rect.left,
        window.innerWidth - 300
      );

      const y = Math.min(
        rect.bottom + 8,
        window.innerHeight - 260
      );

      setSelected({
        event: rawEvent,
        x,
        y,
      });

      onEventClick?.(rawEvent);
    },
    [onEventClick]
  );

  /**
   * Empty date cell click handler.
   */
  const handleDateClick = useCallback(
    (info) => {
      setSelected(null);

      onDateClick?.(info.dateStr);
    },
    [onDateClick]
  );

  /**
   * Handle month picker change.
   *
   * input[type="month"] returns:
   *
   * YYYY-MM
   *
   * Example:
   * 2026-12
   *
   * FullCalendar expects an actual date,
   * therefore we append "-01".
   */
  const handleMonthChange = useCallback((event) => {
    const nextMonth = event.target.value;

    if (!nextMonth) return;

    setCalendarMonth(nextMonth);

    calendarRef.current
      ?.getApi()
      .gotoDate(`${nextMonth}-01`);
  }, []);

  /**
   * Keep month picker synchronized with FullCalendar.
   *
   * This runs when:
   *
   * - Previous is clicked
   * - Next is clicked
   * - Today is clicked
   * - Month/week view changes
   * - Calendar navigation happens
   */
  const handleDatesSet = useCallback((arg) => {
    const currentMonth = toISOMonth(arg.view.currentStart);

    setCalendarMonth(currentMonth);
  }, []);

  /**
   * Render each event inside FullCalendar.
   */
  const renderEventContent = useCallback(
    (arg) => {
      const config = arg.event.extendedProps.config;
      const rawEvent = arg.event.extendedProps.raw;

      return (
        <div className="fc-fin-event">
          <span
            className="fc-fin-dot"
            style={{
              backgroundColor: config.color,
            }}
          />

          <span className="fc-fin-title">
            {arg.event.title}
          </span>

          {rawEvent.amount != null && (
            <span className="fc-fin-amount">
              {formatCompactAmount(
                rawEvent.amount,
                rawEvent.currency || currency
              )}
            </span>
          )}
        </div>
      );
    },
    [currency]
  );

  return (
    <div className="finance-calendar">
      <div className="finance-calendar__toolbar-row">
        <div className="finance-calendar__legend">
          {Object.entries(CALENDAR_CATEGORIES).map(
            ([key, config]) => {
              const active = visible.has(key);

              return (
                <button
                  key={key}
                  type="button"
                  className={`finance-calendar__chip${
                    active ? "" : " is-muted"
                  }`}
                  style={{
                    "--chip-color": config.color,
                    "--chip-bg": config.bg,
                  }}
                  onClick={() => toggleCategory(key)}
                  aria-pressed={active}
                >
                  <span className="finance-calendar__chip-dot" />

                  {config.label}

                  <span className="finance-calendar__chip-count">
                    {categoryCounts[key]}
                  </span>
                </button>
              );
            }
          )}
        </div>

        <label className="finance-calendar__jump">
          <input
            id="payment-calendar-month"
            type="month"
            value={calendarMonth}
            onChange={handleMonthChange}
            min="2021-01"
            max="2033-12"
            className="rounded-md border border-line bg-white px-2 py-1 text-[12px] font-medium text-ink outline-none focus:border-blue"
            aria-label="Jump to month"
          />
        </label>
      </div>

      <FullCalendar
        ref={calendarRef}
        plugins={[
          dayGridPlugin,
          interactionPlugin,
        ]}
        initialView={initialView}
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,dayGridWeek",
        }}
        height={height}
        events={fcEvents}
        eventContent={renderEventContent}
        eventClick={handleEventClick}
        dateClick={handleDateClick}
        datesSet={handleDatesSet}
        dayMaxEvents={3}
        firstDay={1}
      />

      {selected && (
        <FinanceEventPopover
          event={selected.event}
          x={selected.x}
          y={selected.y}
          currency={currency}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}


function FinanceEventPopover({
  event,
  x,
  y,
  currency,
  onClose,
}) {
  const config =
    CALENDAR_CATEGORIES[event.category] ||
    CALENDAR_CATEGORIES.TREASURY;

  return (
    <>
      {/* Background overlay */}
      <div
        className="finance-calendar__scrim"
        onClick={onClose}
      />

      {/* Popover */}
      <div
        className="finance-calendar__popover"
        style={{
          left: x,
          top: y,
        }}
      >
        {/* Header */}
        <div className="finance-calendar__popover-header">
          <span
            className="finance-calendar__chip-dot"
            style={{
              backgroundColor: config.color,
            }}
          />

          <span>{config.label}</span>

          <button
            type="button"
            className="finance-calendar__popover-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Title */}
        <h4 className="finance-calendar__popover-title">
          {event.title}
        </h4>

        {/* Amount */}
        {event.amount != null && (
          <div className="finance-calendar__popover-amount">
            {formatFullAmount(
              event.amount,
              event.currency || currency
            )}
          </div>
        )}

        {/* Metadata */}
        <div className="finance-calendar__popover-meta">
          <span>{event.date}</span>

          {event.status && (
            <span
              className={`finance-calendar__status is-${event.status.toLowerCase()}`}
            >
              {event.status}
            </span>
          )}
        </div>

        {/* Description */}
        {event.description && (
          <p className="finance-calendar__popover-desc">
            {event.description}
          </p>
        )}
      </div>
    </>
  );
}