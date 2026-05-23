import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import HomePage from "../pages/HomePage";
import TrackitPage from "../pages/TrackitPage";
import TickerPage from "../pages/TickerPage";
import OnDemandPage from "../pages/OnDemandPage";
import BriPage from "../pages/BriPage";
import NarrativesPage from "../pages/NarrativesPage";
import CampaignsPage from "../pages/CampaignsPage";
import TopicResearchPage from "../pages/TopicResearchPage";
import AudienceAnalysisPage from "../pages/AudienceAnalysisPage";
import ClusterAnalysisPage from "../pages/ClusterAnalysisPage";
import MessageResearchPage from "../pages/MessageResearchPage";
import NotFoundPage from "../pages/NotFoundPage";
import LandingPage from "../pages/LandingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
    errorElement: <NotFoundPage />,
  },
  {
    path: "/site/:companyId",
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "trackit",
        element: <TrackitPage />,
      },
      {
        path: "ticker",
        element: <TickerPage />,
      },
      {
        path: "on-demand",
        element: <OnDemandPage />,
      },
      {
        path: "bri",
        element: <BriPage />,
      },
      {
        path: "narratives",
        element: <NarrativesPage />,
      },
      {
        path: "campaigns",
        element: <CampaignsPage />,
      },
      {
        path: "topic-research",
        element: <TopicResearchPage />,
      },
      {
        path: "audience-analysis",
        element: <AudienceAnalysisPage />,
      },
      {
        path: "cluster-analysis",
        element: <ClusterAnalysisPage />,
      },
      {
        path: "message-research",
        element: <MessageResearchPage />,
      },
    ],
  },
]);
