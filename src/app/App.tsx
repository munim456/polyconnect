import { Route, Routes } from "react-router";
import { AppProvider } from "./context/AppContext";
import { Layout } from "./layout/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { SupplierPage } from "./pages/SupplierPage";
import { BuyerPage } from "./pages/BuyerPage";
import { MatchFeedPage } from "./pages/MatchFeedPage";
import { AdminPage } from "./pages/AdminPage";

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route
            path="supplier"
            element={
              <ProtectedRoute role="supplier">
                <SupplierPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="buyer"
            element={
              <ProtectedRoute role="buyer">
                <BuyerPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="match-feed"
            element={
              <ProtectedRoute role="buyer">
                <MatchFeedPage />
              </ProtectedRoute>
            }
          />
          <Route path="admin" element={<AdminPage />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}
