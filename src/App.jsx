import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ParkVehicle from "./pages/ParkVehicle";
import RemoveVehicle from "./pages/RemoveVehicle";
import ParkingStatus from "./pages/ParkingStatus";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/park"
        element={<ParkVehicle />}
      />

      <Route
        path="/remove"
        element={<RemoveVehicle />}
      />

      <Route
        path="/status"
        element={<ParkingStatus />}
      />

      <Route
        path="/settings"
        element={<Settings />}
      />

    </Routes>
  );
}

export default App;