import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from './UserContext';
import { GraduationCap, MapPin, Target, BarChart3, ChevronRight, ChevronLeft, Sparkles, DollarSign, Home, BookOpen, PenTool } from 'lucide-react';

export default function Quiz() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [error, setError] = useState("");
  const { user, setUser } = useUser();
  const navigate = useNavigate();

  const handleNext = (data) => {
    setError("");

    if (data.gpa !== undefined) {
      const gpaVal = parseFloat(data.gpa);
      if (isNaN(gpaVal) || gpaVal < 0 || gpaVal > 5.0) {
        setError("GPA score must be between 0 and 5.0");
        return;
      }
    }

    if (data.sat !== undefined && data.sat !== null) {
      const satVal = parseInt(data.sat);
      if (satVal < 400 || satVal > 1600) {
        setError("SAT score must be between 400 and 1600");
        return;
      }
    }

    if (data.ielts !== undefined && data.ielts !== null) {
      const ieltsVal = parseFloat(data.ielts);
      if (ieltsVal < 0 || ieltsVal > 9) {
        setError("IELTS score must be between 0 and 9.0");
        return;
      }
    }

    const updated = { ...formData, ...data };
    setFormData(updated);

    if (step < 9) {
      setStep(step + 1);
    } else {
      setUser({ ...user, ...updated }); 
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setError("");
    }
  };

  return (
    <div className="quiz-page">
      <div className="quiz-progress-container">
        <div className="quiz-progress-fill" style={{ width: `${(step / 9) * 100}%` }}></div>
      </div>

      <div className="quiz-card animate-slide-up">
        {error && <div className="quiz-error-msg">{error}</div>}

        <div className="quiz-step-header">
          {step > 1 && (
            <button className="btn-quiz-back" onClick={handleBack}>
              <ChevronLeft size={18} /> Back
            </button>
          )}
          <div className="quiz-step-label">Step {step} of 9</div>
          <div style={{ width: step > 1 ? '70px' : '0px' }}></div> 
        </div>

        {step === 1 && (
          <div className="quiz-content">
            <div className="quiz-icon-bg"><GraduationCap size={28} /></div>
            <h2>When do you graduate?</h2>
            <div className="quiz-options">
              {['2025', '2026', '2027', 'Later'].map(year => (
                <button key={year} className="quiz-opt-btn" onClick={() => handleNext({ gradYear: year })}>{year} <ChevronRight size={18} /></button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="quiz-content">
            <div className="quiz-icon-bg"><MapPin size={28} /></div>
            <h2>Target Destination?</h2>
            <div className="quiz-options">
              {['United States', 'United Kingdom', 'Europe', 'Canada'].map(loc => (
                <button key={loc} className="quiz-opt-btn" onClick={() => handleNext({ location: loc })}>{loc} <ChevronRight size={18} /></button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="quiz-content">
            <div className="quiz-icon-bg"><BarChart3 size={28} /></div>
            <h2>What is your GPA?</h2>
            <div className="quiz-input-group">
              <input type="number" step="0.01" defaultValue={formData.gpa} placeholder="e.g. 4.5" autoFocus onKeyDown={(e) => e.key === 'Enter' && handleNext({ gpa: e.target.value })} />
              <button className="btn-quiz-continue" onClick={(e) => handleNext({ gpa: e.target.previousSibling.value })}>Next Step</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="quiz-content">
            <div className="quiz-icon-bg"><PenTool size={28} /></div>
            <h2>What is your SAT score?</h2>
            <div className="quiz-input-group">
              <input type="number" defaultValue={formData.sat} placeholder="400 - 1600" autoFocus onKeyDown={(e) => e.key === 'Enter' && handleNext({ sat: e.target.value })} />
              <button className="btn-quiz-continue" onClick={(e) => handleNext({ sat: e.target.previousSibling.value })}>Next Step</button>
              <button className="skip-link" style={{marginTop:'10px', display:'block'}} onClick={() => handleNext({ sat: null })}>I don't have an SAT score</button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="quiz-content">
            <div className="quiz-icon-bg"><BookOpen size={28} /></div>
            <h2>What is your IELTS score?</h2>
            <div className="quiz-input-group">
              <input type="number" step="0.1" defaultValue={formData.ielts} placeholder="0.0 - 9.0" autoFocus onKeyDown={(e) => e.key === 'Enter' && handleNext({ ielts: e.target.value })} />
              <button className="btn-quiz-continue" onClick={(e) => handleNext({ ielts: e.target.previousSibling.value })}>Next Step</button>
              <button className="skip-link" style={{marginTop:'10px', display:'block'}} onClick={() => handleNext({ ielts: null })}>I don't have an IELTS score</button>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="quiz-content">
            <div className="quiz-icon-bg"><Target size={28} /></div>
            <h2>Field of Interest?</h2>
            <div className="quiz-options">
              {['STEM', 'Business', 'Arts & Humanities', 'Pre-Med'].map(major => (
                <button key={major} className="quiz-opt-btn" onClick={() => handleNext({ major: major })}>{major} <ChevronRight size={18} /></button>
              ))}
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="quiz-content">
            <div className="quiz-icon-bg"><DollarSign size={28} /></div>
            <h2>Estimated Tuition Budget?</h2>
            <div className="quiz-options">
              {['Under $10k', '$10k - $30k', '$30k - $60k', '$60k+'].map(budget => (
                <button key={budget} className="quiz-opt-btn" onClick={() => handleNext({ budget: budget })}>{budget} <ChevronRight size={18} /></button>
              ))}
            </div>
          </div>
        )}

        {step === 8 && (
          <div className="quiz-content">
            <div className="quiz-icon-bg"><Home size={28} /></div>
            <h2>Campus Vibe?</h2>
            <div className="quiz-options">
              {['Urban', 'Suburban', 'Rural'].map(campus => (
                <button key={campus} className="quiz-opt-btn" onClick={() => handleNext({ campus: campus })}>{campus} <ChevronRight size={18} /></button>
              ))}
            </div>
          </div>
        )}

        {step === 9 && (
          <div className="quiz-content animate-slide-up">
            <div className="quiz-icon-bg"><Sparkles size={28} /></div>
            <h2>Upload your Resume</h2>
            <div className="upload-container">
              <input type="file" id="resume-upload" hidden onChange={(e) => handleNext({ resume: e.target.files[0]?.name })} />
              <label htmlFor="resume-upload" className="upload-dropzone">
                <div className="upload-icon">📄</div>
                <p><strong>Click to upload</strong></p>
                <span>PDF, DOCX (Max 5MB)</span>
              </label>
            </div>
            <div className="no-resume-box">
              <p>Don't have a resume? It's okay!</p>
              <span>We'll help you build one based on your profile later.</span>
              <button className="skip-link" onClick={() => handleNext({ resume: 'skipped' })}>
                Finish & Go to Dashboard →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
