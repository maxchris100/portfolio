import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HomePage from "./pages/HomePage.tsx";
import NotFound from "./pages/NotFound.tsx";
import './index.css';
import CVPage from "./pages/CVPage.tsx";
import PortfolioPage from "./pages/PortfolioPage.tsx";
import CreativeWebPage from "./pages/CreativeWebPage.tsx";
import CyberTapPrivacyPolicy from "./pages/CyberTapPrivacyPolicy.tsx";
import BusinessAnalyzePage from "./pages/BusinessAnalyzePage.tsx";
import FollowupPage from "./pages/FollowupPage.tsx";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "", element: <HomePage /> },
      { path: "cv", element: <CVPage /> },
      { path: "portfolio", element: <PortfolioPage /> },
      { path: "creative-web", element: <CreativeWebPage /> },
      { path: "cybertap-privacy-policy", element: <CyberTapPrivacyPolicy /> },
      { path: "business-analyze", element: <BusinessAnalyzePage /> },
      { path: "followup", element: <FollowupPage /> },
      {
        path: "*", element: <NotFound />
      }
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>
);
