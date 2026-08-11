import PageHeader from "../../components/layout/PageHeader.jsx";
import BackToHome from "../../components/layout/BackToHome.jsx";
import Card, { CardTitle, CardDesc } from "../../components/ui/Card.jsx";
import Kpi, { KpiRow } from "../../components/ui/Kpi.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Lever from "../../components/dashboard/Lever.jsx";
import RecListRow from "../../components/dashboard/RecListRow.jsx";
import ReserveStack from "../../components/dashboard/ReserveStack.jsx";
import DonutLegend from "../../components/dashboard/DonutLegend.jsx";
import RecommendationCard from "../../components/ui/RecommendationCard.jsx";
import ReturnForecastChart from "../../components/ui/Charts/ReturnForecastChart.jsx";
import RiskReturnMatrix from "../../components/ui/Charts/RiskReturnMatrix.jsx";

const ALLOCATION = [
  { label: "Bond Fund", amount: "₹31 Cr", color: "#1f8a5b" },
  { label: "Treasury Fund", amount: "₹22 Cr", color: "#2a6aa6" },
  { label: "Growth Sleeve", amount: "₹15 Cr", color: "#b7801a" },
  { label: "Bank Sweep", amount: "₹0 Cr", color: "#e6eaf0" },
];

const LADDER = [
  { label: "Same day", value: "₹18 Cr", pct: "26%", color: "#2a6aa6" },
  { label: "1–7 days", value: "₹31 Cr", pct: "45%", color: "#3f8f5f" },
  { label: "8–30 days", value: "₹19 Cr", pct: "28%", color: "#b7801a" },
  { label: "30+ days", value: "₹0 Cr", pct: "1%", color: "#c5d3e2" },
];

