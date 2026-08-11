import { useRef, useState } from "react";
import PageHeader from "../../components/layout/PageHeader.jsx";
import BackToHome from "../../components/layout/BackToHome.jsx";
import Card, { CardTitle, CardDesc } from "../../components/ui/Card.jsx";
import Kpi, { KpiRow } from "../../components/ui/Kpi.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import { Table, Td, Tr } from "../../components/ui/Table.jsx";
import RecommendationCard from "../../components/ui/RecommendationCard.jsx";
import Lever from "../../components/dashboard/Lever.jsx";
import MiniBarChart from "../../components/ui/Charts/MiniBarChart.jsx";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import HiringPaceChart from "../../components/ui/Charts/HiringPaceChart.jsx";

const _CAL_CELLS = [
  { day: 1 },
  { day: 2 },
  { day: 3 },
  { day: 4 },
  { day: 5 },
  { day: 6, dim: true },
  { day: 7, dim: true },
  { day: 8 },
  { day: 9 },
  { day: 10 },
  { day: 11 },
  { day: 12 },
  { day: 13, dim: true },
  { day: 14, dim: true },
  { day: 15, events: [{ text: "Cycle 1 ₹26 Cr", tone: "blue" }] },
  { day: 16 },
  { day: 17 },
  { day: 18 },
  { day: 19 },
  { day: 20, dim: true },
  { day: 21, dim: true },
  { day: 22 },
  { day: 23 },
  { day: 24 },
  { day: 25, events: [{ text: "Bonus reserve", tone: "amber" }] },
  { day: 26 },
  { day: 27, dim: true },
  { day: 28, dim: true },
  { day: 29 },
  { day: 30 },
  { day: 31, events: [{ text: "Cycle 2 ₹26 Cr", tone: "blue" }] },
  { day: "", dim: true },
  { day: "", dim: true },
  { day: "", dim: true },
  { day: "", dim: true },
];

const PAYROLL_EVENT_PATTERNS = [
  { day: 15, title: "Cycle 1: Rs 26 Cr", kind: "ap" },
  { day: 25, title: "Bonus reserve", kind: "bonus" },
  { day: 31, title: "Cycle 2: Rs 26 Cr", kind: "ap" },
];

