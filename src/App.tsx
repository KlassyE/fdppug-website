import { Suspense, lazy } from "react";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { RootLayout } from "@/layouts/RootLayout";

const Home = lazy(() => import("@/pages/Home").then((m) => ({ default: m.Home })));
const About = lazy(() => import("@/pages/About").then((m) => ({ default: m.About })));
const People = lazy(() => import("@/pages/People").then((m) => ({ default: m.People })));
const Membership = lazy(() => import("@/pages/Membership").then((m) => ({ default: m.Membership })));
const Events = lazy(() => import("@/pages/Events").then((m) => ({ default: m.Events })));
const EventDetail = lazy(() => import("@/pages/EventDetail").then((m) => ({ default: m.EventDetail })));
const Resources = lazy(() => import("@/pages/Resources").then((m) => ({ default: m.Resources })));
const Publications = lazy(() => import("@/pages/Publications").then((m) => ({ default: m.Publications })));
const Gallery = lazy(() => import("@/pages/Gallery").then((m) => ({ default: m.Gallery })));
const Knowledge = lazy(() => import("@/pages/Knowledge").then((m) => ({ default: m.Knowledge })));
const News = lazy(() => import("@/pages/News").then((m) => ({ default: m.News })));
const NewsDetail = lazy(() => import("@/pages/NewsDetail").then((m) => ({ default: m.NewsDetail })));
const Community = lazy(() => import("@/pages/Community").then((m) => ({ default: m.Community })));
const Contact = lazy(() => import("@/pages/Contact").then((m) => ({ default: m.Contact })));
const Privacy = lazy(() => import("@/pages/Privacy").then((m) => ({ default: m.Privacy })));
const Cookies = lazy(() => import("@/pages/Cookies").then((m) => ({ default: m.Cookies })));
const NotFound = lazy(() => import("@/pages/NotFound").then((m) => ({ default: m.NotFound })));

function LegacyEventRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/events/${slug ?? ""}`} replace />;
}

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
      <span className="text-[12px] text-muted">Loading...</span>
    </div>
  );
}

export function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="people" element={<People />} />
          <Route path="membership" element={<Membership />} />
          <Route path="events" element={<Events />} />
          <Route path="events/:slug" element={<EventDetail />} />
          <Route path="resources" element={<Resources />} />
          <Route path="publications" element={<Publications />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="knowledge" element={<Knowledge />} />
          <Route path="news" element={<News />} />
          <Route path="news/:slug" element={<NewsDetail />} />
          <Route path="community" element={<Community />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="cookies" element={<Cookies />} />

          <Route path="event-list" element={<Navigate to="/events" replace />} />
          <Route path="team" element={<Navigate to="/people" replace />} />
          <Route path="join-the-forum" element={<Navigate to="/membership" replace />} />
          <Route path="downloads" element={<Navigate to="/publications" replace />} />
          <Route path="groups" element={<Navigate to="/community" replace />} />
          <Route path="notifications" element={<Navigate to="/news" replace />} />
          <Route path="event-details/:slug" element={<LegacyEventRedirect />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
