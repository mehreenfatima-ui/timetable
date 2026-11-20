
import React, { useState } from "react";

const menuItems = [
  { name: "Dashboard", icon: "bi-grid" },
  { name: "Teachers", icon: "bi-people" },
  { name: "Subject Allocation", icon: "bi-journal-text" },
  { name: "External Schedules", icon: "bi-calendar-week" },
  { name: "Room Management", icon: "bi-building" },
  { name: "University Settings", icon: "bi-gear" },
  { name: "Semester Off-Days", icon: "bi-calendar-x" },
  { name: "Generate Timetable", icon: "bi-magic" },
  { name: "Clash Detection", icon: "bi-exclamation-triangle" },
  { name: "Timetables", icon: "bi-calendar3" },
  { name: "Reports", icon: "bi-file-earmark-bar-graph" }
];

const initialTeachers = [
  { id: "T001", name: "Ali Ahmed", department: "CS", email: "ali@university.edu" },
  { id: "T002", name: "Sara Khan", department: "IT", email: "sara@university.edu" },
  { id: "T003", name: "Ahmed Raza", department: "CS", email: "ahmed@university.edu" }
];

const initialRooms = [
  { id: "R101", name: "Room 101", capacity: 40, type: "Classroom" },
  { id: "R102", name: "Room 102", capacity: 50, type: "Classroom" },
  { id: "L101", name: "Lab 1", capacity: 30, type: "Computer Lab" }
];

