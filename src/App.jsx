import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ClientLogin from "./pages/ClientLogin";
import ClientRegister from "./pages/ClientRegister";
import ClientDashboard from "./pages/ClientDashboard";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Order from "./pages/Order";
import OrderDetails from "./pages/OrderDetails";
import TrackOrder from "./pages/TrackOrder";
import OrderSuccess from "./pages/OrderSuccess";
import GetStarted from "./pages/GetStarted";
import UsersManagement from "./pages/UsersManagement";
import AddService from "./pages/AddService";
import Orders from "./pages/Orders";

import ProtectedRoute from "./routes/ProtectedRoute";
import ClientProtectedRoute from "./routes/ClientProtectedRoute";

import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ToastContainer position="top-right" theme="dark" />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/get-started" element={<GetStarted />} />

          <Route path="/client-login" element={<ClientLogin />} />

          <Route path="/client-register" element={<ClientRegister />} />

          <Route
            path="/client-dashboard"
            element={
              <ClientProtectedRoute>
                <ClientDashboard />
              </ClientProtectedRoute>
            }
          />

          <Route
            path="/services"
            element={
              <ClientProtectedRoute>
                <Services />
              </ClientProtectedRoute>
            }
          />

          <Route
            path="/portfolio/:serviceName"
            element={
              <ClientProtectedRoute>
                <Portfolio />
              </ClientProtectedRoute>
            }
          />

          <Route
            path="/order"
            element={
              <ClientProtectedRoute>
                <Order />
              </ClientProtectedRoute>
            }
          />

          <Route
            path="/order-success"
            element={
              <ClientProtectedRoute>
                <OrderSuccess />
              </ClientProtectedRoute>
            }
          />

          <Route
            path="/track-order"
            element={
              <ClientProtectedRoute>
                <TrackOrder />
              </ClientProtectedRoute>
            }
          />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/users"
            element={
              <ProtectedRoute>
                <UsersManagement />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/add-service"
            element={
              <ProtectedRoute>
                <AddService />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/order/:id"
            element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;