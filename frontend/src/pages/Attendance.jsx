import { useEffect, useState } from "react";
import api from "../services/api";
import AttendanceForm from "../components/AttendanceForm";
import AttendanceTable from "../components/AttendanceTable";
import AttendanceCalendar from "../components/AttendanceCalendar";
import "../styles/Attendance.css";

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // 🔥 NEW: present days count
  const [presentCount, setPresentCount] = useState(0);

  const fetchAttendance = async (empId) => {
    if (!empId) return;

    const params = {};
    if (from && to) {
      params.from = from;
      params.to = to;
    }

    // 🔥 FETCH BOTH records + summary
    const [recordsRes, summaryRes] = await Promise.all([
      api.get(`/attendance/${empId}`, { params }),
      api.get(`/attendance/summary/${empId}`, { params }),
    ]);

    setRecords(recordsRes.data);
    setPresentCount(summaryRes.data.totalPresent);
  };

  useEffect(() => {
    api.get("/employees").then((res) => setEmployees(res.data));
  }, []);

  useEffect(() => {
    if (!selectedId) {
      setRecords([]);
      setPresentCount(0); // 🔥 reset
      return;
    }
    fetchAttendance(selectedId);
  }, [selectedId, from, to]);

  return (
    <div className="attendance-container">
      <h2>Attendance</h2>

      <AttendanceForm
        employees={employees}
        selectedId={selectedId}
        setSelectedId={setSelectedId}
        onMarked={() => fetchAttendance(selectedId)}
      />

      {/* Date range filter */}
      {selectedId && (
        <div className="attendance-filter">
          <span>Enter Range to know No of Present days:</span>
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>
      )}

      {/* 🔥 PRESENT DAYS COUNT */}
      {selectedId && from && to && (
        <div className="present-summary">
          <strong>Total Present Days:</strong> {presentCount}
        </div>
      )}

      {/* 1️⃣ TABLE VIEW */}
      <AttendanceTable records={records} selectedId={selectedId} />

      {/* 2️⃣ CALENDAR VIEW */}
      <AttendanceCalendar
        records={records}
        selectedId={selectedId}
        from={from}
        to={to}
      />
    </div>
  );
};

export default Attendance;
