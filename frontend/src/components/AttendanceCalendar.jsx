import "../styles/AttendanceCalendar.css";

const AttendanceCalendar = ({ records, selectedId, from, to }) => {
  if (!selectedId) return null;
  if (!from || !to) return null;

  const attendanceMap = {};
  records.forEach((r) => {
    attendanceMap[r.date] = r.status;
  });

  const fromDate = new Date(from);
  const toDate = new Date(to);

  const year = fromDate.getFullYear();
  const month = fromDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="calendar-cell empty" />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const currentDate = new Date(dateStr);

    const inRange = currentDate >= fromDate && currentDate <= toDate;

    let className = "calendar-cell";
    if (!inRange) className += " disabled";
    else if (attendanceMap[dateStr] === "Present") className += " present";
    else if (attendanceMap[dateStr] === "Absent") className += " absent";

    cells.push(
      <div key={dateStr} className={className}>
        <span className="day">{day}</span>
      </div>
    );
  }

  return (
    <>
      <h3>Calendar View</h3>
      <div className="calendar">
        <div className="calendar-header">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="calendar-day-header">{d}</div>
          ))}
        </div>
        <div className="calendar-grid">{cells}</div>
      </div>
    </>
  );
};

export default AttendanceCalendar;
