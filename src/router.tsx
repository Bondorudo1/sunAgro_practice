import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";

import Root from "./routes/root";
import ErrorPage from "./pages/ErrorPage";

const HomePage = lazy(() => import("./pages/HomePage"));
const AssetsPage = lazy(() => import("./pages/AssetsPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ActivityPage = lazy(() => import("./pages/ActivityPage"));
const TendersPage = lazy(() => import("./pages/TendersPage"));
const PricePage = lazy(() => import("./pages/PricePage"));
const CareerPage = lazy(() => import("./pages/CareerPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

const router = createBrowserRouter([
 {
   path: "/",
   element: <Root />,
   errorElement: <ErrorPage />,
   children: [
     {
       index: true,
       element: <HomePage />,
     },
     {
       path: "assets",
       element: <AssetsPage />,
     },
     {
       path: "about",
       element: <AboutPage />,
     },
     {
       path: "activity",
       element: <ActivityPage />,
     },
     {
       path: "tenders",
       element: <TendersPage />,
     },
     {
       path: "price",
       element: <PricePage />,
     },
     {
       path: "career",
       element: <CareerPage />,
     },
     {
       path: "contact",
       element: <ContactPage />,
     },
     // {
     //   path: '*',
     //   element: <NotFoundPage />,
     // },
   ],
 },
]);

export default router;