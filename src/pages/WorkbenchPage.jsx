import { useState } from 'react';
import PageHeader, { PageContainer } from '../components/layout/PageHeader.jsx';
import BackToHome from '../components/layout/BackToHome.jsx';
import Tabs, { TabView } from '../components/ui/Tabs.jsx';
import Button from '../components/ui/Button.jsx';
import BridgeTab from '../components/workbench/BridgeTab.jsx';
import QuadrantTab from '../components/workbench/QuadrantTab.jsx';
import ExceptionsEfficiencyTab from '../components/workbench/ExceptionsEfficiencyTab.jsx';
import ScenarioTab from '../components/workbench/ScenarioTab.jsx';
import WorkbenchRecsTab from '../components/workbench/WorkbenchRecsTab.jsx';

const TABS = [
  { key: 'bridge', label: 'Credit–Debit Bridge' },
  { key: 'quad', label: 'Actual vs Predicted' },
  { key: 'ee', label: 'Exceptions & Efficiency' },
  { key: 'scn', label: 'Scenario Comparison' },
  { key: 'recs', label: 'Recommendations' },
];

export default function WorkbenchPage() {
  const [tab, setTab] = useState('bridge');

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Enterprise Decision Cockpit"
        title="Finance Workbench"
        subtitle="Where are we now, where are we going, and what should we do. A live view of enterprise cash, exposures and the decisions that move them."
        actions={
          <>
            <BackToHome />
            <Button>Export brief</Button>
            <Button variant="primary">Run projection</Button>
          </>
        }
      />
      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      <TabView active={tab === 'bridge'}>
        <BridgeTab />
      </TabView>
      <TabView active={tab === 'quad'}>
        <QuadrantTab />
      </TabView>
      <TabView active={tab === 'ee'}>
        <ExceptionsEfficiencyTab />
      </TabView>
      <TabView active={tab === 'scn'}>
        <ScenarioTab />
      </TabView>
      <TabView active={tab === 'recs'}>
        <WorkbenchRecsTab />
      </TabView>
    </PageContainer>
  );
}
