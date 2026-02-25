import React, { useState, useEffect } from "react";
import "../ProfessorLayout.css";

const GradesInputTable = () => {
    // حساب الدرجة الكلية من 40
    const maxTotal = 40;

  const students = [
    { name: "John Doe", id: "STU001", level: 1 },
    { name: "Jane Smith", id: "STU002", level: 2 },
    { name: "Ahmed Ali", id: "STU003", level: 1 },
    // يمكنك إضافة المزيد من الطلاب مع مستويات مختلفة
  ];

  const [grades, setGrades] = useState(
    students.map(() => ({ midterm: 0, practical: 0, yearWork: 0 }))
  );

  const handleGradeChange = (index, field, value) => {
    const newGrades = [...grades];
    let val = Number(value);
    // ضبط الحد الأعلى لكل خانة
    if (field === "midterm") val = Math.min(15, Math.max(0, val));
    if (field === "practical") val = Math.min(15, Math.max(0, val));
    if (field === "yearWork") val = Math.min(10, Math.max(0, val));
    newGrades[index][field] = val;
    setGrades(newGrades);
  };

  // حفظ الدرجات في localStorage
  const handleSaveGrades = () => {
    const gradesData = students.map((student, idx) => ({
      name: student.name,
      id: student.id,
      midterm: grades[idx].midterm,
      practical: grades[idx].practical,
      yearWork: grades[idx].yearWork,
      total: grades[idx].midterm + grades[idx].practical + grades[idx].yearWork,
    }));
    // حفظ في localStorage تحت اسم 'professorGrades'
    localStorage.setItem("professorGrades", JSON.stringify(gradesData));
    alert("تم حفظ الدرجات بنجاح!");
  };

  // تقسيم الطلاب حسب المستوى
  const levels = [1, 2, 3];

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>جدول إدخال الدرجات</h2>
      {levels.map(level => (
        <div key={level} style={{ marginBottom: "30px" }}>
          <h3 style={{ color: "#667eea" }}>المستوى {level}</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>اسم الطالب</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>كود الطالب</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>درجة الميدترم (من 15)</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>درجة العملي (من 15)</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>درجة أعمال السنة (من 10)</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>المجموع (من 40)</th>
              </tr>
            </thead>
            <tbody>
              {students
                .map((student, idx) => ({ ...student, idx }))
                .filter(student => student.level === level)
                .map(student => {
                  const total = grades[student.idx].midterm + grades[student.idx].practical + grades[student.idx].yearWork;
                  return (
                    <tr key={student.id}>
                      <td style={{ border: "1px solid #ddd", padding: "8px" }}>{student.name}</td>
                      <td style={{ border: "1px solid #ddd", padding: "8px" }}>{student.id}</td>
                      <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                        <input
                          type="number"
                          style={{ width: "100%" }}
                          value={grades[student.idx].midterm}
                          onChange={e => handleGradeChange(student.idx, "midterm", e.target.value)}
                          min={0}
                          max={15}
                        />
                      </td>
                      <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                        <input
                          type="number"
                          style={{ width: "100%" }}
                          value={grades[student.idx].practical}
                          onChange={e => handleGradeChange(student.idx, "practical", e.target.value)}
                          min={0}
                          max={15}
                        />
                      </td>
                      <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                        <input
                          type="number"
                          style={{ width: "100%" }}
                          value={grades[student.idx].yearWork}
                          onChange={e => handleGradeChange(student.idx, "yearWork", e.target.value)}
                          min={0}
                          max={10}
                        />
                      </td>
                      <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                        <input
                          type="number"
                          style={{ width: "100%" }}
                          value={total}
                          disabled
                        />
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      ))}
      <button
        style={{ marginTop: "20px", padding: "10px 20px", background: "#667eea", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
        onClick={handleSaveGrades}
      >
        حفظ الدرجات
      </button>
    </div>
  );
};

export default function ProfessorDashboard() {
  const [professorInfo] = useState({
    name: "Dr. Ali Hassan",
    id: "PROF001",
    email: "ali@uni.edu",
    department: "Computer Science",
    role: "Professor", // or "Supervisor"
  });

  const [totalStudents, setTotalStudents] = useState(0);
  const myCourses = React.useMemo(() => {
    const allCourses = JSON.parse(localStorage.getItem("studentCourses") || "[]");
    return allCourses.filter((c) => c.professor === professorInfo.name);
  }, [professorInfo.name]);

  useEffect(() => {
    setTotalStudents(myCourses.length);
  }, [myCourses]);

  return (
    <div className="admin-page">
      <h1>Professor Dashboard</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px", marginBottom: "30px" }}>
        <div style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h3 style={{ marginTop: 0, color: "#667eea" }}>Professor Information</h3>
          <p><strong>Name:</strong> {professorInfo.name}</p>
          <p><strong>ID:</strong> {professorInfo.id}</p>
          <p><strong>Department:</strong> {professorInfo.department}</p>
          <p><strong>Role:</strong> {professorInfo.role}</p>
        </div>

        <div style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h3 style={{ marginTop: 0, color: "#667eea" }}>Quick Stats</h3>
          <p><strong>My Courses:</strong> {myCourses.length}</p>
          <p><strong>Total Students:</strong> {totalStudents}</p>
        </div>
      </div>

      <GradesInputTable />
    </div>
  );
}
