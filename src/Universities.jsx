import React, { useState } from 'react';
import './Universities.css';
import { Search, FileText, MapPin, Heart } from 'lucide-react';
import { useUser } from './UserContext';
import { useAdmin } from './AdminContext';

export default function Universities() {
  const { favorites, toggleFavorite, user } = useUser();
  const { institutions: INSTITUTIONS } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMajor, setFilterMajor] = useState('Major');
  const [filterBudget, setFilterBudget] = useState('Budget');
  const [filterAcceptance, setFilterAcceptance] = useState('Acceptance');
  const [selected, setSelected] = useState(null);

  const calculateStats = (uni) => {
    let totalPoints = 0; let maxPoints = 0;
    maxPoints += 20; if (user?.major === uni.major) totalPoints += 20;
    maxPoints += 20; const userGPA = parseFloat(user?.gpa) || 0;
    if (userGPA >= uni.minGPA) totalPoints += 20; else totalPoints += (userGPA / uni.minGPA) * 20;
    if (user?.sat) { maxPoints += 15; const userSAT = parseInt(user.sat); if (userSAT >= uni.minSAT) totalPoints += 15; else totalPoints += (userSAT / uni.minSAT) * 15; }
    if (user?.ielts) { maxPoints += 15; const userIELTS = parseFloat(user.ielts); if (userIELTS >= uni.minIELTS) totalPoints += 15; else totalPoints += (userIELTS / uni.minIELTS) * 15; }
    maxPoints += 30;
    const budgetMap = { 'Under $10k': 10000, '$10k - $30k': 30000, '$30k - $60k': 60000, '$60k+': 100000 };
    if (uni.tuition <= (budgetMap[user?.budget] || 100000)) totalPoints += 15;
    if (user?.campus === uni.campus) totalPoints += 15;
    const matchPerc = Math.round((totalPoints / maxPoints) * 100);
    const gpaRing = Math.round(Math.min(100, (userGPA / uni.minGPA) * 100)) || 0;
    const satRing = user?.sat ? Math.round(Math.min(100, (parseInt(user.sat) / uni.minSAT) * 100)) : 0;
    const ieltsRing = user?.ielts ? Math.round(Math.min(100, (parseFloat(user.ielts) / uni.minIELTS) * 100)) : 0;
    return { matchPerc, gpaRing, satRing, ieltsRing };
  };

  const filteredInstitutions = INSTITUTIONS.filter(uni => {
    const matchesSearch = uni.name.toLowerCase().includes(searchTerm.toLowerCase()) || uni.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMajor = filterMajor === 'Major' || uni.major === filterMajor;
    const budgetMap = { 'Under $10k': 10000, '$10k - $30k': 30000, '$30k+': 1000000 };
    const matchesBudget = filterBudget === 'Budget' || uni.tuition <= budgetMap[filterBudget];
    const matchesAcceptance =
      filterAcceptance === 'Acceptance' ||
      (filterAcceptance === 'Selective (25%)' && uni.baseAcceptance <= 25) ||
      (filterAcceptance === 'Open (50%+)' && uni.baseAcceptance >= 50);
    return matchesSearch && matchesMajor && matchesBudget && matchesAcceptance;
  });

  const activeUni =
    filteredInstitutions.find(u => u.id === selected?.id) ||
    filteredInstitutions[0] ||
    INSTITUTIONS[0];

  const currentStats = activeUni ? calculateStats(activeUni) : { matchPerc: 0, gpaRing: 0, satRing: 0, ieltsRing: 0 };
  const today = new Date();
  const isOpen = activeUni && today >= new Date(activeUni.openDate) && today <= new Date(activeUni.closeDate);

  if (!activeUni) {
    return (
      <div className="uni-view-container">
        <p style={{ padding: '40px', color: 'var(--text-dim)' }}>No universities found.</p>
      </div>
    );
  }

  return (
    <div className="uni-view-container">
      <div className="uni-filter-header">
        <div className="search-wrap">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search universities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="drop-group">
          <div className="select-wrapper">
            <select value={filterMajor} onChange={(e) => setFilterMajor(e.target.value)}>
              <option value="Major">Major</option>
              <option>STEM</option>
              <option>Business</option>
              <option>Arts & Humanities</option>
              <option>Pre-Med</option>
            </select>
          </div>
          <div className="select-wrapper">
            <select value={filterBudget} onChange={(e) => setFilterBudget(e.target.value)}>
              <option value="Budget">Tuition Budget</option>
              <option>Under $10k</option>
              <option>$10k - $30k</option>
              <option>$30k+</option>
            </select>
          </div>
          <div className="select-wrapper">
            <select value={filterAcceptance} onChange={(e) => setFilterAcceptance(e.target.value)}>
              <option value="Acceptance">Acceptance</option>
              <option>Selective (25%)</option>
              <option>Open (50%+)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="uni-main-grid">
        {/* LEFT COLUMN — list */}
        <div className="uni-col uni-col-left">
          {filteredInstitutions.map(uni => {
            const stats = calculateStats(uni);
            const isFav = !!favorites.find(f => f.id === uni.id);
            return (
              <div
                key={uni.id}
                className={`uni-item-card ${activeUni.id === uni.id ? 'active' : ''}`}
                onClick={() => setSelected(uni)}
              >
                <div className="uni-logo-box">
                  {uni.image
                    ? <img src={uni.image} alt="" className="uni-logo-img" />
                    : (
                      <div style={{
                        width: 48, height: 48, background: '#eff6ff', borderRadius: 8,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 800, color: 'var(--primary)', fontSize: 18
                      }}>
                        {uni.name.charAt(0)}
                      </div>
                    )
                  }
                </div>
                <div className="uni-txt-box">
                  <div className="card-title-row">
                    <h4>{uni.name}</h4>
                    <Heart
                      size={16}
                      fill={isFav ? '#ef4444' : 'none'}
                      color={isFav ? '#ef4444' : '#cbd5e1'}
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(uni); }}
                    />
                  </div>
                  <p>{uni.location}</p>
                  <span className={`match-label ${stats.matchPerc > 85 ? 'high' : 'med'}`}>
                    {stats.matchPerc}% Match
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CENTER COLUMN — detail */}
        <div className="uni-col uni-col-center">
          <div className="detail-surface">
            <div className="detail-top-row">
              <div className="detail-titles">
                <h2>{activeUni.name}</h2>
                <p className="loc-text"><MapPin size={14} /> {activeUni.location} • {activeUni.type}</p>
                <div className="badge-row">
                  <span className="match-pill">{currentStats.matchPerc}% Match</span>
                </div>
              </div>
              <div className="detail-btns">
                <button className="btn-save" onClick={() => toggleFavorite(activeUni)}>
                  {favorites.find(f => f.id === activeUni.id) ? 'Saved' : 'Save'}
                </button>
                <button className={`btn-apply ${!isOpen ? 'disabled' : ''}`} disabled={!isOpen}>
                  Apply Now
                </button>
              </div>
            </div>

            <div className="info-block">
              <h3>Overview</h3>
              <p className="overview-text">{activeUni.overview}</p>
            </div>

            <div className="info-block">
              <h3>Key Stats</h3>
              <div className="stats-row">
                <div className="stat-unit"><label>TUITION</label><p>{activeUni.tuitionDisplay}</p></div>
                <div className="stat-unit"><label>ACCEPTANCE</label><p>{activeUni.baseAcceptance}%</p></div>
                <div className="stat-unit"><label>STUDENT BODY</label><p>{activeUni.body}</p></div>
              </div>
              <div className="stats-row-alt">
                <div className="stat-unit"><label>MIN SAT</label><p>{activeUni.minSAT}</p></div>
                <div className="stat-unit"><label>MIN IELTS</label><p>{activeUni.minIELTS}</p></div>
                <div className="stat-unit"><label>CAMPUS</label><p>{activeUni.campus}</p></div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — match analysis */}
        <div className="uni-col uni-col-right">
          <div className="analysis-surface">
            <h3>Why You Match</h3>
            <div className="charts-flex">
              <div className="circle-box">
                <div className="progress-ring" style={{ '--percentage': currentStats.gpaRing }}>
                  <span>{currentStats.gpaRing}%</span>
                </div>
                <p>GPA Match</p>
              </div>
              {user?.sat && (
                <div className="circle-box">
                  <div className="progress-ring" style={{ '--percentage': currentStats.satRing }}>
                    <span>{currentStats.satRing}%</span>
                  </div>
                  <p>SAT Match</p>
                </div>
              )}
              {user?.ielts && (
                <div className="circle-box">
                  <div className="progress-ring" style={{ '--percentage': currentStats.ieltsRing }}>
                    <span>{currentStats.ieltsRing}%</span>
                  </div>
                  <p>IELTS Match</p>
                </div>
              )}
            </div>
            <div className="keyword-warning">
              <h4><FileText size={16} /> Personal Statement Keywords</h4>
              <ul>
                {activeUni.keywords.map(k => <li key={k}>{k}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}