import { useState } from "react";
import api from "../services/api";
import "../styles/EmployeeForm.css";

const EmployeeForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    employeeId: "",
    fullName: "",
    email: "",
    department: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/employees", form);
    setForm({ employeeId: "", fullName: "", email: "", department: "" });
    onSuccess();
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <input placeholder="Employee ID" value={form.employeeId}
        onChange={(e) => setForm({ ...form, employeeId: e.target.value })} />
      <input placeholder="Full Name" value={form.fullName}
        onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
      <input placeholder="Email" value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Department" value={form.department}
        onChange={(e) => setForm({ ...form, department: e.target.value })} />
      <button type="submit">Add</button>
    </form>
  );
};

export default EmployeeForm;
