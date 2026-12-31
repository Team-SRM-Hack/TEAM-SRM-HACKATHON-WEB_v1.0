import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import DomainsPage from "./pages/DomainsPage";
import EventsPage from "./pages/EventsPage";
import TeamsPage from "./pages/TeamsPage";

function ScrollToTop() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    if (state?.scrollTo) return;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, state]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/domains" element={<DomainsPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
