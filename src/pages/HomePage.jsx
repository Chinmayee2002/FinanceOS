import { useState } from "react";

import PageHeader from "../components/layout/PageHeader.jsx";
import HeroStrip from "../components/dashboard/HeroStrip.jsx";
import ForecastCharts from "../components/ui/Charts/ForecastCharts.jsx";
import TierSection from "../components/dashboard/TierSection.jsx";
import ActionRow from "../components/dashboard/ActionRow.jsx";
import Button from "../components/ui/Button.jsx";
import { PageContainer } from "../components/layout/PageHeader.jsx";
import FinanceCalendarDemo from "../components/ui/Calendar/FinanceCalendar.example.jsx";

const HOME_DATA = {
  page: "home",
  simulation_id: "SIM-012",
  as_of: "2025-06-29",
  horizon_days: 84,
  horizon_end: "2025-09-21",
  horizon_weeks: 12.0,
  currency: "INR",
  unit: "Cr (₹ crore)",
  hero_strip: {
    revenue_qtd: {
      value_cr: 698.8,
      trend: [38.2, 88.8, 146.2, 202.6, 261.6, 313.5, 367.0, 420.1, 468.7, 528.1, 582.6, 636.3, 691.1, 698.8],
      basis: "INVOICE_CREATED (accrual proxy)"
    },
    total_income: {
      actual_cr: 1341.1,
      forecast_cr: 2017.1,
      trend: [17.2, 505.2, 941.3, 1341.1]
    },
    total_outflow: {
      actual_cr: 77.4,
      forecast_cr: 293.7,
      trend: [0.7, 27.7, 53.8, 77.4]
    },
    net_difference: {
      value_cr: 451.7,
      horizon_days: 84,
      label: "Net Difference (12wk)"
    },
    net_difference_12wk: { value_cr: 451.7 }
  },
  ribbon: {
    projected_cash_cr: 2406.6,
    opening_cash_cr: 1954.8,
    liquidity_buffer_pct: 99.8,
    interest_cost_cr: 285.1,
    investment_return_pct: 7.5,
    pending_recommendations: 18,
    approved_delta_cr: 0.0
  },
  actions: {
    recommended: [
      {
        id: "REC-3B9F9C",
        title: "Escalate INV-140080 — FCUST-0078 · ₹158,609 severe_risk",
        description: "Predicted 60d late · P(collect) 72% · expected gain ₹45,426 (model). Recommend legal escalation.",
        type: "escalate",
        impact_cr: 0.0,
        confidence: 0.281,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-B30673",
        title: "Escalate INV-167080 — FCUST-0005 · ₹113,853 severe_risk",
        description: "Predicted 60d late · P(collect) 51% · expected gain ₹40,471 (model). Recommend legal escalation.",
        type: "escalate",
        impact_cr: 0.0, 
        confidence: 0.491,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-81F3F9",
        title: "Escalate INV-193262 — FCUST-0078 · ₹101,411 severe_risk",
        description: "Predicted 60d late · P(collect) 54% · expected gain ₹36,041 (model). Recommend legal escalation.",
        type: "escalate",
        impact_cr: 0.0,
        confidence: 0.465,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-85B6E6",
        title: "Escalate INV-167378 — FCUST-0066 · ₹80,526 severe_risk",
        description: "Predicted 61d late · P(collect) 58% · expected gain ₹28,625 (model). Recommend legal escalation.",
        type: "escalate",
        impact_cr: 0.0,
        confidence: 0.42,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-764B35",
        title: "Escalate INV-193939 — FCUST-0060 · ₹84,200 severe_risk",
        description: "Predicted 60d late · P(collect) 74% · expected gain ₹22,489 (model). Recommend legal escalation.",
        type: "escalate",
        impact_cr: 0.0,
        confidence: 0.262,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      }
    ],
    optional: [
      {
        id: "REC-F8795F",
        title: "Extend FVEND-046 terms — hold ₹9,798,876 longer",
        description: "Hahn Group is STRETCH_PAY and accepts extensions. Deferring payment preserves cash with low relationship risk.",
        type: "stretch",
        impact_cr: 1.0,
        confidence: 0.82,
        slider: { min: 0, max: 1.5, value: 1.0 },
        status: "generated"
      },
      {
        id: "REC-1A51A3",
        title: "Extend FVEND-014 terms — hold ₹8,228,945 longer",
        description: "Spence, Moore and Delgado is STRETCH_PAY and accepts extensions. Deferring payment preserves cash with low relationship risk.",
        type: "stretch",
        impact_cr: 0.8,
        confidence: 0.82,
        slider: { min: 0, max: 1.2, value: 0.8 },
        status: "generated"
      },
      {
        id: "REC-F7E912",
        title: "Extend FVEND-010 terms — hold ₹6,257,686 longer",
        description: "Becker, Lara and Baker is STRETCH_PAY and accepts extensions. Deferring payment preserves cash with low relationship risk.",
        type: "stretch",
        impact_cr: 0.6,
        confidence: 0.82,
        slider: { min: 0, max: 0.9, value: 0.6 },
        status: "generated"
      },
      {
        id: "REC-9681D2",
        title: "Extend FVEND-023 terms — hold ₹5,456,566 longer",
        description: "Hansen Ltd is STRETCH_PAY and accepts extensions. Deferring payment preserves cash with low relationship risk.",
        type: "stretch",
        impact_cr: 0.5,
        confidence: 0.82,
        slider: { min: 0, max: 0.8, value: 0.5 },
        status: "generated"
      },
      {
        id: "REC-2D9A93",
        title: "Pay FVEND-024 early — capture discount (₹11,756,660 outstanding)",
        description: "Mcknight, Michael and Jones is EARLY_PAY_PREFERENCE. Paying within the discount window captures ~2% vs cost of capital.",
        type: "early_pay",
        impact_cr: 0.0,
        confidence: 0.88,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-DA9F77",
        title: "Pay FVEND-005 early — capture discount (₹8,804,684 outstanding)",
        description: "Obrien PLC is EARLY_PAY_PREFERENCE. Paying within the discount window captures ~2% vs cost of capital.",
        type: "early_pay",
        impact_cr: 0.0,
        confidence: 0.88,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-48C47A",
        title: "Pay FVEND-049 early — capture discount (₹8,119,784 outstanding)",
        description: "Raymond-Le is EARLY_PAY_PREFERENCE. Paying within the discount window captures ~2% vs cost of capital.",
        type: "early_pay",
        impact_cr: 0.0,
        confidence: 0.88,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-BD320C",
        title: "Pay FVEND-043 early — capture discount (₹5,828,071 outstanding)",
        description: "Rivera, Campos and Taylor is EARLY_PAY_PREFERENCE. Paying within the discount window captures ~2% vs cost of capital.",
        type: "early_pay",
        impact_cr: 0.0,
        confidence: 0.88,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-6A89E1",
        title: "Pay FVEND-036 early — capture discount (₹5,476,749 outstanding)",
        description: "May, Henry and Jackson is EARLY_PAY_PREFERENCE. Paying within the discount window captures ~2% vs cost of capital.",
        type: "early_pay",
        impact_cr: 0.0,
        confidence: 0.88,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-25B4D1",
        title: "Collect INV-202840 — FCUST-0071 · ₹37,589,780 high_risk",
        description: "Predicted 24d late · P(collect) 100% · expected gain ₹62,374 (model). Send collection reminder now.",
        type: "collect",
        impact_cr: 0.0,
        confidence: 1.0,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-CBA3AC",
        title: "Pay FVEND-016 early — capture discount (₹3,027,346 outstanding)",
        description: "Mcdowell-Smith is EARLY_PAY_PREFERENCE. Paying within the discount window captures ~2% vs cost of capital.",
        type: "early_pay",
        impact_cr: 0.0,
        confidence: 0.88,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-EE9D91",
        title: "Collect INV-206467 — FCUST-0044 · ₹21,799,349 high_risk",
        description: "Predicted 23d late · P(collect) 100% · expected gain ₹34,634 (model). Send collection reminder now.",
        type: "collect",
        impact_cr: 0.0,
        confidence: 1.0,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      },
      {
        id: "REC-4A618B",
        title: "Collect INV-207259 — FCUST-0058 · ₹18,045,229 high_risk",
        description: "Predicted 26d late · P(collect) 100% · expected gain ₹34,179 (model). Send collection reminder now.",
        type: "collect",
        impact_cr: 0.0,
        confidence: 1.0,
        slider: { min: 0, max: 0.0, value: 0.0 },
        status: "generated"
      }
    ],
    not_recommended: [
      {
        title: "Draw the revolver facility",
        description: "Borrow to cover the gap instead of internal levers.",
        impact_cr: 40,
        slider: { min: 0, max: 80, value: 40 },
        flag: "high-cost debt"
      },
      {
        title: "Accelerate the dividend payout",
        description: "Bring forward the ₹8 Cr dividend into this window.",
        impact_cr: 8,
        slider: { min: 0, max: 15, value: 8 },
        flag: "drains buffer"
      }
    ]
  },
  forecast_charts: {
    revenue: [38.2, 88.8, 146.2, 202.6, 261.6, 313.5, 367.0, 420.1, 468.7, 528.1, 582.6, 636.3, 691.1, 698.8],
    income: {
      actual: [17.2, 505.2, 941.3, 1341.1],
      forecast_cr: 2017.1
    },
    outflow: {
      actual: [0.7, 27.7, 53.8, 77.4],
      forecast_cr: 293.7
    },
    net_difference_cr: 451.7
  }
};