const initialAllocations = [
  { teacher: "Ali Ahmed", subject: "Database Systems", semester: "BSCS 3", lectures: 3 },
  { teacher: "Sara Khan", subject: "Data Structures", semester: "BSCS 2", lectures: 3 },
  { teacher: "Ahmed Raza", subject: "Operating Systems", semester: "BSCS 4", lectures: 3 }
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [teachers, setTeachers] = useState(initialTeachers);
  const [rooms, setRooms] = useState(initialRooms);
  const [allocations, setAllocations] = useState(initialAllocations);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState("");

  const [form, setForm] = useState({
    name: "",
    department: "CS",
    email: "",
    capacity: "",
    type: "Classroom",
    subject: "",
    teacher: "",
    semester: "BSCS 1",
    lectures: 3
  });

  const notify = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(""), 3000);
  };

  const openForm = () => {
    setForm({
      name: "",
      department: "CS",
      email: "",
      capacity: "",
      type: "Classroom",
      subject: "",
      teacher: "",
      semester: "BSCS 1",
      lectures: 3
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (activePage === "Teachers") {
      setTeachers([
        ...teachers,
        {
          id: "T" + String(teachers.length + 1).padStart(3, "0"),
          name: form.name,
          department: form.department,
          email: form.email
        }
      ]);
      notify("Teacher added successfully!");
    }

    if (activePage === "Room Management") {
      setRooms([
        ...rooms,
        {
          id: "R" + String(rooms.length + 101),
          name: form.name,
          capacity: form.capacity,
          type: form.type
        }
      ]);
      notify("Room added successfully!");
    }

    if (activePage === "Subject Allocation") {
      setAllocations([
        ...allocations,
        {
          teacher: form.teacher,
          subject: form.subject,
          semester: form.semester,
          lectures: form.lectures
        }
      ]);
      notify("Subject allocated successfully!");
    }

    setShowForm(false);
  };

  const filteredTeachers = teachers.filter((t) =>
    `${t.name} ${t.department} ${t.id}`.toLowerCase().includes(search.toLowerCase())
  );

  const filteredRooms = rooms.filter((r) =>
    `${r.name} ${r.type}`.toLowerCase().includes(search.toLowerCase())
  );

  const filteredAllocations = allocations.filter((a) =>
    `${a.subject} ${a.teacher} ${a.semester}`.toLowerCase().includes(search.toLowerCase())
  );

  const renderDashboard = () => (
    <>
      <div className="welcome-banner">
        <div>
          <h2>Welcome to University Timetable Optimizer!</h2>
          <p>Manage your university scheduling in one place.</p>
        </div>
        <i className="bi bi-calendar2-check banner-icon"></i>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Teachers" value={teachers.length} icon="bi-people" color="purple" />
        <StatCard title="Total Semesters" value="8" icon="bi-mortarboard" color="blue" />
        <StatCard title="Total Rooms" value={rooms.length} icon="bi-building" color="orange" />
        <StatCard title="Unresolved Clashes" value="0" icon="bi-exclamation-circle" color="green" />
      </div>

      <div className="content-grid">
        <div className="panel">
          <h5>Quick Actions</h5>
          <p className="muted">Access important operations quickly.</p>
          <div className="quick-actions">
            {[
              ["Add Teacher", "Teachers", "bi-person-plus"],
              ["Manage Rooms", "Room Management", "bi-building-add"],
              ["Generate Timetable", "Generate Timetable", "bi-calendar-plus"],
              ["View Timetables", "Timetables", "bi-calendar-week"]
            ].map(([label, page, icon]) => (
              <button className="quick-action" key={page} onClick={() => {
                setActivePage(page);
                setSearch("");
                setShowForm(false);
              }}>
                <i className={`bi ${icon}`}></i>
                <span>{label}</span>
                <i className="bi bi-arrow-right"></i>
              </button>
            ))}
          </div>
        </div>

        <div className="panel">
          <h5>System Overview</h5>
          <p className="muted">Current project status</p>
          <div className="overview-row">
            <span>Teacher records</span><strong>{teachers.length}</strong>
          </div>
          <div className="overview-row">
            <span>Room records</span><strong>{rooms.length}</strong>
          </div>
          <div className="overview-row">
            <span>Subject allocations</span><strong>{allocations.length}</strong>
          </div>
          <div className="overview-row">
            <span>Scheduling status</span><span className="status-badge">Ready</span>
          </div>
        </div>
      </div>
    </>
  );

  const renderTeachers = () => (
    <DataTable
      title="Teacher Management"
      subtitle="Add and manage department teachers."
      button="Add Teacher"
      onAdd={openForm}
      search={search}
      setSearch={setSearch}
      headers={["Teacher ID", "Name", "Department", "Email"]}
      rows={filteredTeachers.map(t => [t.id, t.name, t.department, t.email])}
    />
  );

  const renderRooms = () => (
    <DataTable
      title="Room Management"
      subtitle="Manage classrooms and computer laboratories."
      button="Add Room"
      onAdd={openForm}
      search={search}
      setSearch={setSearch}
      headers={["Room ID", "Room Name", "Capacity", "Room Type"]}
      rows={filteredRooms.map(r => [r.id, r.name, r.capacity, r.type])}
    />
  );

  const renderAllocation = () => (
    <DataTable
      title="Subject Allocation"
      subtitle="Assign subjects to teachers and semesters."
      button="Add Allocation"
      onAdd={openForm}
      search={search}
      setSearch={setSearch}
      headers={["Teacher", "Subject", "Semester", "Lectures / Week"]}
      rows={filteredAllocations.map(a => [a.teacher, a.subject, a.semester, a.lectures])}
    />
  );

  const renderExternal = () => (
    <div className="panel">
      <PageHeading title="External Teacher Schedules" subtitle="Upload teaching schedules from other university departments." />
      <div className="upload-box">
        <i className="bi bi-cloud-arrow-up"></i>
        <h5>Upload External Timetable</h5>
        <p>Choose an Excel or CSV file containing teacher IDs, departments, days and occupied time slots.</p>
        <label className="primary-btn">
          <i className="bi bi-upload"></i> Choose File
          <input type="file" accept=".csv,.xlsx,.xls" hidden
            onChange={(e) => e.target.files[0] && notify("File selected: " + e.target.files[0].name + ". Backend import is not connected yet.")} />
        </label>
      </div>
      <p className="muted mt-3">External timetable records will appear here after backend integration.</p>
    </div>
  );

  const renderSettings = () => (
    <div className="panel">
      <PageHeading title="University Settings" subtitle="Configure university working hours and lecture periods." />
      <div className="settings-grid">
        <div>
          <label>University Opening Time</label>
          <input type="time" className="form-control" defaultValue="08:00" />
        </div>
        <div>
          <label>University Closing Time</label>
          <input type="time" className="form-control" defaultValue="16:00" />
        </div>
        <div>
          <label>Lecture Duration</label>
          <select className="form-select" defaultValue="60">
            <option value="60">1 Hour</option>
            <option value="90">1.5 Hours</option>
            <option value="120">2 Hours</option>
          </select>
        </div>
        <div>
          <label>Break Start</label>
          <input type="time" className="form-control" defaultValue="12:00" />
        </div>
        <div>
          <label>Break End</label>
          <input type="time" className="form-control" defaultValue="13:00" />
        </div>
      </div>
      <button className="primary-btn mt-4" onClick={() => notify("Settings saved in frontend demo!")}>
        <i className="bi bi-check2-circle"></i> Save Settings
      </button>
    </div>
  );

  const renderOffDays = () => (
    <div className="panel">
      <PageHeading title="Semester Off-Day Management" subtitle="Select weekly holidays separately for each semester." />
      <OffDaySelector notify={notify} />
    </div>
  );

  const renderGenerate = () => (
    <div className="panel">
      <PageHeading title="Generate Timetable" subtitle="Create an initial timetable for all semesters." />
      <div className="generate-box">
        <i className="bi bi-calendar2-plus"></i>
        <h4>Ready to Generate?</h4>
        <p>The scheduling engine will use teacher allocations, external schedules, room availability and university timings.</p>
        <button className="primary-btn" onClick={() => notify("Demo only: Connect the backend scheduling algorithm to generate a real timetable.")}>
          <i className="bi bi-magic"></i> Generate Initial Timetable
        </button>
      </div>
    </div>
  );

  const renderClashes = () => (
    <div className="panel">
      <PageHeading title="Clash Detection" subtitle="Review scheduling conflicts and validation results." />
      <div className="success-message">
        <i className="bi bi-check-circle-fill"></i>
        <div>
          <h5>No demo clashes found</h5>
          <p>Connect the backend clash detection engine to display actual teacher, room and semester conflicts.</p>
        </div>
      </div>
      <div className="stats-grid small-stats">
        <StatCard title="Teacher Clashes" value="0" icon="bi-people" color="purple" />
        <StatCard title="Room Clashes" value="0" icon="bi-building" color="blue" />
        <StatCard title="Semester Clashes" value="0" icon="bi-mortarboard" color="orange" />
      </div>
    </div>
  );

  const renderTimetables = () => (
    <div className="panel">
      <PageHeading title="Semester Timetables" subtitle="View weekly schedules for different semesters." />
      <TimetableView />
    </div>
  );

  const renderReports = () => (
    <div className="panel">
      <PageHeading title="Reports & Downloads" subtitle="Access timetable and scheduling reports." />
      <div className="report-list">
        {["Semester-wise Timetable", "Teacher-wise Timetable", "Room-wise Schedule", "Clash Detection Report", "Subject Allocation Report"].map((item, index) => (
          <div className="report-item" key={item}>
            <i className="bi bi-file-earmark-pdf"></i>
            <span>{item}</span>
            <button className="outline-btn" onClick={() => notify("PDF/Excel export will be available after backend integration.")}>Export</button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard": return renderDashboard();
      case "Teachers": return renderTeachers();
      case "Subject Allocation": return renderAllocation();
      case "External Schedules": return renderExternal();
      case "Room Management": return renderRooms();
      case "University Settings": return renderSettings();
      case "Semester Off-Days": return renderOffDays();
      case "Generate Timetable": return renderGenerate();
      case "Clash Detection": return renderClashes();
      case "Timetables": return renderTimetables();
      case "Reports": return renderReports();
      default: return renderDashboard();
    }
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><i className="bi bi-calendar2-check"></i></div>
          <div>
            <h5>UniSchedule</h5>
            <small>Timetable Optimizer</small>
          </div>
        </div>

        <div className="menu-label">MAIN MENU</div>
        <nav>
          {menuItems.map(item => (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? "active" : ""}`}
              onClick={() => {
                setActivePage(item.name);
                setSearch("");
                setShowForm(false);
              }}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <i className="bi bi-mortarboard"></i>
          <span>University Management System</span>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <h5>{activePage}</h5>
            <small>University Timetable Optimizer / {activePage}</small>
          </div>
          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div><strong>Administrator</strong><small>Admin Panel</small></div>
          </div>
        </header>

        <section className="page-content">
          {notification && <div className="notification"><i className="bi bi-check-circle"></i> {notification}</div>}
          {renderPage()}
        </section>
      </main>

      {showForm && (
        <div className="modal-backdrop-custom" onClick={() => setShowForm(false)}>
          <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-heading">
              <h5>
                {activePage === "Teachers" ? "Add New Teacher" :
                 activePage === "Room Management" ? "Add New Room" : "Add Subject Allocation"}
              </h5>
              <button className="close-btn" onClick={() => setShowForm(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              {activePage === "Teachers" && <>
                <label>Teacher Name</label>
                <input required className="form-control mb-3" value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})} />
                <label>Email Address</label>
                <input required type="email" className="form-control mb-3" value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})} />
                <label>Department</label>
                <select className="form-select mb-3" value={form.department}
                  onChange={e => setForm({...form, department: e.target.value})}>
                  <option>CS</option><option>IT</option><option>Mathematics</option><option>Physics</option><option>Software Engineering</option>
                </select>
              </>}

              {activePage === "Room Management" && <>
                <label>Room Name</label>
                <input required className="form-control mb-3" value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})} />
                <label>Capacity</label>
                <input required type="number" min="1" className="form-control mb-3" value={form.capacity}
                  onChange={e => setForm({...form, capacity: e.target.value})} />
                <label>Room Type</label>
                <select className="form-select mb-3" value={form.type}
                  onChange={e => setForm({...form, type: e.target.value})}>
                  <option>Classroom</option><option>Computer Lab</option>
                </select>
              </>}

              {activePage === "Subject Allocation" && <>
                <label>Teacher</label>
                <select required className="form-select mb-3" value={form.teacher}
                  onChange={e => setForm({...form, teacher: e.target.value})}>
                  <option value="">Select Teacher</option>
                  {teachers.map(t => <option key={t.id}>{t.name}</option>)}
                </select>
                <label>Subject Name</label>
                <input required className="form-control mb-3" value={form.subject}
                  onChange={e => setForm({...form, subject: e.target.value})} />
                <label>Semester</label>
                <select className="form-select mb-3" value={form.semester}
                  onChange={e => setForm({...form, semester: e.target.value})}>
                  {Array.from({length: 8}, (_, i) => <option key={i}>BSCS {i + 1}</option>)}
                  {Array.from({length: 8}, (_, i) => <option key={i}>BSIT {i + 1}</option>)}
                </select>
                <label>Lectures Per Week</label>
                <input required type="number" min="1" className="form-control mb-3" value={form.lectures}
                  onChange={e => setForm({...form, lectures: Number(e.target.value)})} />
              </>}

              <div className="modal-actions">
                <button type="button" className="outline-btn" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="primary-btn">Save Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div>
        <p>{title}</p>
        <h3>{value}</h3>
      </div>
      <div className={`stat-icon ${color}`}><i className={`bi ${icon}`}></i></div>
    </div>
  );
}

function PageHeading({ title, subtitle }) {
  return <div className="page-heading"><div><h4>{title}</h4><p>{subtitle}</p></div></div>;
}

function DataTable({ title, subtitle, button, onAdd, search, setSearch, headers, rows }) {
  return (
    <div className="panel">
      <div className="table-heading">
        <div><h4>{title}</h4><p>{subtitle}</p></div>
        <button className="primary-btn" onClick={onAdd}><i className="bi bi-plus-lg"></i> {button}</button>
      </div>
      <input className="form-control search-input" placeholder="Search records..."
        value={search} onChange={e => setSearch(e.target.value)} />
      <div className="table-responsive">
        <table className="table custom-table">
          <thead><tr>{headers.map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.length ? rows.map((row, i) => (
              <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
            )) : <tr><td colSpan={headers.length} className="text-center py-4">No records found.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="muted">{rows.length} record(s) displayed</p>
    </div>
  );
}

function OffDaySelector({ notify }) {
  const [semester, setSemester] = useState("BSCS 1");
  const [days, setDays] = useState([]);

  const toggleDay = (day) => {
    setDays(current => current.includes(day)
      ? current.filter(d => d !== day)
      : current.length < 2 ? [...current, day] : current);
  };

  return (
    <div className="offday-content">
      <label>Select Semester</label>
      <select className="form-select semester-select" value={semester}
        onChange={e => {setSemester(e.target.value); setDays([]);}}>
        {["BSCS 1","BSCS 2","BSCS 3","BSCS 4","BSCS 5","BSCS 6","BSCS 7","BSCS 8",
          "BSIT 1","BSIT 2","BSIT 3","BSIT 4","BSIT 5","BSIT 6","BSIT 7","BSIT 8"].map(s => <option key={s}>{s}</option>)}
      </select>
      <h6 className="mt-4">Select up to two off-days</h6>
      <div className="days-grid">
        {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map(day => (
          <button key={day} onClick={() => toggleDay(day)}
            className={`day-option ${days.includes(day) ? "selected" : ""}`}>
            {day}
            {days.includes(day) && <i className="bi bi-check-circle-fill"></i>}
          </button>
        ))}
      </div>
      <p className="muted mt-3">Selected: {days.length}/2</p>
      <button className="primary-btn" onClick={() => notify(`${days.join(", ") || "No"} off-days selected for ${semester}. Backend adjustment is not connected yet.`)}>
        Save Off-Day Settings
      </button>
    </div>
  );
}

function TimetableView() {
  const [semester, setSemester] = useState("BSCS 1");
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const periods = ["8–9 AM", "9–10 AM", "10–11 AM", "11–12 PM", "12–1 PM", "1–2 PM", "2–3 PM", "3–4 PM"];
  const sample = [
    ["Programming", "Calculus", "English", "DLD", "Break", "Free", "Free", "Free"],
    ["English", "ICT", "DLD", "Free", "Break", "Programming", "Free", "Free"],
    ["Calculus", "Programming", "Free", "English", "Break", "ICT", "Free", "Free"],
    ["ICT", "English", "Calculus", "Programming", "Break", "DLD", "Free", "Free"],
    ["Programming", "DLD", "Calculus", "Free", "Break", "English", "Free", "Free"]
  ];

  return (
    <>
      <label>Select Semester</label>
      <select className="form-select semester-select mb-4" value={semester}
        onChange={e => setSemester(e.target.value)}>
        {Array.from({length: 8}, (_, i) => <option key={i}>BSCS {i + 1}</option>)}
        {Array.from({length: 8}, (_, i) => <option key={i}>BSIT {i + 1}</option>)}
      </select>
      <div className="table-responsive">
        <table className="table timetable-table">
          <thead><tr><th>Time</th>{days.map(d => <th key={d}>{d}</th>)}</tr></thead>
          <tbody>
            {periods.map((p, i) => (
              <tr key={p}>
                <th>{p}</th>
                {days.map((d, j) => (
                  <td key={d}>
                    {i === 4
                      ? <span className="break-cell">BREAK</span>
                      : <span className={sample[j][i] === "Free" ? "free-cell" : "class-cell"}>{sample[j][i]}</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted">Illustrative sample timetable for {semester}. Actual schedules will come from the backend.</p>
    </>
  );
}

export default App;
