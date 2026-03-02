import { useLocation, useNavigate } from 'react-router-dom';
import Camera from '../components/Camera';
import './Details.css';

export default function Details() {
  const location = useLocation();
  const navigate = useNavigate();

  // redirect back if someone lands here directly without state
  if (!location.state) {
    navigate('/list', { replace: true });
    return null;
  }

  const emp = location.state.employee || location.state;

  // api returns different field names sometimes, so checking both
  const name        = emp.name        || emp.Name        || '';
  const designation = emp.designation || emp.Designation || emp.position || '';
  const salary      = emp.salary      || emp.Salary      || '';
  const city        = emp.city        || emp.City        || '';
  const empId       = emp.id          || emp.ID          || emp.employee_id || '';
  const joinDate    = emp.joiningDate || emp.date_of_joining || emp.joining_date || emp.startDate || '';

  const nameParts = name.trim().split(' ');
  const initials  = nameParts.length === 1
    ? nameParts[0][0].toUpperCase()
    : (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase();

  const formattedSalary = '₹ ' + Number(salary).toLocaleString('en-IN');
  const formattedDate   = joinDate
    ? new Date(joinDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    : '—';

  // not sure if this is the right way but it works
  function handleCapture(dataURL) {
    navigate('/photo', { state: { imageData: dataURL, employee: emp } });
  }

  /* fields to show in the details grid */
  const FIELDS = [
    { label: 'Salary',      value: formattedSalary },
    { label: 'City',        value: city || '—' },
    { label: 'Employee ID', value: empId || '—' },
    { label: 'Joined',      value: formattedDate },
  ];

  return (
    <div className="details-page">

      {/* Navbar */}
      <nav className="details-navbar">
        <button className="back-btn" onClick={() => navigate('/list')}>← Back</button>
        <span className="nav-name">{name}</span>
      </nav>

      {/* Content */}
      <div className="details-content">

        {/* Profile card */}
        <div className="profile-card">
          <div className="profile-top">
            <div className="profile-avatar">{initials}</div>
            <div className="profile-identity">
              <h1 className="profile-name">{name}</h1>
              <p className="profile-designation">{designation}</p>
            </div>
          </div>

          <div className="details-grid">
            {FIELDS.map(({ label, value }) => (
              <div className="detail-item" key={label}>
                <span className="detail-label">{label}</span>
                <span className="detail-value">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Camera card */}
        <div className="camera-card">
          <h2 className="camera-title">Take a Photo</h2>
          <Camera onCapture={handleCapture} />
        </div>

      </div>
    </div>
  );
}
