import React from 'react';
import { useUser } from './UserContext';
import { User, Mail, Calendar, MapPin, BarChart3, Target, FileText, PlusCircle, PenTool, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Profile.css'

export default function Profile() {
    const { user } = useUser();

    if (!user) return <div style={{ padding: '40px' }}>Please log in.</div>;

    return (
        <div className="profile-page">
            <div className="profile-card animate-slide-up">
                <div className="profile-header">
                    <div className="profile-avatar-large">{user.name?.charAt(0).toUpperCase()}</div>
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                </div>

                <div className="profile-sections-grid">
                    <div className="profile-info-block">
                        <h3><BarChart3 size={18} /> Academic Stats</h3>
                        <div className="info-item"><label>GPA</label><p>{user.gpa || '—'}</p></div>
                        <div className="info-item"><label>Graduation</label><p>{user.gradYear || '—'}</p></div>
                        <div className="info-item"><label>SAT Score</label><p>{user.sat || 'Not Taken'}</p></div>
                        <div className="info-item"><label>IELTS Score</label><p>{user.ielts || 'Not Taken'}</p></div>
                    </div>

                    <div className="profile-info-block">
                        <h3><Target size={18} /> Interests & Goals</h3>
                        <div className="info-item"><label>Major</label><p>{user.major || '—'}</p></div>
                        <div className="info-item"><label>Location</label><p>{user.location || '—'}</p></div>
                        <div className="info-item"><label>Budget</label><p>{user.budget || '—'}</p></div>
                        <div className="info-item"><label>Campus Vibe</label><p>{user.campus || '—'}</p></div>
                    </div>

                    <div className="profile-info-block full-width">
                        <h3><FileText size={18} /> CV</h3>
                        {user.resume && user.resume !== 'skipped' ? (
                            <div className="resume-status has-file"><FileText size={20} /> <p>{user.resume}</p></div>
                        ) : (
                            <div className="resume-status no-file">
                                <p>No CV uploaded.</p>
                                <Link to="/cv-builder" className="btn-add-resume" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                    <PlusCircle size={16} /> Create CV
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
