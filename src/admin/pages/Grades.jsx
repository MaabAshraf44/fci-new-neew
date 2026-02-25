import { useState, useEffect } from "react";
import { gradesApi } from "../../services/api";
import "./AdminPages.css";

const GradeFormModal = ({ editing, formData, setFormData, handleSubmit, setShowForm }) => {
  return (
    <div className="modal">
      <div className="modal-content glass-effect animate-in" style={{ maxWidth: '500px' }}>
        <div className="modal-header">
          <h3>Record Grade</h3>
          <p className="subtitle">Update the academic performance for this student enrollment.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '15px', padding: '12px', background: '#f8fafc', borderRadius: '12px' }}>
            <div style={{ fontWeight: '700', fontSize: '16px' }}>{editing?.student?.name_en}</div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>Course: {editing?.course?.name_en} ({editing?.course?.code_en})</div>
          </div>

          <div className="form-group">
            <label>Numerical Grade (0-100)</label>
            <input
              type="number"
              min="0"
              max="100"
              placeholder="e.g. 85"
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              required
            />
          </div>

          <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '8px' }}>
            * Symbol and quality points will be calculated automatically based on the grade.
          </p>

          <div className="modal-actions">
            <button type="submit" className="btn-primary">
              Update Grade
            </button>
            <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function Grades() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const [formData, setFormData] = useState({
    grade: "",
  });

  useEffect(() => {
    fetchData();
  }, [search]); // Re-fetch on search if wanted, or just filter locally

  const fetchData = async () => {
    try {
      setLoading(true);
      const params = search ? `search=${search}` : '';
      const response = await gradesApi.getAll(params);
      setEnrollments(response.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (enrollment) => {
    setEditing(enrollment);
    setFormData({
      grade: enrollment.grade || "",
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await gradesApi.update(editing.id, formData);
        setShowForm(false);
        fetchData();
      }
    } catch (err) {
      alert(err.message || "Failed to save grade");
    }
  };

  const getStatusColor = (symbol) => {
    if (!symbol) return '#94a3b8';
    if (['A', 'A+', 'A-'].includes(symbol)) return '#10b981';
    if (['B', 'B+', 'B-'].includes(symbol)) return '#3b82f6';
    if (['C', 'C+', 'C-'].includes(symbol)) return '#f59e0b';
    if (['D', 'D+'].includes(symbol)) return '#6366f1';
    return '#ef4444'; // F
  };

  return (
    <div className="admin-page animate-in">
      <div className="page-header">
        <div className="title-section">
          <h1>Academic Grades</h1>
          <p className="breadcrumb">Admin · Management · Grading System</p>
        </div>
      </div>

      <div className="data-section">
        <div className="toolbar">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              placeholder="Search by student name, number or course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="btn-secondary" onClick={fetchData}>Refresh</button>
        </div>

        <div className="table-wrapper card-style">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Semester</th>
                <th>Grade</th>
                <th>Points</th>
                <th>Symbol</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div style={{ fontWeight: '700' }}>{item.student?.name_en}</div>
                    <small style={{ color: '#94a3b8' }}>ID: {item.student?.student_number}</small>
                  </td>
                  <td>
                    <div style={{ fontWeight: '600' }}>{item.course?.name_en}</div>
                    <small style={{ color: '#94a3b8' }}>{item.course?.code_en}</small>
                  </td>
                  <td>
                    {item.semester ? `${item.semester.year} - ${item.semester.term}` : 'N/A'}
                  </td>
                  <td>
                    <span style={{ fontSize: '16px', fontWeight: '800' }}>{item.grade || '--'}%</span>
                  </td>
                  <td>
                    {item.grade_points !== null ? item.grade_points : '--'}
                  </td>
                  <td>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '8px',
                      background: `${getStatusColor(item.grade_symbol)}1A`,
                      color: getStatusColor(item.grade_symbol),
                      fontWeight: '800'
                    }}>
                      {item.grade_symbol || 'PENDING'}
                    </span>
                  </td>
                  <td className="table-actions">
                    <button className="action-btn edit" title="Edit Grade" onClick={() => handleEdit(item)}>✏️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {enrollments.length === 0 && !loading && (
          <div className="empty-state">No academic records found.</div>
        )}
      </div>

      {showForm && (
        <GradeFormModal
          editing={editing}
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          setShowForm={setShowForm}
        />
      )}
    </div>
  );
}
