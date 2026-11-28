import React, { useEffect, useState } from 'react';
import { useAdmin } from './AdminContext';

export default function AdminStats() {
  const { institutions, appCounts } = useAdmin();
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, []);

  const totalApplications = Object.values(appCounts).reduce((a, b) => a + b, 0);
  const maxCount = Math.max(...Object.values(appCounts), 1);
  const sorted = [...institutions].sort((a, b) => (appCounts[b.id] || 0) - (appCounts[a.id] || 0));
  const avgAcceptance = institutions.length
    ? Math.round(institutions.reduce((s, u) => s + u.baseAcceptance, 0) / institutions.length)
    : 0;

  return (
    <>
      <div className="admin-page-header">
        <div>
          <h1>Statistics</h1>
          <p>Application trends across all institutions</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-summary-card">
          <div className="label">Total Applications</div>
          <div className="value">{totalApplications.toLocaleString()}</div>
          <div className="sub">Across all universities</div>
        </div>
        <div className="stat-summary-card">
          <div className="label">Institutions Listed</div>
          <div className="value">{institutions.length}</div>
          <div className="sub">Active on platform</div>
        </div>
        <div className="stat-summary-card">
          <div className="label">Avg. Acceptance Rate</div>
          <div className="value">{avgAcceptance}%</div>
          <div className="sub">Platform-wide average</div>
        </div>
      </div>

      <div className="chart-card">
        <h2>Applications by University</h2>
        <p className="chart-subtitle">Hover over a bar to see the exact count</p>

        <div className="bar-chart-area">
          {sorted.map((uni) => {
            const count = appCounts[uni.id] || 0;
            const heightPct = animated ? (count / maxCount) * 100 : 0;
            return (
              <div key={uni.id} className="bar-group">
                <div className="bar-fill" style={{ height: `${heightPct}%` }}>
                  <div className="bar-tooltip">{count.toLocaleString()} apps</div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
          {sorted.map(uni => (
            <div key={uni.id} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div className="bar-label" title={uni.name}>{uni.name.split(' ')[0]}</div>
              <div className="bar-count">{(appCounts[uni.id] || 0).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="stats-table-card">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>University</th>
              <th>Major</th>
              <th>Acceptance</th>
              <th style={{ width: '260px' }}>Applications</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((uni, i) => {
              const count = appCounts[uni.id] || 0;
              const pct = Math.round((count / maxCount) * 100);
              return (
                <tr key={uni.id}>
                  <td style={{ fontWeight: 800, color: 'var(--text-dim)', fontSize: 13 }}>{i + 1}</td>
                  <td>
                    <div style={{ fontWeight: 700 }}>{uni.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{uni.location}</div>
                  </td>
                  <td><span className="major-badge">{uni.major}</span></td>
                  <td style={{ color: 'var(--text-dim)', fontSize: 13 }}>{uni.baseAcceptance}%</td>
                  <td>
                    <div className="mini-bar-wrap">
                      <div className="mini-bar-bg">
                        <div className="mini-bar-fill" style={{ width: animated ? `${pct}%` : '0%' }} />
                      </div>
                      <div className="mini-bar-num">{count.toLocaleString()}</div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}