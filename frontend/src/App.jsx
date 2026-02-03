import { Routes, Route, NavLink } from "react-router-dom";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import "./App.css";

function App() {
  return (
    <>
      <nav>
        <NavLink to="/" end>Employees</NavLink>
        <NavLink to="/attendance">Attendance</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Employees />} />
        <Route path="/attendance" element={<Attendance />} />
      </Routes>
    </>
  );
}

export default App;
