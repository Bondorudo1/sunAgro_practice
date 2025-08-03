// src/router.jsx
import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";

import Root from "./routes/root";
import ErrorPage from "./routes/error";

// Lazy load route components for code splitting
const HomePage = lazy(() => import("./routes/home"));
const AssetsPage = lazy(() => import("./routes/assets"));
const AboutPage = lazy(() => import("./routes/about"));
const ActivityPage = lazy(() => import("./routes/activity"));
const TendersPage = lazy(() => import("./routes/tenders"));
const PricePage = lazy(() => import("./routes/price"));
const CareerPage = lazy(() => import("./routes/career"));
const ContactPage = lazy(() => import("./routes/contact"));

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