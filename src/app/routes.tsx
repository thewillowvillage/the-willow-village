import { createBrowserRouter } from "react-router";
import { lazy } from "react";
import { Root } from "./components/Root";
import { Home } from "./pages/Home";

// Route-based code splitting: each page below is downloaded only when visited,
// so the initial load is just the app shell + Home page.
const AboutUs = lazy(() => import("./pages/AboutUs").then((m) => ({ default: m.AboutUs })));
const Programs = lazy(() => import("./pages/Programs").then((m) => ({ default: m.Programs })));
const TherapySupport = lazy(() => import("./pages/TherapySupport").then((m) => ({ default: m.TherapySupport })));
const Admissions = lazy(() => import("./pages/Admissions").then((m) => ({ default: m.Admissions })));
const Gallery = lazy(() => import("./pages/Gallery").then((m) => ({ default: m.Gallery })));
const Contact = lazy(() => import("./pages/Contact").then((m) => ({ default: m.Contact })));
const FutureGoals = lazy(() => import("./pages/FutureGoals").then((m) => ({ default: m.FutureGoals })));
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));
const OurStory = lazy(() => import("./pages/AboutPages").then((m) => ({ default: m.OurStory })));
const OurTeam = lazy(() => import("./pages/AboutPages").then((m) => ({ default: m.OurTeam })));
const OurMission = lazy(() => import("./pages/AboutPages").then((m) => ({ default: m.OurMission })));
const CommunityService = lazy(() => import("./pages/AboutPages").then((m) => ({ default: m.CommunityService })));
const ApplyNow = lazy(() => import("./pages/SubPages").then((m) => ({ default: m.ApplyNow })));
const Requirements = lazy(() => import("./pages/SubPages").then((m) => ({ default: m.Requirements })));
const FeesAndScholarships = lazy(() => import("./pages/SubPages").then((m) => ({ default: m.FeesAndScholarships })));
const ExpansionPlans = lazy(() => import("./pages/SubPages").then((m) => ({ default: m.ExpansionPlans })));
const UpcomingPrograms = lazy(() => import("./pages/SubPages").then((m) => ({ default: m.UpcomingPrograms })));
const OurPartners = lazy(() => import("./pages/OurPartners").then((m) => ({ default: m.OurPartners })));
const Mou = lazy(() => import("./pages/Mou").then((m) => ({ default: m.Mou })));
const NeurodiversityCourse = lazy(() => import("./pages/NeurodiversityCourse").then((m) => ({ default: m.NeurodiversityCourse })));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <AboutUs /> },
      { path: "about/our-story", element: <OurStory /> },
      { path: "about/our-team", element: <OurTeam /> },
      { path: "about/our-mission", element: <OurMission /> },
      { path: "about/community-service", element: <CommunityService /> },
      { path: "programs", element: <Programs /> },
      { path: "therapy", element: <TherapySupport /> },
      { path: "courses/neurodiversity", element: <NeurodiversityCourse /> },
      { path: "admissions", element: <Admissions /> },
      { path: "admissions/apply", element: <ApplyNow /> },
      { path: "admissions/requirements", element: <Requirements /> },
      { path: "admissions/fees", element: <FeesAndScholarships /> },
      { path: "gallery", element: <Gallery /> },
      { path: "contact", element: <Contact /> },
      { path: "future-goals", element: <FutureGoals /> },
      { path: "future-goals/expansion", element: <ExpansionPlans /> },
      { path: "future-goals/programs", element: <UpcomingPrograms /> },
      { path: "our-partners", element: <OurPartners /> },
      { path: "mou", element: <Mou /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
