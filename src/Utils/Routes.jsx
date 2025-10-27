import React, { lazy } from "react";
const Dashboard = lazy(() => import("../Pages/Dashboard/Dashboard"));
import { Spinner } from "@shopify/polaris";
import { baseUrl } from "./Constent";
export const RouteLoading = () => (
  <div className="main_spinner" aria-live="polite">
    <Spinner accessibilityLabel="Loading content" />
  </div>
);

const routes = [
  // Dashboard
  {
    path: `${baseUrl}dashboard`,
    component: (
      <React.Suspense fallback={<RouteLoading />}>
        <Dashboard />
      </React.Suspense>
    ),
  },
];
export default routes;