const PAYROLL_EVENTS = Array.from({ length: 13 }, (_, yearIndex) =>
  PAYROLL_EVENT_PATTERNS.flatMap((event) =>
    Array.from({ length: 12 }, (_, monthIndex) => {
      const date = new Date(2021 + yearIndex, monthIndex + 1, 0);
      const day = Math.min(event.day, date.getDate());

      return {
        title: event.title,
        start: `${date.getFullYear()}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
        allDay: true,
        classNames: ["payment-event", `payment-event--${event.kind}`],
      };
    }),
  ),
)
  .flat()
  .filter(({ start }) => start <= "2026-08-31");

const COST_DRIVERS = [
  { label: "Full-time payroll", value: "₹38 Cr", pct: "73%", color: "#2a6aa6" },
  { label: "Contractors", value: "₹7 Cr", pct: "24%", color: "#b7801a" },
  { label: "Bonus accrual", value: "₹7 Cr", pct: "24%", color: "#5b5aa8" },
  {
    label: "New hiring impact",
    value: "₹6 Cr/mo",
    pct: "20%",
    color: "#1f8a5b",
  },
];

// const HIRING_BARS = [
//   { value: "₹0", height: "4%", color: "#c5d3e2", caption: "Freeze" },
//   { value: "₹3", height: "28%", color: "#6f9a4e", caption: "Slow" },
//   { value: "₹6", height: "55%", color: "#2a6aa6", caption: "Plan" },
//   { value: "₹11", height: "100%", color: "#b7801a", caption: "Fast" },
// ];

export default function PayrollPage() {
  const calendarRef = useRef(null);
  const [calendarMonth, setCalendarMonth] = useState("2026-08");
  const [calendarLabel, setCalendarLabel] = useState("August 2026");

  const handleMonthChange = (event) => {
    const nextMonth = event.target.value;
    setCalendarMonth(nextMonth);
    calendarRef.current?.getApi().gotoDate(`${nextMonth}-01`);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Payroll Runway Workspace"
        title="Payroll"
        subtitle="What people cost, how long the reserve lasts, and how hiring pace bends the runway."
        actions={
          <>
            <BackToHome />
            {/* <Button>Run register</Button> */}
            {/* <Button variant="primary">Model hiring</Button> */}
          </>
        }
      />

      <KpiRow interactive className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        <Kpi label="Monthly Payroll" value="₹52 Cr" delta="1,840 people" />
        <Kpi
          label="Next Payroll Run"
          value="₹26 Cr"
          delta="Aug 31 &middot; cycle 1"
        />
        <Kpi
          accent
          label="Payroll Runway"
          value={
            <>
              67 <span className="text-sm">days</span>
            </>
          }
          delta="above 60d floor"
          deltaDir="up"
        />
        <Kpi label="Bonus Reserve" value="₹18 Cr" delta="Q3 accrual" />
        <Kpi
          label="Hiring Impact"
          value={
            <>
              ₹6 <span className="text-sm">Cr/mo</span>
            </>
          }
          delta="current plan"
        />
      </KpiRow>

      <div className="grid grid-cols-1 gap-[18px] mb-[18px]">
        {/* <Card>
          <div className="flex justify-between items-start gap-3 flex-wrap mb-1">
            <div>
              <CardTitle>Payroll Calendar</CardTitle>
              <CardDesc>{calendarLabel} &middot; Run days and bonus reserve date.</CardDesc>
            </div>
            <div className="flex items-center justify-end gap-3 text-[11px] text-mut flex-wrap">
              <label className="sr-only" htmlFor="payroll-calendar-month">
                Choose payroll calendar month
              </label>
              <input
                id="payroll-calendar-month"
                type="month"
                value={calendarMonth}
                onChange={handleMonthChange}
                min="2021-01"
                max="2033-12"
                className="rounded-md border border-line bg-white px-2 py-1 text-[12px] font-medium text-ink outline-none focus:border-blue"
              />
              <span className="h-4 w-px bg-line" />
              <span className="inline-flex items-center gap-1.5"><i className="w-1.5 h-1.5 rounded-full bg-blue inline-block" /> Payroll</span>
              <span className="inline-flex items-center gap-1.5"><i className="w-1.5 h-1.5 rounded-full bg-amber inline-block" /> Bonus reserve</span>
            </div>
          </div>
          <div className="payment-calendar">
            <FullCalendar
              ref={calendarRef}
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              initialDate="2026-08-01"
              headerToolbar={{ left: "prev,next today", center: "title", right: "" }}
              buttonText={{ today: "Today" }}
              firstDay={1}
              fixedWeekCount={false}
              height="auto"
              dayMaxEvents={2}
              events={PAYROLL_EVENTS}
              datesSet={(info) => {
                const monthStart = info.view.currentStart;
                setCalendarMonth(`${monthStart.getFullYear()}-${String(monthStart.getMonth() + 1).padStart(2, "0")}`);
                setCalendarLabel(
                  new Intl.DateTimeFormat("en-IN", {
                    month: "long",
                    year: "numeric",
                  }).format(monthStart),
                );
              }}
            />
          </div>
        </Card> */}
        {/* <Card pad0>
          <div className="px-[18px] pt-4 pb-1">
            <CardTitle>Cost Drivers</CardTitle>
          </div>
          <Table>
            <tbody>
              {COST_DRIVERS.map((c) => (
                <Tr key={c.label}>
                  <Td strong>{c.label}</Td>
                  <Td num>{c.value}</Td>
                  <Td>
                    <div className="h-[7px] bg-[#e6eaf0] rounded-[5px] w-[90px]">
                      <i
                        className="block h-full rounded-[5px]"
                        style={{ width: c.pct, background: c.color }}
                      />
                    </div>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </Card> */}
      </div>

      <div className="grid grid-cols-1 gap-[18px]">
        {/* <Card>
          <CardTitle>Business Levers</CardTitle>
          <div className="flex flex-col gap-3.5">
            <Lever label="Hiring Pace" min={0} max={3} initial={2} labels={['Freeze', 'Slow', 'Plan', 'Fast']} />
            <Lever label="Bonus Timing" min={0} max={3} initial={2} labels={['Q1', 'Q2', 'Q3', 'Q4']} />
            <Lever label="Payroll Reserve" min={1} max={4} initial={2} format={(v) => `${v} cycles`} />
            <Lever label="Contractor Mix" min={0} max={40} initial={14} format={(v) => `${v}%`} />
          </div>
        </Card> */}
        <div className="flex flex-col gap-[18px]">
          {/* <Card>
            <CardTitle>Payroll Runway</CardTitle>
            <CardDesc>Reserve drawing down and replenishing, ₹ Cr.</CardDesc>
            <svg viewBox="0 0 560 170" className="w-full h-auto">
              <line x1="40" y1="140" x2="520" y2="140" stroke="#e2e7ee" />
              <polyline
                fill="none"
                stroke="#2a6aa6"
                strokeWidth="2.5"
                points="40,50 110,110 180,66 250,124 320,74 390,128 460,80 520,60"
              />
              <line
                x1="40"
                y1="120"
                x2="520"
                y2="120"
                stroke="#e0918a"
                strokeDasharray="5 4"
              />
              <text
                x="450"
                y="115"
                fontSize="9"
                fill="#bb392f"
                fontFamily="IBM Plex Mono"
              >
                min reserve
              </text>
            </svg>
            <div className="text-[12px] text-mut leading-[1.5] mt-1.5">
              Reserve never breaches the two-cycle floor under the recommended
              posture.
            </div>
          </Card> */}
        <Card>
          <CardTitle>Hiring Impact Simulation</CardTitle>
          <CardDesc>Incremental monthly cost by pace.</CardDesc>
          <HiringPaceChart bars={[
                { pace: "Freeze", amount: 0 },
                { pace: "Slow", amount: 3 },
                { pace: "Plan", amount: 6 },
                { pace: "Fast", amount: 11 },
              ]} />
        </Card>
        </div>
      </div>

      <Card className="mt-[18px] border-l-[3px] border-l-blue">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <CardTitle>Recommendations</CardTitle>
            <CardDesc>
              Targeted actions for payroll management and hiring impact.
            </CardDesc>
          </div>
          <Badge tone="blue">3 actions</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RecommendationCard
            title="Maintain two-cycle payroll reserve"
            description="Protects Aug 31 run against inflow slippage."
            category="Payroll"
            categoryTone="blue"
            linkedDataStr={`Next Payroll Run — Aug 31, cycle 1`}
            whyRecommended="Provides a buffer for unexpected delays in cash inflows before the next major payroll."
            impactIfApproved="Ensures payroll completion without emergency fund tapping."
            impactIfRejected="Risk of delayed payroll if receivables slip."
          />
          <RecommendationCard
            title="Defer discretionary bonus accrual"
            description="Frees ₹4 Cr into the Week 3 window."
            category="Payroll"
            categoryTone="amber"
            linkedDataStr={`Bonus Reserve — Q3 accrual, ₹18 Cr`}
            whyRecommended="Deferring discretionary bonuses temporarily increases liquidity during a tight week."
            impactIfApproved="Increases available cash by ₹4 Cr in Week 3."
            impactIfRejected="Tighter liquidity buffer during mid-month."
          />
          <RecommendationCard
            title="Slow non-critical hiring"
            description="Holds run-rate at ₹6 Cr/mo vs ₹11 Cr fast."
            category="Payroll"
            categoryTone="green"
            linkedDataStr={`Hiring Impact — current plan, ₹6 Cr/mo`}
            whyRecommended="Managing hiring pace directly impacts the monthly burn rate and extends payroll runway."
            impactIfApproved="Saves ₹5 Cr/mo compared to aggressive hiring."
            impactIfRejected="Accelerated burn rate may reduce runway."
          />
        </div>
      </Card>
    </div>
  );
}
