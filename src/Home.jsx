import { Link } from 'react-router-dom';
import { useUser } from './UserContext';
import './Home.css'

export default function Home() {
  const { isAuth } = useUser();

  return (
    <div className="hero-section">
      <div className="hero-badge">✨ The Future of University Discovery</div>
      <h1>The 1-Click University Matchmaker.</h1>
      <p>Stop searching. Upload your transcript and instantly see which universities fit your stats, budget, and vibe.</p>
      
      {isAuth ? (
        <Link to="/dashboard" className="btn-primary-large">View My Matches — Dashboard</Link>
      ) : (
        <Link to="/register" className="btn-primary-large">Start My Profile — It's Free</Link>
      )}
      
      <div className="feature-row">
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Instant Matches</h3>
          <p>Curated lists based on your specific GPA and graduation year.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🛡️</div>
          <h3>Profile Auditor</h3>
          <p>We scan your essays and stats to ensure you're application-ready.</p>
        </div>
      </div>
    </div>
  );
}
