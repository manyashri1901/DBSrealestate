// admin/src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ManageProperties from "./pages/ManageProperties.jsx";
import AddProperty from "./pages/AddProperty.jsx";
import EditProperty from "./pages/EditProperty.jsx";
import { AdminProtectedRoute } from "./routes/AdminProtectedRoute.jsx";

function App() {
  return (
    <>
      <Header />
      <Routes>
        {/* Public admin login */}
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Redirect root path to dashboard */}
        <Route
          path="/"
          element={
            <AdminProtectedRoute>
              <Navigate to="/dashboard" replace />
            </AdminProtectedRoute>
          }
        />

        {/* Protected admin routes */}
        <Route
          path="/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/manage-properties"
          element={
            <AdminProtectedRoute>
              <ManageProperties />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/add-property"
          element={
            <AdminProtectedRoute>
              <AddProperty />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/edit-property/:id"
          element={
            <AdminProtectedRoute>
              <EditProperty />
            </AdminProtectedRoute>
          }
        />

        {/* Fallback route */}
        <Route
          path="*"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
