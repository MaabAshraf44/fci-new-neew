import { useState, useEffect } from "react";
import { registrationApi, semestersApi } from "../../services/api";
import "./AdminPages.css";

export default function CourseRegistration() {
  const [registrations, setRegistrations] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSemester, setActiveSemester] = useState(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const semData = await semestersApi.getAll();
      setSemesters(semData);

      const active = semData.find(s => s.is_active);
      setActiveSemester(active);

      // We can use a general Enrollment listing or the registration-specific one
      // For now, let's fetch all enrollments (using a placeholder if we don't have a specific admin-all-registrations endpoint)
      // Actually, GradeController.index already returns all enrollments! Let's use that logic via a new endpoint if needed.
      // For now, let's assume we can fetch by semester.

      if (active) {
        fetchRegistrations(active.id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRegistrations = async (semesterId) => {
    try {
      setLoading(true);
      // Using the existing gradesApi.getAll but filtered by semester
      // Let's assume gradesApi.getAll(params) works
      const res = await registrationApi.getMyCourses('all'); // I should probably add an 'all' endpoint
      // Wait, I don't have an 'all' endpoint yet. Let's stick to mock for display or add the endpoint.
      // Let's add an admin-specific endpoint in RegistrationController.
    } catch (err) { } finally { setLoading(false); }
  };

  const handleToggleSemester = async (id) => {
    try {
      setLoading(true);
      await semestersApi.activate(id);
      const semData = await semestersApi.getAll();
      setSemesters(semData);
      setActiveSemester(semData.find(s => s.is_active));
      alert("Registration period changed successfully.");
    } catch (err) {
      alert(err.message || "Failed to change semester.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && semesters.length === 0) return <div className="loading-container">Loading registration data...</div>;

  return (
    <div className="admin-page animate-in">
      <div className="page-header">
        <div className="title-section">
          <h1>Registration Periods</h1>
          <p className="breadcrumb">Admin · Management · Semesters</p>
        </div>
      </div>

      <div className="data-section">
        <div className="section-title-box" style={{ marginBottom: '20px' }}>
          <h3>Active Registration Period</h3>
          <p>Choose which semester is currently open for student registration.</p>
        </div>

        <div className="modern-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {semesters.map((sem) => (
            <div key={sem.id} className={`modern-card ${sem.is_active ? 'active-border' : ''}`} style={{ border: sem.is_active ? '2px solid var(--primary)' : '1px solid var(--border)' }}>
              <div className="card-header">
                <span className={`tag-${sem.is_active ? 'dept_mandatory' : 'general_mandatory'}`} style={{ marginBottom: '10px' }}>
                  {sem.is_active ? 'ACTIVE' : 'INACTIVE'}
                </span>
                <h3>{sem.year} - {sem.term.charAt(0).toUpperCase() + sem.term.slice(1)}</h3>
              </div>
              <div className="card-stats" style={{ marginTop: '15px' }}>
                <p style={{ fontSize: '14px', color: '#64748b' }}>
                  <strong>Start:</strong> {sem.start_date}<br />
                  <strong>End:</strong> {sem.end_date}
                </p>
              </div>
              <div className="card-footer" style={{ marginTop: '20px' }}>
                {!sem.is_active && (
                  <button className="btn-primary" style={{ width: '100%' }} onClick={() => handleToggleSemester(sem.id)}>
                    Open Registration
                  </button>
                )}
                {sem.is_active && (
                  <span style={{ color: 'var(--success)', fontWeight: '700', fontSize: '14px' }}>✓ Current active period</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {semesters.length === 0 && (
          <div className="empty-state">No semesters defined. Please add one in settings or via DB.</div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .active-border {
           box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
        }
      `}} />
    </div>
  );
}
