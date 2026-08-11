import { WORKBENCH_RECS } from '../../constants/workbenchRecs';
import WorkbenchRecCard from './WorkbenchRecCard.jsx';

export default function WorkbenchRecsTab() {
  return (
    <div className="flex flex-col gap-3.5">
      {WORKBENCH_RECS.map((rec) => (
        <WorkbenchRecCard key={rec.title} rec={rec} />
      ))}
    </div>
  );
}
