import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./styles/global.css";
import { FontSizeProvider } from "./contexts/FontSizeContext";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import VolunteersPage from "./pages/VolunteersPage";
import VolunteerFormPage from "./pages/VolunteerFormPage";
import RequestCallbackPage from "./pages/RequestCallbackPage";
import TutorialsPage from "./pages/TutorialsPage";
import AboutPage from "./pages/AboutPage";
import AdminPage from "./pages/AdminPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FontSizeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage mode="home" />} />
            <Route path="/help" element={<HomePage mode="help" />} />
            <Route path="/volunteers" element={<VolunteersPage />} />
            <Route path="/volunteer" element={<VolunteerFormPage />} />
            <Route path="/request" element={<RequestCallbackPage />} />
            <Route path="/tutorials" element={<TutorialsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<HomePage mode="home" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FontSizeProvider>
  </StrictMode>
);
