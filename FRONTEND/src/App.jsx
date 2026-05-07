import "./App.css";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoutes from "./components/ProtectedRoutes";
import Dashboard from "./pages/Dashboard";
import { Route, Routes } from "react-router-dom";
// import Inventory from "./pages/Inventory";

function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Routes Wrapper
      <Route element={<ProtectedRoutes />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/inventory" element={<Inventory />} />
      </Route> */}
      <Route path='/dashboard' element={<ProtectedRoutes><Dashboard /></ProtectedRoutes>} />
      </Routes>
    </>
  );
}

export default App;
