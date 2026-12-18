import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";
import ScrollToHash from "./components/ScrollToHash";
import AuthProvider from "./context/AuthProvider";
import { ProtectedRoute, PublicOnlyRoute } from "./components/RouteGuards";
import DashboardLayout from "./layouts/DashboardLayout";
import Overview from "./pages/dashboard/Overview";
import Users from "./pages/dashboard/Users";
import Roles from "./pages/dashboard/Roles";
import ActivityLogs from "./pages/dashboard/ActivityLogs";
import Settings from "./pages/dashboard/Settings";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToHash />
        <Routes>
          {/* Only for logged-out visitors: logged-in users are sent to the dashboard */}
          <Route element={<PublicOnlyRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
          </Route>

          {/* Reached from the email link, so it works whether or not you are signed in */}
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Only for logged-in users */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Overview />} />
              <Route path="users" element={<Users />} />
              <Route path="roles" element={<Roles />} />
              <Route path="activity" element={<ActivityLogs />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Route>

          {/* Anything else */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;