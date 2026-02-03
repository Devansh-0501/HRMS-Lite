import { useState } from "react";
import api from "../services/api";
import "../styles/AttendanceForm.css";

const AttendanceForm = ({
  employees,
  selectedId,
  setSelectedId,
  onMarked,
}) => {
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  const submit = async () => {
    if (!selectedId || !date) {
      alert("Select employee and date");
      return;
    }

    await api.post("/attendance", {
      employeeId: selectedId,
      date,
      status,
    });

    setDate(""); // optional UX polish
    onMarked(); // 🔥 REFRESH UI
  };

  return (
    <div className="attendance-form">
      <select
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
      >
        <option value="">Select Employee</option>
        {employees.map((e) => (
          <option key={e._id} value={e.employeeId}>
            {e.fullName}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <select onChange={(e) => setStatus(e.target.value)}>
        <option>Present</option>
        <option>Absent</option>
      </select>

      <button onClick={submit}>Mark</button>
    </div>
  );
};

export default AttendanceForm;
