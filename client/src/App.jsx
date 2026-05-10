import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  Clock,
  Edit3,
  FileText,
  GraduationCap,
  IndianRupee,
  LogOut,
  Megaphone,
  Plus,
  Save,
  School,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserRound,
  Users,
  X
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { apiRequest, clearStoredAuth, getStoredAuth, setStoredAuth } from './api';

const blankStaff = {
  name: '',
  email: '',
  phone: '',
  employeeId: '',
  department: '',
  subject: '',
  qualification: '',
  status: 'Active'
};

const blankStudent = {
  name: '',
  email: '',
  phone: '',
  rollNumber: '',
  className: '',
  section: '',
  parentName: '',
  parentPhone: '',
  address: '',
  dateOfBirth: '',
  fee: { total: 0, paid: 0, dueDate: '', status: 'Pending' },
  status: 'Active'
};

function formatDate(value) {
  if (!value) return 'Not set';
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(new Date(value));
}

function money(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value || 0);
}

function Field({ label, value, onChange, type = 'text', options }) {
  const normalizedOptions = options?.map((option) => (
    typeof option === 'string' ? { label: option, value: option } : option
  ));

  return (
    <label className="field">
      <span>{label}</span>
      {options ? (
        <select value={value ?? ''} onChange={(event) => onChange(event.target.value)}>
          {normalizedOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input type={type} value={value ?? ''} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

function Stat({ icon: Icon, label, value, tone }) {
  return (
    <article className={`stat ${tone}`}>
      <Icon size={22} />
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </article>
  );
}

function Login({ onLogin }) {
  const [form, setForm] = useState({ email: 'admin@school.local', password: 'password123' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const auth = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(form)
      });
      setStoredAuth(auth);
      onLogin(auth);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-screen">
      <section className="login-art" aria-label="School campus">
        <div className="campus-sky">
          <span />
          <span />
        </div>
        <div className="campus-building">
          <div className="roof" />
          <div className="clock">SMS</div>
          <div className="windows">
            {Array.from({ length: 12 }).map((_, index) => (
              <i key={index} />
            ))}
          </div>
        </div>
      </section>
      <section className="login-panel">
        <div className="brand">
          <School />
          <div>
            <span>Bright Future Academy</span>
            <strong>School Management System</strong>
          </div>
        </div>
        <form onSubmit={submit} className="login-form">
          <Field label="Email" value={form.email} onChange={(email) => setForm({ ...form, email })} type="email" />
          <Field label="Password" value={form.password} onChange={(password) => setForm({ ...form, password })} type="password" />
          {error && <p className="error">{error}</p>}
          <button className="primary" disabled={loading}>
            <ShieldCheck size={18} />
            {loading ? 'Signing in' : 'Login'}
          </button>
        </form>
        <div className="demo-logins">
          <button type="button" onClick={() => setForm({ email: 'admin@school.local', password: 'password123' })}>Admin</button>
          <button type="button" onClick={() => setForm({ email: 'staff@school.local', password: 'password123' })}>Staff</button>
          <button type="button" onClick={() => setForm({ email: 'student@school.local', password: 'password123' })}>User</button>
        </div>
      </section>
    </main>
  );
}

function Shell({ auth, children, onLogout, active, setActive }) {
  const nav = auth.user.role === 'admin'
    ? ['Overview', 'Staff', 'Students', 'Attendance', 'Results', 'Fees', 'Materials', 'Updates', 'Announcements', 'Timetable', 'Exams', 'Assignments', 'Leave', 'Reports', 'Profile']
    : auth.user.role === 'staff'
      ? ['Students', 'Attendance', 'Results', 'Materials', 'Updates', 'Announcements', 'Timetable', 'Exams', 'Assignments', 'Leave', 'Profile']
      : ['Overview', 'Attendance', 'Results', 'Materials', 'Updates', 'Announcements', 'Timetable', 'Exams', 'Assignments', 'Leave', 'Fees', 'Profile'];

  const icons = { Overview: BarChart3, Staff: Users, Students: GraduationCap, Attendance: CalendarCheck, Results: ClipboardList, Materials: BookOpen, Updates: Megaphone, Announcements: Megaphone, Timetable: Clock, Exams: FileText, Assignments: ClipboardList, Leave: CalendarCheck, Fees: IndianRupee, Reports: FileText, Profile: UserRound };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand compact">
          <School />
          <div>
            <span>SMS</span>
            <strong>Academy</strong>
          </div>
        </div>
        <nav>
          {nav.map((item) => {
            const Icon = icons[item];
            return (
              <button key={item} className={active === item ? 'active' : ''} onClick={() => setActive(item)}>
                <Icon size={18} />
                {item}
              </button>
            );
          })}
        </nav>
        <button className="logout" onClick={onLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>
      <section className="workspace">
        <header className="topbar">
          <div>
            <span className="eyebrow">{auth.user.role} portal</span>
            <h1>{active}</h1>
          </div>
          <div className="profile-pill" style={{ '--avatar': auth.user.avatarColor }}>
            <span>{auth.user.name.charAt(0)}</span>
            <div>
              <strong>{auth.user.name}</strong>
              <small>{auth.user.email}</small>
            </div>
          </div>
        </header>
        {children}
      </section>
    </div>
  );
}

function AdminDashboard({ active }) {
  const [summary, setSummary] = useState(null);
  const [staff, setStaff] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [results, setResults] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [exams, setExams] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [staffForm, setStaffForm] = useState(blankStaff);
  const [studentForm, setStudentForm] = useState(blankStudent);
  const [editingStaffId, setEditingStaffId] = useState(null);
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [query, setQuery] = useState('');

  async function load() {
    const [summaryData, staffData, studentData, attendanceData, resultData, materialData, updateData, announcementData, timetableData, examData, assignmentData, leaveData] = await Promise.all([
      apiRequest('/admin/summary'),
      apiRequest('/admin/staff'),
      apiRequest('/admin/students'),
      apiRequest('/staff/attendance'),
      apiRequest('/staff/results'),
      apiRequest('/staff/materials'),
      apiRequest('/staff/updates'),
      apiRequest('/staff/announcements'),
      apiRequest('/staff/timetable'),
      apiRequest('/staff/exams'),
      apiRequest('/staff/assignments'),
      apiRequest('/staff/leave-requests')
    ]);
    setSummary(summaryData);
    setStaff(staffData);
    setStudents(studentData);
    setAttendance(attendanceData);
    setResults(resultData);
    setMaterials(materialData);
    setUpdates(updateData);
    setAnnouncements(announcementData);
    setTimetable(timetableData);
    setExams(examData);
    setAssignments(assignmentData);
    setLeaveRequests(leaveData);
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const filteredStudents = useMemo(() => students.filter((student) => `${student.user.name} ${student.rollNumber} ${student.className}`.toLowerCase().includes(query.toLowerCase())), [students, query]);

  async function saveStaff(event) {
    event.preventDefault();
    await apiRequest(editingStaffId ? `/admin/staff/${editingStaffId}` : '/admin/staff', {
      method: editingStaffId ? 'PUT' : 'POST',
      body: JSON.stringify(staffForm)
    });
    setStaffForm(blankStaff);
    setEditingStaffId(null);
    await load();
  }

  async function saveStudent(event) {
    event.preventDefault();
    await apiRequest(editingStudentId ? `/admin/students/${editingStudentId}` : '/admin/students', {
      method: editingStudentId ? 'PUT' : 'POST',
      body: JSON.stringify(studentForm)
    });
    setStudentForm(blankStudent);
    setEditingStudentId(null);
    await load();
  }

  function editStaff(item) {
    setEditingStaffId(item._id);
    setStaffForm({
      name: item.user.name,
      email: item.user.email,
      phone: item.user.phone || '',
      employeeId: item.employeeId,
      department: item.department,
      subject: item.subject,
      qualification: item.qualification || '',
      status: item.status
    });
  }

  function editStudent(student) {
    setEditingStudentId(student._id);
    setStudentForm({
      name: student.user.name,
      email: student.user.email,
      phone: student.user.phone || '',
      rollNumber: student.rollNumber,
      className: student.className,
      section: student.section,
      parentName: student.parentName,
      parentPhone: student.parentPhone,
      address: student.address || '',
      dateOfBirth: student.dateOfBirth ? student.dateOfBirth.slice(0, 10) : '',
      fee: {
        total: student.fee?.total || 0,
        paid: student.fee?.paid || 0,
        dueDate: student.fee?.dueDate ? student.fee.dueDate.slice(0, 10) : '',
        status: student.fee?.status || 'Pending'
      },
      status: student.status
    });
  }

  function cancelStaffEdit() {
    setEditingStaffId(null);
    setStaffForm(blankStaff);
  }

  function cancelStudentEdit() {
    setEditingStudentId(null);
    setStudentForm(blankStudent);
  }

  async function deleteStaff(id) {
    await apiRequest(`/admin/staff/${id}`, { method: 'DELETE' });
    await load();
  }

  async function deleteStudent(id) {
    await apiRequest(`/admin/students/${id}`, { method: 'DELETE' });
    await load();
  }

  if (active === 'Overview') {
    const paidFees = students.filter((student) => student.fee?.status === 'Paid').length;
    return (
      <div className="panel-stack">
        <div className="stats-grid">
          <Stat icon={GraduationCap} label="Students" value={summary?.students ?? 0} tone="blue" />
          <Stat icon={Users} label="Staff" value={summary?.staff ?? 0} tone="green" />
          <Stat icon={IndianRupee} label="Pending fees" value={summary?.pendingFees ?? 0} tone="orange" />
          <Stat icon={BookOpen} label="Materials" value={summary?.materials ?? 0} tone="violet" />
        </div>
        <div className="quick-grid">
          <Info label="Attendance entries" value={attendance.length} />
          <Info label="Result records" value={results.length} />
          <Info label="Paid accounts" value={paidFees} />
          <Info label="Class updates" value={updates.length} />
        </div>
        <section className="data-panel">
          <h2>Recent Students</h2>
          <RecordTable rows={students.slice(0, 5)} columns={['Student', 'Roll No', 'Class', 'Fee']} render={(student) => [student.user.name, student.rollNumber, `${student.className}-${student.section}`, student.fee.status]} />
        </section>
      </div>
    );
  }

  if (active === 'Staff') {
    return (
      <div className="split-layout">
        <form className="data-panel form-grid" onSubmit={saveStaff}>
          <div className="form-title">
            <h2>{editingStaffId ? 'Update Staff' : 'Create Staff'}</h2>
            {editingStaffId && <button className="ghost-button" type="button" onClick={cancelStaffEdit}><X size={16} />Cancel</button>}
          </div>
          <Field label="Name" value={staffForm.name} onChange={(name) => setStaffForm({ ...staffForm, name })} />
          <Field label="Email" value={staffForm.email} onChange={(email) => setStaffForm({ ...staffForm, email })} type="email" />
          <Field label="Phone" value={staffForm.phone} onChange={(phone) => setStaffForm({ ...staffForm, phone })} />
          <Field label="Employee ID" value={staffForm.employeeId} onChange={(employeeId) => setStaffForm({ ...staffForm, employeeId })} />
          <Field label="Department" value={staffForm.department} onChange={(department) => setStaffForm({ ...staffForm, department })} />
          <Field label="Subject" value={staffForm.subject} onChange={(subject) => setStaffForm({ ...staffForm, subject })} />
          <Field label="Qualification" value={staffForm.qualification} onChange={(qualification) => setStaffForm({ ...staffForm, qualification })} />
          <Field label="Status" value={staffForm.status} options={['Active', 'On Leave', 'Inactive']} onChange={(status) => setStaffForm({ ...staffForm, status })} />
          <button className="primary">{editingStaffId ? <Save size={18} /> : <Plus size={18} />}{editingStaffId ? 'Update Staff' : 'Create Staff'}</button>
        </form>
        <section className="data-panel">
          <h2>Staff Records</h2>
          <div className="record-list">
            {staff.map((item) => (
              <RecordCard key={item._id} title={item.user.name} meta={`${item.employeeId} - ${item.subject}`} tag={item.status} onEdit={() => editStaff(item)} onDelete={() => deleteStaff(item._id)} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (active === 'Students' || active === 'Fees') {
    return (
      <div className="split-layout wide">
        {active === 'Students' && (
          <form className="data-panel form-grid" onSubmit={saveStudent}>
            <div className="form-title">
              <h2>{editingStudentId ? 'Update Student' : 'Create Student'}</h2>
              {editingStudentId && <button className="ghost-button" type="button" onClick={cancelStudentEdit}><X size={16} />Cancel</button>}
            </div>
            <Field label="Name" value={studentForm.name} onChange={(name) => setStudentForm({ ...studentForm, name })} />
            <Field label="Email" value={studentForm.email} onChange={(email) => setStudentForm({ ...studentForm, email })} type="email" />
            <Field label="Phone" value={studentForm.phone} onChange={(phone) => setStudentForm({ ...studentForm, phone })} />
            <Field label="Roll Number" value={studentForm.rollNumber} onChange={(rollNumber) => setStudentForm({ ...studentForm, rollNumber })} />
            <Field label="Class" value={studentForm.className} onChange={(className) => setStudentForm({ ...studentForm, className })} />
            <Field label="Section" value={studentForm.section} onChange={(section) => setStudentForm({ ...studentForm, section })} />
            <Field label="Parent Name" value={studentForm.parentName} onChange={(parentName) => setStudentForm({ ...studentForm, parentName })} />
            <Field label="Parent Phone" value={studentForm.parentPhone} onChange={(parentPhone) => setStudentForm({ ...studentForm, parentPhone })} />
            <Field label="Address" value={studentForm.address} onChange={(address) => setStudentForm({ ...studentForm, address })} />
            <Field label="Fee Total" value={studentForm.fee.total} type="number" onChange={(total) => setStudentForm({ ...studentForm, fee: { ...studentForm.fee, total: Number(total) } })} />
            <Field label="Status" value={studentForm.status} options={['Active', 'Transferred', 'Inactive']} onChange={(status) => setStudentForm({ ...studentForm, status })} />
            <button className="primary">{editingStudentId ? <Save size={18} /> : <Plus size={18} />}{editingStudentId ? 'Update Student' : 'Create Student'}</button>
          </form>
        )}
        <section className="data-panel">
          <div className="panel-heading">
            <h2>{active === 'Fees' ? 'Fee Details' : 'Student Records'}</h2>
            <label className="search"><Search size={16} /><input placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          </div>
          <div className="record-list">
            {filteredStudents.map((student) => active === 'Fees' ? (
              <FeeEditor key={student._id} student={student} onSave={load} />
            ) : (
              <RecordCard
                key={student._id}
                title={student.user.name}
                meta={`${student.rollNumber} - Class ${student.className}-${student.section}`}
                tag={student.status}
                onEdit={() => editStudent(student)}
                onDelete={() => deleteStudent(student._id)}
              />
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (active === 'Attendance') {
    return (
      <section className="data-panel">
        <h2>Attendance Register</h2>
        <RecordTable rows={attendance} columns={['Student', 'Roll No', 'Date', 'Status', 'Remarks']} render={(item) => [item.student?.user?.name, item.student?.rollNumber, formatDate(item.date), item.status, item.remarks || '-']} />
      </section>
    );
  }

  if (active === 'Results') {
    return (
      <section className="data-panel">
        <h2>Academic Results</h2>
        <RecordTable rows={results} columns={['Student', 'Subject', 'Exam', 'Marks', 'Grade']} render={(item) => [item.student?.user?.name, item.subject, item.exam, `${item.marks}/${item.maxMarks}`, item.grade]} />
      </section>
    );
  }

  if (active === 'Materials') {
    return <ContentList title="Learning Materials" items={materials} />;
  }

  if (active === 'Updates') {
    return <ContentList title="Class Updates" items={updates} />;
  }

  if (active === 'Announcements') {
    return <ContentList title="Announcements" items={announcements} />;
  }

  if (active === 'Timetable') {
    return <TimetableTable rows={timetable} />;
  }

  if (active === 'Exams') {
    return <ExamTable rows={exams} />;
  }

  if (active === 'Assignments') {
    return <AssignmentList items={assignments} />;
  }

  if (active === 'Leave') {
    return <LeaveTable rows={leaveRequests} />;
  }

  if (active === 'Reports') {
    const totalFee = students.reduce((sum, student) => sum + (student.fee?.total || 0), 0);
    const collectedFee = students.reduce((sum, student) => sum + (student.fee?.paid || 0), 0);
    const present = attendance.filter((item) => item.status === 'Present').length;
    const attendanceRate = attendance.length ? Math.round((present / attendance.length) * 100) : 0;
    const averageMarks = results.length ? Math.round(results.reduce((sum, item) => sum + (item.marks / item.maxMarks) * 100, 0) / results.length) : 0;

    return (
      <div className="panel-stack">
        <div className="stats-grid">
          <Stat icon={IndianRupee} label="Fee collected" value={money(collectedFee)} tone="green" />
          <Stat icon={IndianRupee} label="Fee balance" value={money(totalFee - collectedFee)} tone="orange" />
          <Stat icon={CalendarCheck} label="Attendance rate" value={`${attendanceRate}%`} tone="blue" />
          <Stat icon={ClipboardList} label="Average score" value={`${averageMarks}%`} tone="violet" />
        </div>
        <section className="data-panel">
          <h2>Class Summary</h2>
          <RecordTable rows={students} columns={['Student', 'Class', 'Fee Status', 'Parent Contact']} render={(student) => [student.user.name, `${student.className}-${student.section}`, student.fee?.status || 'Pending', student.parentPhone]} />
        </section>
      </div>
    );
  }

  return <ProfilePanel />;
}

function StaffDashboard({ active }) {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [results, setResults] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [exams, setExams] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [attendanceForm, setAttendanceForm] = useState({ student: '', date: new Date().toISOString().slice(0, 10), status: 'Present', remarks: '' });
  const [resultForm, setResultForm] = useState({ student: '', subject: '', exam: '', marks: 0, maxMarks: 100, grade: 'A' });
  const [materialForm, setMaterialForm] = useState({ title: '', subject: '', className: '10', type: 'Notes', url: '', description: '' });
  const [updateForm, setUpdateForm] = useState({ title: '', className: '10', message: '', eventDate: '' });
  const [announcementForm, setAnnouncementForm] = useState({ title: '', message: '', audience: 'All', priority: 'Normal' });
  const [timetableForm, setTimetableForm] = useState({ className: '10', section: 'A', day: 'Monday', startTime: '09:00', endTime: '09:45', subject: '', teacherName: '', room: '' });
  const [examForm, setExamForm] = useState({ className: '10', section: 'A', subject: '', examName: '', examDate: '', startTime: '09:30', endTime: '12:00', maxMarks: 100, room: '' });
  const [assignmentForm, setAssignmentForm] = useState({ className: '10', section: 'A', subject: '', title: '', description: '', dueDate: '', status: 'Open' });
  const studentOptions = students.map((student) => ({
    label: `${student.user.name} (${student.rollNumber})`,
    value: student._id
  }));

  async function load() {
    const [studentData, attendanceData, resultData, materialData, updateData, announcementData, timetableData, examData, assignmentData, leaveData] = await Promise.all([
      apiRequest('/staff/students'),
      apiRequest('/staff/attendance'),
      apiRequest('/staff/results'),
      apiRequest('/staff/materials'),
      apiRequest('/staff/updates'),
      apiRequest('/staff/announcements'),
      apiRequest('/staff/timetable'),
      apiRequest('/staff/exams'),
      apiRequest('/staff/assignments'),
      apiRequest('/staff/leave-requests')
    ]);
    setStudents(studentData);
    setAttendance(attendanceData);
    setResults(resultData);
    setMaterials(materialData);
    setUpdates(updateData);
    setAnnouncements(announcementData);
    setTimetable(timetableData);
    setExams(examData);
    setAssignments(assignmentData);
    setLeaveRequests(leaveData);
    setAttendanceForm((current) => ({ ...current, student: current.student || studentData[0]?._id || '' }));
    setResultForm((current) => ({ ...current, student: current.student || studentData[0]?._id || '' }));
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function submit(path, form, reset) {
    await apiRequest(path, { method: 'POST', body: JSON.stringify(form) });
    reset();
    await load();
  }

  async function remove(path) {
    await apiRequest(path, { method: 'DELETE' });
    await load();
  }

  async function reviewLeave(id, status) {
    await apiRequest(`/staff/leave-requests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, responseNote: status === 'Approved' ? 'Approved by staff' : 'Rejected by staff' })
    });
    await load();
  }

  if (active === 'Students') {
    return <section className="data-panel"><h2>Student Details</h2><RecordTable rows={students} columns={['Student', 'Roll No', 'Class', 'Parent']} render={(student) => [student.user.name, student.rollNumber, `${student.className}-${student.section}`, student.parentName]} /></section>;
  }

  if (active === 'Attendance') {
    return (
      <div className="split-layout">
        <form className="data-panel form-grid" onSubmit={(event) => { event.preventDefault(); submit('/staff/attendance', attendanceForm, () => setAttendanceForm({ ...attendanceForm, remarks: '' })); }}>
          <h2>Update Attendance</h2>
          <Field label="Student" value={attendanceForm.student} options={studentOptions} onChange={(student) => setAttendanceForm({ ...attendanceForm, student })} />
          <Field label="Date" value={attendanceForm.date} type="date" onChange={(date) => setAttendanceForm({ ...attendanceForm, date })} />
          <Field label="Status" value={attendanceForm.status} options={['Present', 'Absent', 'Late']} onChange={(status) => setAttendanceForm({ ...attendanceForm, status })} />
          <Field label="Remarks" value={attendanceForm.remarks} onChange={(remarks) => setAttendanceForm({ ...attendanceForm, remarks })} />
          <button className="primary"><Save size={18} />Save Attendance</button>
        </form>
        <section className="data-panel"><h2>Attendance History</h2><RecordTable rows={attendance.slice(0, 8)} columns={['Student', 'Date', 'Status']} render={(item) => [item.student?.user?.name, formatDate(item.date), item.status]} /></section>
      </div>
    );
  }

  if (active === 'Results') {
    return (
      <div className="split-layout">
        <form className="data-panel form-grid" onSubmit={(event) => { event.preventDefault(); submit('/staff/results', resultForm, () => setResultForm({ ...resultForm, subject: '', exam: '', marks: 0 })); }}>
          <h2>Update Results</h2>
          <Field label="Student" value={resultForm.student} options={studentOptions} onChange={(student) => setResultForm({ ...resultForm, student })} />
          <Field label="Subject" value={resultForm.subject} onChange={(subject) => setResultForm({ ...resultForm, subject })} />
          <Field label="Exam" value={resultForm.exam} onChange={(exam) => setResultForm({ ...resultForm, exam })} />
          <Field label="Marks" type="number" value={resultForm.marks} onChange={(marks) => setResultForm({ ...resultForm, marks: Number(marks) })} />
          <Field label="Grade" value={resultForm.grade} onChange={(grade) => setResultForm({ ...resultForm, grade })} />
          <button className="primary"><Save size={18} />Save Result</button>
        </form>
        <section className="data-panel"><h2>Result Records</h2><RecordTable rows={results.slice(0, 8)} columns={['Student', 'Subject', 'Marks', 'Grade']} render={(item) => [item.student?.user?.name, item.subject, `${item.marks}/${item.maxMarks}`, item.grade]} /></section>
      </div>
    );
  }

  if (active === 'Materials') {
    return (
      <ManageContent
        title="Manage Materials"
        form={materialForm}
        setForm={setMaterialForm}
        fields={['title', 'subject', 'className', 'type', 'url', 'description']}
        options={{ type: ['Notes', 'Assignment', 'Video', 'Link'] }}
        items={materials}
        submit={() => submit('/staff/materials', materialForm, () => setMaterialForm({ title: '', subject: '', className: '10', type: 'Notes', url: '', description: '' }))}
        onDelete={(item) => remove(`/staff/materials/${item._id}`)}
      />
    );
  }

  if (active === 'Updates') {
    return (
      <ManageContent
        title="Manage Class Updates"
        form={updateForm}
        setForm={setUpdateForm}
        fields={['title', 'className', 'message', 'eventDate']}
        dateFields={['eventDate']}
        items={updates}
        submit={() => submit('/staff/updates', updateForm, () => setUpdateForm({ title: '', className: '10', message: '', eventDate: '' }))}
        onDelete={(item) => remove(`/staff/updates/${item._id}`)}
      />
    );
  }

  if (active === 'Announcements') {
    return (
      <ManageContent
        title="Manage Announcements"
        form={announcementForm}
        setForm={setAnnouncementForm}
        fields={['title', 'message', 'audience', 'priority']}
        options={{ audience: ['All', 'Staff', 'Students'], priority: ['Normal', 'Important', 'Urgent'] }}
        items={announcements}
        submit={() => submit('/staff/announcements', announcementForm, () => setAnnouncementForm({ title: '', message: '', audience: 'All', priority: 'Normal' }))}
        onDelete={(item) => remove(`/staff/announcements/${item._id}`)}
      />
    );
  }

  if (active === 'Timetable') {
    return (
      <ManageContent
        title="Manage Timetable"
        form={timetableForm}
        setForm={setTimetableForm}
        fields={['className', 'section', 'day', 'startTime', 'endTime', 'subject', 'teacherName', 'room']}
        options={{ day: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] }}
        items={timetable}
        table={<TimetableTable rows={timetable} onDelete={(item) => remove(`/staff/timetable/${item._id}`)} />}
        submit={() => submit('/staff/timetable', timetableForm, () => setTimetableForm({ className: '10', section: 'A', day: 'Monday', startTime: '09:00', endTime: '09:45', subject: '', teacherName: '', room: '' }))}
      />
    );
  }

  if (active === 'Exams') {
    return (
      <ManageContent
        title="Manage Exams"
        form={examForm}
        setForm={setExamForm}
        fields={['className', 'section', 'subject', 'examName', 'examDate', 'startTime', 'endTime', 'maxMarks', 'room']}
        dateFields={['examDate']}
        numberFields={['maxMarks']}
        items={exams}
        table={<ExamTable rows={exams} onDelete={(item) => remove(`/staff/exams/${item._id}`)} />}
        submit={() => submit('/staff/exams', examForm, () => setExamForm({ className: '10', section: 'A', subject: '', examName: '', examDate: '', startTime: '09:30', endTime: '12:00', maxMarks: 100, room: '' }))}
      />
    );
  }

  if (active === 'Assignments') {
    return (
      <ManageContent
        title="Manage Assignments"
        form={assignmentForm}
        setForm={setAssignmentForm}
        fields={['className', 'section', 'subject', 'title', 'description', 'dueDate', 'status']}
        dateFields={['dueDate']}
        options={{ status: ['Open', 'Closed'] }}
        items={assignments}
        table={<AssignmentList items={assignments} onDelete={(item) => remove(`/staff/assignments/${item._id}`)} />}
        submit={() => submit('/staff/assignments', assignmentForm, () => setAssignmentForm({ className: '10', section: 'A', subject: '', title: '', description: '', dueDate: '', status: 'Open' }))}
      />
    );
  }

  if (active === 'Leave') {
    return <LeaveTable rows={leaveRequests} onReview={reviewLeave} />;
  }

  return <ProfilePanel />;
}

function StudentDashboard({ active }) {
  const [data, setData] = useState(null);
  const [leaveForm, setLeaveForm] = useState({ fromDate: '', toDate: '', reason: '' });

  async function load() {
    const dashboard = await apiRequest('/student/dashboard');
    setData(dashboard);
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function submitLeave(event) {
    event.preventDefault();
    await apiRequest('/student/leave-requests', {
      method: 'POST',
      body: JSON.stringify(leaveForm)
    });
    setLeaveForm({ fromDate: '', toDate: '', reason: '' });
    await load();
  }

  if (!data) return <section className="data-panel"><h2>Loading portal</h2></section>;

  if (active === 'Overview') {
    const present = data.attendance.filter((item) => item.status === 'Present').length;
    return (
      <div className="panel-stack">
        <div className="stats-grid">
          <Stat icon={CalendarCheck} label="Present days" value={present} tone="green" />
          <Stat icon={ClipboardList} label="Results" value={data.results.length} tone="blue" />
          <Stat icon={BookOpen} label="Materials" value={data.materials.length} tone="violet" />
          <Stat icon={IndianRupee} label="Fee due" value={money(data.student.fee.total - data.student.fee.paid)} tone="orange" />
        </div>
        <ContentList title="Latest Announcements" items={data.announcements.slice(0, 3)} />
        <section className="data-panel">
          <h2>Student Profile</h2>
          <div className="profile-grid">
            <Info label="Name" value={data.student.user.name} />
            <Info label="Roll Number" value={data.student.rollNumber} />
            <Info label="Class" value={`${data.student.className}-${data.student.section}`} />
            <Info label="Parent" value={data.student.parentName} />
          </div>
        </section>
      </div>
    );
  }

  if (active === 'Attendance') return <section className="data-panel"><h2>Attendance Details</h2><RecordTable rows={data.attendance} columns={['Date', 'Status', 'Remarks']} render={(item) => [formatDate(item.date), item.status, item.remarks || '-']} /></section>;
  if (active === 'Results') return <section className="data-panel"><h2>Results Details</h2><RecordTable rows={data.results} columns={['Subject', 'Exam', 'Marks', 'Grade']} render={(item) => [item.subject, item.exam, `${item.marks}/${item.maxMarks}`, item.grade]} /></section>;
  if (active === 'Materials') return <ContentList title="Materials" items={data.materials} />;
  if (active === 'Updates') return <ContentList title="Class Updates" items={data.updates} />;
  if (active === 'Announcements') return <ContentList title="Announcements" items={data.announcements} />;
  if (active === 'Timetable') return <TimetableTable rows={data.timetable} />;
  if (active === 'Exams') return <ExamTable rows={data.exams} />;
  if (active === 'Assignments') return <AssignmentList items={data.assignments} />;
  if (active === 'Leave') {
    return (
      <div className="split-layout">
        <form className="data-panel form-grid" onSubmit={submitLeave}>
          <h2>Request Leave</h2>
          <Field label="From Date" value={leaveForm.fromDate} type="date" onChange={(fromDate) => setLeaveForm({ ...leaveForm, fromDate })} />
          <Field label="To Date" value={leaveForm.toDate} type="date" onChange={(toDate) => setLeaveForm({ ...leaveForm, toDate })} />
          <Field label="Reason" value={leaveForm.reason} onChange={(reason) => setLeaveForm({ ...leaveForm, reason })} />
          <button className="primary"><Save size={18} />Submit Request</button>
        </form>
        <LeaveTable rows={data.leaveRequests} />
      </div>
    );
  }
  if (active === 'Fees') return <section className="data-panel"><h2>Fee Details</h2><div className="profile-grid"><Info label="Total" value={money(data.student.fee.total)} /><Info label="Paid" value={money(data.student.fee.paid)} /><Info label="Due Date" value={formatDate(data.student.fee.dueDate)} /><Info label="Status" value={data.student.fee.status} /></div></section>;
  return <ProfilePanel />;
}

function ManageContent({ title, form, setForm, fields, options = {}, dateFields = [], numberFields = [], items, submit, onDelete, table }) {
  return (
    <div className="split-layout">
      <form className="data-panel form-grid" onSubmit={(event) => { event.preventDefault(); submit(); }}>
        <h2>{title}</h2>
        {fields.map((field) => (
          <Field
            key={field}
            label={field.replace(/([A-Z])/g, ' $1')}
            value={form[field]}
            type={dateFields.includes(field) ? 'date' : numberFields.includes(field) ? 'number' : field.toLowerCase().includes('time') ? 'time' : 'text'}
            options={options[field]}
            onChange={(value) => setForm({ ...form, [field]: numberFields.includes(field) ? Number(value) : value })}
          />
        ))}
        <button className="primary"><Upload size={18} />Publish</button>
      </form>
      {table || <ContentList title="Published" items={items} onDelete={onDelete} />}
    </div>
  );
}

function ContentList({ title, items, onDelete }) {
  return (
    <section className="data-panel">
      <h2>{title}</h2>
      <div className="record-list">
        {items.map((item) => (
          <article className="content-card" key={item._id}>
            <div className="content-heading">
              <div>
                <strong>{item.title}</strong>
                <span>{item.subject || `Class ${item.className}`}</span>
              </div>
              {onDelete && <button className="icon-button" onClick={() => onDelete(item)} aria-label={`Delete ${item.title}`}><Trash2 size={17} /></button>}
            </div>
            <p>{item.description || item.message}</p>
            {item.eventDate && <small>{formatDate(item.eventDate)}</small>}
          </article>
        ))}
      </div>
    </section>
  );
}

function TimetableTable({ rows, onDelete }) {
  return (
    <section className="data-panel">
      <h2>Timetable</h2>
      <RecordTable rows={rows} columns={['Class', 'Day', 'Time', 'Subject', 'Teacher', 'Room', '']} render={(row) => [
        `${row.className}-${row.section}`,
        row.day,
        `${row.startTime} - ${row.endTime}`,
        row.subject,
        row.teacherName,
        row.room || '-',
        onDelete ? <button className="icon-button" onClick={() => onDelete(row)} aria-label={`Delete ${row.subject}`}><Trash2 size={17} /></button> : ''
      ]} />
    </section>
  );
}

function ExamTable({ rows, onDelete }) {
  return (
    <section className="data-panel">
      <h2>Exam Schedule</h2>
      <RecordTable rows={rows} columns={['Exam', 'Class', 'Subject', 'Date', 'Time', 'Marks', '']} render={(row) => [
        row.examName,
        `${row.className}-${row.section}`,
        row.subject,
        formatDate(row.examDate),
        `${row.startTime} - ${row.endTime}`,
        row.maxMarks,
        onDelete ? <button className="icon-button" onClick={() => onDelete(row)} aria-label={`Delete ${row.examName}`}><Trash2 size={17} /></button> : ''
      ]} />
    </section>
  );
}

function AssignmentList({ items, onDelete }) {
  return (
    <section className="data-panel">
      <h2>Assignments</h2>
      <div className="record-list">
        {items.map((item) => (
          <article className="content-card" key={item._id}>
            <div className="content-heading">
              <div>
                <strong>{item.title}</strong>
                <span>{item.subject} - Class {item.className}-{item.section}</span>
              </div>
              {onDelete && <button className="icon-button" onClick={() => onDelete(item)} aria-label={`Delete ${item.title}`}><Trash2 size={17} /></button>}
            </div>
            <p>{item.description}</p>
            <small>Due {formatDate(item.dueDate)} - {item.status}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

function LeaveTable({ rows, onReview }) {
  return (
    <section className="data-panel">
      <h2>Leave Requests</h2>
      <RecordTable rows={rows} columns={['Student', 'Dates', 'Reason', 'Status', 'Action']} render={(row) => [
        row.student?.user?.name || 'My request',
        `${formatDate(row.fromDate)} to ${formatDate(row.toDate)}`,
        row.reason,
        row.status,
        onReview && row.status === 'Pending' ? (
          <span className="inline-actions">
            <button className="mini approve" onClick={() => onReview(row._id, 'Approved')}>Approve</button>
            <button className="mini reject" onClick={() => onReview(row._id, 'Rejected')}>Reject</button>
          </span>
        ) : row.responseNote || '-'
      ]} />
    </section>
  );
}

function RecordCard({ title, meta, tag, onEdit, onDelete }) {
  return (
    <article className="record-card">
      <div>
        <strong>{title}</strong>
        <span>{meta}</span>
      </div>
      <span className="tag">{tag}</span>
      {onEdit && <button className="icon-button edit" onClick={onEdit} aria-label={`Edit ${title}`}><Edit3 size={17} /></button>}
      {onDelete && <button className="icon-button" onClick={onDelete} aria-label={`Delete ${title}`}><Trash2 size={17} /></button>}
    </article>
  );
}

function FeeEditor({ student, onSave }) {
  const [fee, setFee] = useState({
    total: student.fee?.total || 0,
    paid: student.fee?.paid || 0,
    dueDate: student.fee?.dueDate ? student.fee.dueDate.slice(0, 10) : '',
    status: student.fee?.status || 'Pending'
  });

  async function save() {
    await apiRequest(`/admin/students/${student._id}/fees`, {
      method: 'PATCH',
      body: JSON.stringify({ fee })
    });
    await onSave();
  }

  return (
    <article className="fee-editor">
      <div className="fee-student">
        <strong>{student.user.name}</strong>
        <span>{student.rollNumber} - Class {student.className}-{student.section}</span>
      </div>
      <input aria-label="Total fee" type="number" value={fee.total} onChange={(event) => setFee({ ...fee, total: Number(event.target.value) })} />
      <input aria-label="Paid fee" type="number" value={fee.paid} onChange={(event) => setFee({ ...fee, paid: Number(event.target.value) })} />
      <input aria-label="Due date" type="date" value={fee.dueDate} onChange={(event) => setFee({ ...fee, dueDate: event.target.value })} />
      <select aria-label="Fee status" value={fee.status} onChange={(event) => setFee({ ...fee, status: event.target.value })}>
        <option>Paid</option>
        <option>Pending</option>
        <option>Overdue</option>
      </select>
      <button className="icon-button save" onClick={save} aria-label={`Save fee for ${student.user.name}`}><Save size={17} /></button>
    </article>
  );
}

function RecordTable({ rows, columns, render }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id}>
              {render(row).map((value, index) => <td key={`${row._id}-${index}`}>{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Info({ label, value }) {
  return <div className="info"><span>{label}</span><strong>{value}</strong></div>;
}

function ProfilePanel() {
  const auth = getStoredAuth();
  return (
    <section className="data-panel">
      <h2>My Profile</h2>
      <div className="profile-grid">
        <Info label="Name" value={auth?.user.name} />
        <Info label="Email" value={auth?.user.email} />
        <Info label="Phone" value={auth?.user.phone || 'Not added'} />
        <Info label="Role" value={auth?.user.role} />
      </div>
    </section>
  );
}

export default function App() {
  const [auth, setAuth] = useState(getStoredAuth());
  const [active, setActive] = useState(auth?.user.role === 'staff' ? 'Students' : 'Overview');

  useEffect(() => {
    function handleExpiredAuth() {
      setAuth(null);
      setActive('Overview');
    }

    window.addEventListener('school-auth-expired', handleExpiredAuth);
    return () => window.removeEventListener('school-auth-expired', handleExpiredAuth);
  }, []);

  function logout() {
    clearStoredAuth();
    setAuth(null);
    setActive('Overview');
  }

  if (!auth) return <Login onLogin={setAuth} />;

  const dashboard = auth.user.role === 'admin'
    ? <AdminDashboard active={active} setActive={setActive} />
    : auth.user.role === 'staff'
      ? <StaffDashboard active={active} setActive={setActive} />
      : <StudentDashboard active={active} setActive={setActive} />;

  return (
    <Shell auth={auth} onLogout={logout} active={active} setActive={setActive}>
      {dashboard}
    </Shell>
  );
}
