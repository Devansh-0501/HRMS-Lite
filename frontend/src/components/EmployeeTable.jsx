import api from "../services/api";
import "../styles/EmployeeTable.css";

const EmployeeTable = ({ employees, onDelete }) => {
  if (employees.length === 0) {
    return <p className="empty">No employees found</p>;
  }

  const handleRemove = async (id) => {
    if (!confirm("Delete employee?")) return;
    await api.delete(`/employees/${id}`);
    onDelete();
  };

  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Email</th><th>Dept</th><th>Action</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((item) => (
          <tr key={item._id}>
            <td>{item.employeeId}</td>
            <td>{item.fullName}</td>
            <td>{item.email}</td>
            <td>{item.department}</td>
            <td>
              <button onClick={() => handleRemove(item._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;
