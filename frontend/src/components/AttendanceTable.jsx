import "../styles/AttendanceTable.css";

const AttendanceTable = ({ records, selectedId }) => {
  if (!selectedId) {
    return <p className="empty">Select an employee to view attendance</p>;
  }

  if (records.length === 0) {
    return <p className="empty">No attendance records for selected range</p>;
  }

  return (
    <>
      <h3>Attendance Records</h3>
      <table className="attendance-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
       <tbody>
  {records.map((r) => (
    <tr key={r._id}>
      <td>{r.date}</td>

      {/* 🔥 CHANGE IS HERE */}
      <td className={r.status === "Present" ? "present" : "absent"}>
        {r.status}
      </td>
    </tr>
  ))}
</tbody>

      </table>
    </>
  );
};

export default AttendanceTable;
