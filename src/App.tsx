import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/app-shell";
import { AnalyticsPage } from "./pages/analytics-page";
import { BookingsPage } from "./pages/bookings-page";
import { CustomizationPage } from "./pages/customization-page";
import { DashboardPage } from "./pages/dashboard-page";
import { FaqPage } from "./pages/faq-page";
import { TranscriptsPage } from "./pages/transcripts-page";

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="transcripts" element={<TranscriptsPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="customization" element={<CustomizationPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
