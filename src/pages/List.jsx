import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmployees } from '../api';
import './List.css';

// grabs first + last initial, falls back to ? if name is empty
function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatDate(str) {
  if (!str) return '—';
  try {
    const d = new Date(str);
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return str;
  }
}

export default function List({ setIsAuth }) {
  const [empData, setEmpData]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(9);
  const navigate = useNavigate();

  async function fetchData() {
    setLoading(true);
    setError(false);
    const result = await getEmployees();
    if (result.length === 0) {
      setError(true);
    } else {
      setEmpData(result);
      // loaded employee data from api
      console.log('loaded', result);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchData();
    // only run once on mount
  }, []);

  // filter by name, reset visible count when term changes
  const filtered = empData.filter((e) => {
    const empName = e.name || e.Name || '';
    return empName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div className="list-page">

      {/* top navbar */}
      <nav className="list-navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '28px', height: '28px',
            background: '#0F172A',
            borderRadius: '7px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '12px', fontWeight: 700, color: 'white',
          }}>EP</div>
          <span className="list-brand">Employee Portal</span>
        </div>

        <div className="nav-right">
          {/* profile with hover dropdown */}
          <div className="profile-wrapper">
            <div className="profile-avatar">TU</div>
            <div className="profile-dropdown">
              <div className="dropdown-user">
                <div className="dropdown-name">Test User</div>
                <div className="dropdown-username">testuser</div>
              </div>
              <div className="dropdown-actions">
                <button
                  className="dropdown-logout"
                  onClick={() => {
                    setIsAuth(false);
                    navigate('/login');
                  }}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* search + count + nav buttons */}
      <div className="list-toolbar">
        <div className="search-wrapper">
          <svg
            className="search-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="14" height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className="list-search"
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setVisibleCount(9); // reset pagination on new search
            }}
          />
        </div>

        <span style={{ flex: 1, textAlign: 'center', fontSize: '13px', color: '#94A3B8' }}>
          {filtered.length} employees
        </span>

        <div className="toolbar-btns">
          <button className="btn-chart" onClick={() => navigate('/chart')}>View Chart</button>
          <button className="btn-map"   onClick={() => navigate('/map')}>View Map</button>
        </div>
      </div>

      {/* main content area */}
      <div className="list-content">

        {loading && <p className="list-state">Loading employees...</p>}

        {!loading && error && (
          <p className="list-state">
            Could not load data.{' '}
            <span className="retry-link" onClick={fetchData}>Retry</span>
          </p>
        )}

        {!loading && !error && (
          <>
            <div className="employee-grid">
              {visible.map((emp, index) => {
                const empName  = emp.name || emp.Name || '';
                const initials = getInitials(empName);
                const isEven   = index % 2 === 0;

                // alternate card avatar colors between indigo and green tint
                const avatarBg    = isEven ? '#EEF2FF' : '#F0FDF4';
                const avatarColor = isEven ? '#4F46E5' : '#166534';

                return (
                  <div
                    key={index}
                    className="employee-card"
                    onClick={() => navigate(`/details/${index}`, { state: { employee: emp } })}
                  >
                    <div className="card-top">
                      <div
                        className="card-avatar"
                        style={{ background: avatarBg, color: avatarColor, fontSize: '13px', fontWeight: 700 }}
                      >
                        {initials}
                      </div>
                      <div className="card-identity">
                        <div className="card-name">{empName}</div>
                        <div className="card-designation">{emp.designation}</div>
                      </div>
                    </div>

                    <hr className="card-divider" />

                    <div className="card-details">
                      <div className="card-row">
                        <span className="card-label">Salary</span>
                        <span className="card-value card-salary">
                          {Number(emp.salary).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="card-row">
                        <span className="card-label">City</span>
                        <span className="card-value">{emp.city}</span>
                      </div>
                      <div className="card-row">
                        <span className="card-label">Joined</span>
                        <span className="card-value">{formatDate(emp.joiningDate)}</span>
                      </div>
                    </div>

                    <div className="card-footer">
                      <button className="view-btn">View →</button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* show more pagination */}
            {hasMore && (
              <p className="show-more-row">
                Showing {visibleCount} of {filtered.length}
                {' · '}
                <span className="show-more-link" onClick={() => setVisibleCount((v) => v + 9)}>
                  show more
                </span>
              </p>
            )}
          </>
        )}

      </div>
    </div>
  );
}
