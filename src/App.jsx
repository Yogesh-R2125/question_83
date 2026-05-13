import React, { useState, useEffect } from "react";
import "./App.css";

const App = () => {
  const [shifts, setShifts] = useState([]);
  const [formData, setFormData] = useState({
    workerName: "",
    employeeId: "",
    department: "",
    shiftType: "Morning",
    shiftDate: "",
  });
  const [message, setMessage] = useState({ text: "", type: "" });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedShifts = JSON.parse(localStorage.getItem("factoryShifts")) || [];
    setShifts(savedShifts);
  }, []);

  // Save data to localStorage when shifts change
  useEffect(() => {
    localStorage.setItem("factoryShifts", JSON.stringify(shifts));
  }, [shifts]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const showNotification = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.workerName || !formData.employeeId || !formData.shiftDate || !formData.department) {
      showNotification("Please fill in all fields", "error");
      return;
    }

    // Check if employee already has a shift on the SAME DATE
    const isDuplicate = shifts.find(
      (s) => s.employeeId === formData.employeeId && s.shiftDate === formData.shiftDate
    );

    if (isDuplicate) {
      showNotification(`Worker ${formData.employeeId} already assigned on this date!`, "error");
      return;
    }

    const newShift = {
      ...formData,
      id: Date.now(),
      status: "Assigned",
    };

    setShifts([newShift, ...shifts]);
    showNotification("Shift assigned successfully!", "success");
    
    // Reset Form
    setFormData({
      workerName: "",
      employeeId: "",
      department: "",
      shiftType: "Morning",
      shiftDate: "",
    });
  };

  const deleteShift = (id) => {
    setShifts(shifts.filter((shift) => shift.id !== id));
    showNotification("Shift removed", "success");
  };

  return (
    <div className="container">
      <header>
        <h1>Factory Shift Manager</h1>
        <p>Industrial Workforce Interface</p>
      </header>

      {message.text && (
        <div className={`notification ${message.type}`}>
          {message.text}
        </div>
      )}

      <main className="dashboard-grid">
        {/* Assignment Form */}
        <section className="form-card">
          <h2>Assign New Shift</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Worker Name</label>
              <input
                type="text"
                name="workerName"
                value={formData.workerName}
                onChange={handleInputChange}
                placeholder="Full Name"
              />
            </div>
            <div className="form-group">
              <label>Employee ID</label>
              <input
                type="text"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleInputChange}
                placeholder="EMP-123"
              />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select name="department" value={formData.department} onChange={handleInputChange}>
                <option value="">Select Department</option>
                <option value="Assembly">Assembly</option>
                <option value="Quality Control">Quality Control</option>
                <option value="Logistics">Logistics</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
            <div className="form-group">
              <label>Shift Type</label>
              <select name="shiftType" value={formData.shiftType} onChange={handleInputChange}>
                <option value="Morning">Morning (06:00 - 14:00)</option>
                <option value="Evening">Evening (14:00 - 22:00)</option>
                <option value="Night">Night (22:00 - 06:00)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Shift Date</label>
              <input
                type="date"
                name="shiftDate"
                value={formData.shiftDate}
                onChange={handleInputChange}
              />
            </div>
            <button type="submit" className="btn-submit">Assign Shift</button>
          </form>
        </section>

        {/* Display Records */}
        <section className="list-card">
          <div className="list-header">
            <h2>Current Shift Records</h2>
            <span className="badge">Total: {shifts.length}</span>
          </div>
          
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Worker (ID)</th>
                  <th>Dept.</th>
                  <th>Shift</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {shifts.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-msg">No shifts assigned yet.</td>
                  </tr>
                ) : (
                  shifts.map((shift) => (
                    <tr key={shift.id}>
                      <td>
                        <strong>{shift.workerName}</strong>
                        <br />
                        <small>{shift.employeeId}</small>
                      </td>
                      <td>{shift.department}</td>
                      <td>
                        <span className={`shift-tag ${shift.shiftType.toLowerCase()}`}>
                          {shift.shiftType}
                        </span>
                      </td>
                      <td>{shift.shiftDate}</td>
                      <td>
                        <span className="status-indicator">{shift.status}</span>
                      </td>
                      <td>
                        <button onClick={() => deleteShift(shift.id)} className="btn-delete">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;