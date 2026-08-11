import { Outlet } from "react-router-dom";
import { PageContainer } from "./PageHeader.jsx";

// Wraps the 7 module detail pages: renders only the page-specific content.
export default function ModuleLayout() {
  return (
    <PageContainer>
      <Outlet />
    </PageContainer>
  );
}
