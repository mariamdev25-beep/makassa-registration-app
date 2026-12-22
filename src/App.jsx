import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    studentId: "",
    course: "",
    gender: "",
  });

  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.fullName || !form.email || !form.studentId || !form.course || !form.gender) {
      setMessage("Please fill in all fields.");
      return;
    }

    setStudents([...students, { ...form, id: Date.now() }]);
    setMessage("Student registered successfully!");
    setForm({ fullName: "", email: "", studentId: "", course: "", gender: "" });
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Student Registration</h1>
        <p>Week 2 Project • Register a new student</p>
      </header>

      <div className="card">
        <h2>Register Student</h2>
        {message && <p className="message">{message}</p>}

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter full name" />

          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter email" />

          <label>Student ID</label>
          <input type="text" name="studentId" value={form.studentId} onChange={handleChange} placeholder="e.g. STU-001" />

          <label>Course</label>
          <select name="course" value={form.course} onChange={handleChange}>
            <option value="">Select course</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Business Administration">Business Administration</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Engineering">Engineering</option>
          </select>

          <label>Gender</label>
          <div className="radio-group">
            <label><input type="radio" name="gender" value="Female" checked={form.gender === "Female"} onChange={handleChange} /> Female</label>
            <label><input type="radio" name="gender" value="Male" checked={form.gender === "Male"} onChange={handleChange} /> Male</label>
          </div>

          <button type="submit">Register Student</button>
        </form>
      </div>

      <div className="card">
        <h2>Registered Students ({students.length})</h2>
        {students.length === 0 ? (
          <p className="empty">No students registered yet.</p>
        ) : (
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>ID</th><th>Course</th><th>Gender</th><th></th></tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.fullName}</td>
                  <td>{s.email}</td>
                  <td>{s.studentId}</td>
                  <td>{s.course}</td>
                  <td>{s.gender}</td>
                  <td><button className="delete" onClick={() => handleDelete(s.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;