export default function InvestmentsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Portfolio Allocation Workspace"
        title="Investments"
        subtitle="Where surplus cash is working, the risk it carries, and how much return an allocation shift can add."
        actions={
          <>
            <BackToHome />
            {/* <Button>Mandate</Button> */}
            {/* <Button variant="primary">Rebalance</Button> */}
          </>
        }
      />

      <KpiRow interactive className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        <Kpi label="Current Investments" value="₹68 Cr" delta="4 sleeves" />
        <Kpi
          label="Proposed Allocation"
          value={<span className="text-green">+₹42 Cr</span>}
          delta="idle cash deploy"
          deltaDir="up"
        />
        <Kpi
          accent
          label="Expected Return"
          value="8.4%"
          delta="▲ 0.8%"
          deltaDir="up"
        />
        <Kpi
          label="Risk Score"
          value={<Badge tone="amber">Medium</Badge>}
          delta="within mandate"
        />
        <Kpi label="Liquidity Days" value="12" delta="to full redemption" />
      </KpiRow>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] mb-[18px]">
        <Card>
          <CardTitle>Portfolio Allocation</CardTitle>
          <CardDesc>Current + proposed deployment.</CardDesc>
          <div className="flex gap-[22px] items-center flex-wrap">
            <svg
              viewBox="0 0 120 120"
              width="140"
              height="140"
              className="flex-none"
            >
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#e6eaf0"
                strokeWidth="18"
              />
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#2a6aa6"
                strokeWidth="18"
                strokeDasharray="88.8 200"
                transform="rotate(-90 60 60)"
              />
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#1f8a5b"
                strokeWidth="18"
                strokeDasharray="60.6 200"
                strokeDashoffset="-88.8"
                transform="rotate(-90 60 60)"
              />
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#b7801a"
                strokeWidth="18"
                strokeDasharray="43.4 200"
                strokeDashoffset="-149.4"
                transform="rotate(-90 60 60)"
              />
              <text
                x="60"
                y="57"
                textAnchor="middle"
                fontSize="15"
                fontWeight="700"
                fontFamily="IBM Plex Mono"
              >
                ₹68
              </text>
              <text
                x="60"
                y="72"
                textAnchor="middle"
                fontSize="8"
                fill="#95a1b2"
              >
                Cr invested
              </text>
            </svg>
            <DonutLegend items={ALLOCATION} />
          </div>
        </Card>
        <Card>
          <CardTitle>Risk–Return Matrix</CardTitle>
          <CardDesc>
            Sleeve positioning &middot; bubble size = allocation.
          </CardDesc>
          <RiskReturnMatrix sleeves={[
              { "name": "Treasury", "allocation": 21.1, "risk": 22, "return": 28, "color": "#2a6aa6" },
              { "name": "Bond", "allocation": 23.8, "risk": 48, "return": 58, "color": "#1f8a5b" },
              { "name": "Growth", "allocation": 14.3, "risk": 82, "return": 88, "color": "#b7801a" },
              { "name": "Sweep", "allocation": 8.8, "risk": 8, "return": 10, "color": "#95a1b2" }
            ]} />
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-[18px]">
        {/* <Card>
          <CardTitle>Business Levers</CardTitle>
          <div className="flex flex-col gap-4">
            <Lever label="Risk Appetite" min={0} max={3} initial={1} labels={['Low', 'Medium', 'High', 'Aggressive']} />
            <Lever label="Diversification" min={0} max={3} initial={2} labels={['Concentrated', 'Focused', 'Balanced', 'Broad']} />
            <Lever label="Investment Allocation" min={0} max={80} initial={42} format={(v) => `₹${v} Cr`} />
            <Lever label="Liquidity Preference" min={0} max={3} initial={2} labels={['Low', 'Medium', 'High', 'Maximum']} />
          </div>
          <div className="h-px bg-line my-5" />
          <div className="flex flex-col gap-2.5">
            <RecListRow num="▲" tone="green" text="Increase Treasury Fund allocation" />
            <RecListRow num="▼" tone="amber" text="Reduce long-duration exposure" buttonLabel="Review" buttonVariant="review" />
            <RecListRow num="=" tone="gray" text="Hold Growth Sleeve" buttonLabel="Review" buttonVariant="review" />
          </div>
        </Card> */}
        <Card>
          <CardTitle>Return Forecast</CardTitle>
          <CardDesc>Projected portfolio value, ₹ Cr (with proposed deployment).</CardDesc>
          <ReturnForecastChart data={[
            { period: "FY26", withDeployment: 120, currentPath: 120 },
            { period: "FY27", withDeployment: 138, currentPath: 128 },
            { period: "FY28", withDeployment: 158, currentPath: 136 },
            { period: "FY29", withDeployment: 180, currentPath: 146 },
            { period: "FY30", withDeployment: 205, currentPath: 156 },
            { period: "FY31", withDeployment: 218, currentPath: 162 },
          ]} />
        </Card>
      </div>

      <Card className="mt-[18px] border-l-[3px] border-l-blue">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <CardTitle>Recommendations</CardTitle>
            <CardDesc>
              Targeted actions to optimize portfolio allocation.
            </CardDesc>
          </div>
          <Badge tone="blue">2 actions</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RecommendationCard
            title="Deploy idle cash"
            description="Shift ₹42 Cr from Bank Sweep to Treasury Fund."
            category="Investments"
            categoryTone="blue"
            linkedDataStr={`${ALLOCATION[3].label} to ${ALLOCATION[1].label}`}
            whyRecommended="Bank sweep currently yields near 0%. Deploying to the Treasury Fund increases expected return while maintaining low risk."
            impactIfApproved="Expected to add 0.8% to overall return."
            impactIfRejected="Cash remains idle and loses value to inflation."
          />
          <RecommendationCard
            title="Trim Growth Sleeve"
            description="Reduce Growth Sleeve by ₹5 Cr to mitigate near-term risk."
            category="Investments"
            categoryTone="amber"
            linkedDataStr={`${ALLOCATION[2].label} — current allocation ${ALLOCATION[2].amount}`}
            whyRecommended="Growth Sleeve represents high volatility. Trimming slightly keeps the portfolio within the Medium risk mandate."
            impactIfApproved="Lowers overall risk score with minimal impact on return."
            impactIfRejected="Portfolio remains at upper bound of risk tolerance."
          />
        </div>
      </Card>
    </div>
  );
}