export default function HomePage() {
  const [apiData, setApiData] = useState(HOME_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (loading) {
    return (
      <PageContainer>
        {/* HeroStrip Skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-[18px]">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-[106px] bg-[#f4f6f8] animate-pulse rounded-[11px] border border-line"
            />
          ))}
        </div>

        {/* ForecastCharts Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-[22px]">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-[150px] bg-[#f4f6f8] animate-pulse rounded-[11px] border border-line"
            />
          ))}
        </div>

        {/* Page Header Skeleton */}
        <div className="mb-[24px]">
          <div className="h-3 w-48 bg-[#f4f6f8] animate-pulse rounded mb-3" />
          <div className="flex items-center justify-between">
            <div className="h-7 w-64 bg-[#f4f6f8] animate-pulse rounded" />
            <div className="flex gap-2.5">
              <div className="h-9 w-24 bg-[#f4f6f8] animate-pulse rounded-[8px]" />
              <div className="h-9 w-48 bg-blue/20 animate-pulse rounded-[8px]" />
            </div>
          </div>
          <div className="h-4 w-96 bg-[#f4f6f8] animate-pulse rounded mt-2.5" />
        </div>

        {/* TierSection Skeleton */}
        <div className="border border-line rounded-[12px] p-5">
          <div className="h-5 w-48 bg-[#f4f6f8] animate-pulse rounded mb-2" />
          <div className="h-3 w-64 bg-[#f4f6f8] animate-pulse rounded mb-6" />

          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-[74px] border border-line bg-card rounded-[10px] flex items-center px-4"
              >
                <div className="flex-1">
                  <div className="h-3.5 w-3/4 bg-[#f4f6f8] animate-pulse rounded mb-2" />
                  <div className="h-2.5 w-1/2 bg-[#f4f6f8] animate-pulse rounded" />
                </div>
                <div className="w-[120px] h-2 bg-[#f4f6f8] animate-pulse rounded mx-6" />
                <div className="h-8 w-24 bg-[#f4f6f8] animate-pulse rounded-[6px]" />
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <div className="text-center py-12 text-red-500">Error: {error}</div>
      </PageContainer>
    );
  }

  const recommendedActions = apiData?.actions?.recommended || [];
  const optionalActions = apiData?.actions?.optional || [];
  const notRecommended = apiData?.actions?.not_recommended || [];

  const formattedDate = apiData?.as_of
    ? new Date(apiData.as_of)
      .toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
      .replace(/,/g, "")
    : "Thu 9 Jul 2026";

  return (
    <PageContainer>
      <HeroStrip data={apiData?.hero_strip} />

      <ForecastCharts data={apiData?.forecast_charts} />

      <FinanceCalendarDemo />

      {/* <PageHeader
        eyebrow={`Enterprise Decision Home · ${formattedDate}`}
        title={`${recommendedActions.length || 0} decisions need your attention today`}
        subtitle="Ranked by impact. Adjust any amount inline, open a decision to see why it's recommended and what it does, then approve."
        actions={
          <>
            <Button>This week</Button>
            <Button variant="primary">Approve recommended</Button>
          </>
        }
      />

      {recommendedActions.length > 0 && (
        <TierSection
          tone="rec"
          title="Recommended actions"
          subtitle="Do these — highest impact, lowest risk"
          count={`${recommendedActions.length} recommended`}
        >
          {recommendedActions.map((action) => (
            <ActionRow
              key={action.id}
              id={action.id}
              title={action.title}
              subtitle={action.description}
              ctrlLabel={action.type}
              min={action.slider?.min || 0}
              max={action.slider?.max || 10}
              initial={action.slider?.value || 0}
              buttonLabel="Approve"
              buttonVariant="ok"
            />
          ))}
        </TierSection>
      )}

      {optionalActions.length > 0 && (
        <TierSection
          tone="opt"
          title="Actions you can take"
          subtitle="Optional levers — sound, but discretionary"
          count={`${optionalActions.length} available`}
        >
          {optionalActions.map((action) => (
            <ActionRow
              key={action.id}
              id={action.id}
              title={action.title}
              subtitle={action.description}
              ctrlLabel={action.type}
              min={action.slider?.min || 0}
              max={action.slider?.max || 10}
              initial={action.slider?.value || 0}
              buttonLabel="Take action"
              buttonVariant="default"
            />
          ))}
        </TierSection>
      )}

      {notRecommended.length > 0 && (
        <TierSection
          tone="no"
          title="Highly not recommended"
          subtitle="Considered and rejected — shown for transparency"
          count={`${notRecommended.length} flagged`}
        >
          {notRecommended.map((action, index) => (
            <ActionRow
              key={index}
              id={`not-rec-${index}`}
              title={action.title}
              subtitle={action.description}
              ctrlLabel={action.flag || "amount"}
              min={action.slider?.min || 0}
              max={action.slider?.max || 80}
              initial={action.slider?.value || 40}
              buttonLabel="Proceed anyway"
              buttonVariant="no"
              noRec
            />
          ))}
        </TierSection>
      )} */}
    </PageContainer>
  );
}
