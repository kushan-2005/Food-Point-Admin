import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./pages/AdminDashboard";
import ViewUsers from "./pages/ViewUsers";
import ViewFeedback from "./pages/ViewFeedback";
import ManageCategories from "./pages/ManageCategories";
import ManageMenu from "./pages/ManageMenu";
import ManageOrders from "./pages/ManageOrders";
import ManageApplications from "./pages/ManageApplications";

function AdminApp() {
  return (
    <BrowserRouter>
      <Routes>

        {/* DEFAULT PAGE */}
        <Route path="/" element={<AdminLogin />} />

        {/* ADMIN AUTH */}
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/adminregister" element={<AdminRegister />} />

        {/* ADMIN PANEL */}
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/admin/view-users" element={<ViewUsers />} />
        <Route path="/admin/manage-categories" element={<ManageCategories />} />
        <Route path="/admin/manage-menu" element={<ManageMenu />} />
        <Route path="/admin/manage-orders" element={<ManageOrders />} />
        <Route path="/admin/manage-applications" element={<ManageApplications />} />
        <Route path="/admin/view-feedback" element={<ViewFeedback />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AdminApp;