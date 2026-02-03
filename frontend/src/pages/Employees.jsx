import { useEffect, useState } from "react";
import api from "../services/api";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import "../styles/Employees.css";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEmployees = async () => {
    const res = await api.get("/employees");
    setEmployees(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  { loading && <p className="employees-container">Loading...</p>;}

  return (
    <div className="employees-container">
      <h2>Employees</h2>
      <EmployeeForm onSuccess={fetchEmployees} />
      <EmployeeTable employees={employees} onDelete={fetchEmployees} />
    </div>
  );
};

export default Employees;
