import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import { getEmployees } from '../api';
import './Chart.css';

export default function Chart() {
  const [top10, setTop10]   = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      const empData = await getEmployees();
      // just use first name to keep bar labels short
      const mapped = empData.slice(0, 10).map((e) => ({
        name:   (e.name || e.Name || '').split(' ')[0],
        salary: Number(e.salary || e.Salary || 0),
      }));
      setTop10(mapped);
      setLoading(false);
    }
    fetchData();
  }, []);

  const salaries = top10.map((e) => e.salary);
  const highest  = salaries.length ? Math.max(...salaries) : 0;
  const lowest   = salaries.length ? Math.min(...salaries) : 0;
  // Math.round to avoid decimal rupees
  const average  = salaries.length
    ? Math.round(salaries.reduce((sum, v) => sum + v, 0) / salaries.length)
    : 0;

  return (
    <div className="chart-page">

      {/* Navbar */}
      <nav className="chart-navbar">
        <button className="chart-back-btn" onClick={() => navigate('/list')}>← Back</button>
        <span className="chart-brand">Employee Portal</span>
      </nav>

      {/* Content */}
      <div className="chart-content">
        <h1 className="chart-title">Salary Overview</h1>
        <p className="chart-subtitle">First 10 employees</p>

        <div className="chart-card">
          {loading ? (
            <p className="chart-loading">Loading...</p>
          ) : (
            <>
              {/* quick stat summary above the chart */}
              <div className="chart-stats">
                <div className="stat-item">
                  <span className="stat-label">Highest</span>
                  <span className="stat-value">{highest.toLocaleString('en-IN')}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Average</span>
                  <span className="stat-value">{average.toLocaleString('en-IN')}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Lowest</span>
                  <span className="stat-value">{lowest.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={top10} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, fill: '#94A3B8' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v) => v >= 1000 ? Math.round(v / 1000) + 'k' : v}
                    tick={{ fontSize: 12, fill: '#94A3B8' }}
                    axisLine={false}
                    tickLine={false}
                    width={40}
                  />
                  <Tooltip
                    formatter={(v) => [Number(v).toLocaleString('en-IN'), 'Salary']}
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #E2E8F0',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                      fontSize: '13px',
                    }}
                    cursor={{ fill: '#F5F3FF' }}
                  />
                  <Bar dataKey="salary" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
