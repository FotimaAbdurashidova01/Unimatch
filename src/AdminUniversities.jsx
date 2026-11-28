import React, { useState } from 'react';
import { useAdmin } from './AdminContext';
import { Plus, Pencil, Trash2, X, AlertCircle } from 'lucide-react';

const EMPTY_FORM = {
  name: '', location: '', type: 'Public', tuition: '', campus: 'Urban',
  major: 'STEM', minGPA: '', minSAT: '', minIELTS: '', overview: '',
  tuitionDisplay: '', baseAcceptance: '', body: '',
  openDate: '', closeDate: '', keywords: '', scholarships: ''
};

const REQUIRED_FIELDS = [
  'name','location','type','tuition','campus','major',
  'minGPA','minSAT','minIELTS','overview','tuitionDisplay',
  'baseAcceptance','body','openDate','closeDate','keywords','scholarships'
];

export default function AdminUniversities() {
  const { institutions, addInstitution, updateInstitution, removeInstitution } = useAdmin();
  const [modal, setModal] = useState(null);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setTouched({});
    setSubmitAttempted(false);
    setEditTarget(null);
    setModal('add');
  };

  const openEdit = (uni) => {
    setForm({
      name: uni.name,
      location: uni.location,
      type: uni.type,
      tuition: String(uni.tuition),
      campus: uni.campus,
      major: uni.major,
      minGPA: String(uni.minGPA),
      minSAT: String(uni.minSAT),
      minIELTS: String(uni.minIELTS),
      overview: uni.overview,
      tuitionDisplay: uni.tuitionDisplay,
      baseAcceptance: String(uni.baseAcceptance),
      body: uni.body,
      openDate: uni.openDate,
      closeDate: uni.closeDate,
      keywords: Array.isArray(uni.keywords) ? uni.keywords.join(', ') : uni.keywords,
      scholarships: Array.isArray(uni.scholarships) ? uni.scholarships.join(', ') : uni.scholarships,
    });
    setTouched({});
    setSubmitAttempted(false);
    setEditTarget(uni);
    setModal('edit');
  };

  const closeModal = () => {
    setModal(null);
    setEditTarget(null);
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const isEmpty = (v) => v === null || v === undefined || String(v).trim() === '';
  const emptyFields = REQUIRED_FIELDS.filter(f => isEmpty(form[f]));
  const hasErrors = emptyFields.length > 0;

  const handleSave = () => {
    setSubmitAttempted(true);
    const allTouched = {};
    REQUIRED_FIELDS.forEach(f => { allTouched[f] = true; });
    setTouched(allTouched);
    if (hasErrors) return;

    const payload = {
      ...form,
      tuition: Number(form.tuition),
      minGPA: parseFloat(form.minGPA),
      minSAT: parseInt(form.minSAT),
      minIELTS: parseFloat(form.minIELTS),
      baseAcceptance: parseInt(form.baseAcceptance),
      keywords: form.keywords.split(',').map(k => k.trim()).filter(Boolean),
      scholarships: form.scholarships.split(',').map(s => s.trim()).filter(Boolean),
      image: editTarget?.image || null,
    };

    if (modal === 'add') {
      addInstitution(payload);
    } else {
      updateInstitution(editTarget.id, payload);
    }
    closeModal();
  };

  const isInvalid = (field) => (touched[field] || submitAttempted) && isEmpty(form[field]);

  return (
    <>
      <div className="admin-page-header">
        <div>
          <h1>Institutions</h1>
          <p>{institutions.length} universities listed</p>
        </div>
        <button className="btn-admin-add" onClick={openAdd}>
          <Plus size={16} /> Add Institution
        </button>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>University</th>
              <th>Major</th>
              <th>Acceptance</th>
              <th>Min GPA</th>
              <th>Tuition</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {institutions.map(uni => (
              <tr key={uni.id}>
                <td>
                  <div className="uni-name-cell">{uni.name}</div>
                  <div className="uni-loc-cell">{uni.location}</div>
                </td>
                <td><span className="major-badge">{uni.major}</span></td>
                <td className="dim">{uni.baseAcceptance}%</td>
                <td className="dim">{uni.minGPA}</td>
                <td className="dim">{uni.tuitionDisplay}</td>
                <td>
                  <div className="admin-action-btns">
                    <button className="btn-tbl-edit" onClick={() => openEdit(uni)}>
                      <Pencil size={13} /> Edit
                    </button>
                    <button className="btn-tbl-delete" onClick={() => removeInstitution(uni.id)}>
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal-card">
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add New Institution' : `Edit — ${editTarget?.name}`}</h2>
              <button className="btn-modal-close" onClick={closeModal}><X size={18} /></button>
            </div>

            {submitAttempted && hasErrors && (
              <div className="modal-error-banner">
                <AlertCircle size={16} />
                Please fill in all required fields ({emptyFields.length} missing).
              </div>
            )}

            <div className="modal-form-grid">
              <Field label="University Name *" cls="full" invalid={isInvalid('name')}>
                <input placeholder="e.g. Harvard University" value={form.name} onChange={e => handleChange('name', e.target.value)} className={isInvalid('name') ? 'invalid' : ''} />
              </Field>

              <Field label="Location *" invalid={isInvalid('location')}>
                <input placeholder="e.g. Cambridge, USA" value={form.location} onChange={e => handleChange('location', e.target.value)} className={isInvalid('location') ? 'invalid' : ''} />
              </Field>

              <Field label="Type *" invalid={isInvalid('type')}>
                <select value={form.type} onChange={e => handleChange('type', e.target.value)}>
                  <option>Public</option>
                  <option>Private</option>
                </select>
              </Field>

              <Field label="Major Focus *" invalid={isInvalid('major')}>
                <select value={form.major} onChange={e => handleChange('major', e.target.value)}>
                  <option>STEM</option>
                  <option>Business</option>
                  <option>Arts & Humanities</option>
                  <option>Pre-Med</option>
                </select>
              </Field>

              <Field label="Campus Type *" invalid={isInvalid('campus')}>
                <select value={form.campus} onChange={e => handleChange('campus', e.target.value)}>
                  <option>Urban</option>
                  <option>Suburban</option>
                  <option>Rural</option>
                </select>
              </Field>

              <Field label="Tuition (number) *" invalid={isInvalid('tuition')}>
                <input type="number" placeholder="e.g. 55000" value={form.tuition} onChange={e => handleChange('tuition', e.target.value)} className={isInvalid('tuition') ? 'invalid' : ''} />
              </Field>

              <Field label="Tuition Display *" invalid={isInvalid('tuitionDisplay')}>
                <input placeholder='e.g. "$55,000/year"' value={form.tuitionDisplay} onChange={e => handleChange('tuitionDisplay', e.target.value)} className={isInvalid('tuitionDisplay') ? 'invalid' : ''} />
              </Field>

              <Field label="Acceptance Rate % *" invalid={isInvalid('baseAcceptance')}>
                <input type="number" placeholder="e.g. 12" value={form.baseAcceptance} onChange={e => handleChange('baseAcceptance', e.target.value)} className={isInvalid('baseAcceptance') ? 'invalid' : ''} />
              </Field>

              <Field label="Student Body *" invalid={isInvalid('body')}>
                <input placeholder='e.g. "20,000"' value={form.body} onChange={e => handleChange('body', e.target.value)} className={isInvalid('body') ? 'invalid' : ''} />
              </Field>

              <Field label="Min GPA *" invalid={isInvalid('minGPA')}>
                <input type="number" step="0.01" placeholder="e.g. 3.7" value={form.minGPA} onChange={e => handleChange('minGPA', e.target.value)} className={isInvalid('minGPA') ? 'invalid' : ''} />
              </Field>

              <Field label="Min SAT *" invalid={isInvalid('minSAT')}>
                <input type="number" placeholder="e.g. 1400" value={form.minSAT} onChange={e => handleChange('minSAT', e.target.value)} className={isInvalid('minSAT') ? 'invalid' : ''} />
              </Field>

              <Field label="Min IELTS *" invalid={isInvalid('minIELTS')}>
                <input type="number" step="0.1" placeholder="e.g. 7.0" value={form.minIELTS} onChange={e => handleChange('minIELTS', e.target.value)} className={isInvalid('minIELTS') ? 'invalid' : ''} />
              </Field>

              <Field label="Application Opens *" invalid={isInvalid('openDate')}>
                <input type="date" value={form.openDate} onChange={e => handleChange('openDate', e.target.value)} className={isInvalid('openDate') ? 'invalid' : ''} />
              </Field>

              <Field label="Application Closes *" invalid={isInvalid('closeDate')}>
                <input type="date" value={form.closeDate} onChange={e => handleChange('closeDate', e.target.value)} className={isInvalid('closeDate') ? 'invalid' : ''} />
              </Field>

              <Field label="Keywords (comma-separated) *" cls="full" invalid={isInvalid('keywords')}>
                <input placeholder='e.g. "Research passion, Global impact"' value={form.keywords} onChange={e => handleChange('keywords', e.target.value)} className={isInvalid('keywords') ? 'invalid' : ''} />
              </Field>

              <Field label="Scholarships (comma-separated) *" cls="full" invalid={isInvalid('scholarships')}>
                <input placeholder='e.g. "Merit-Based, Dean Award"' value={form.scholarships} onChange={e => handleChange('scholarships', e.target.value)} className={isInvalid('scholarships') ? 'invalid' : ''} />
              </Field>

              <Field label="Overview *" cls="full" invalid={isInvalid('overview')}>
                <textarea rows={3} placeholder="Brief description..." value={form.overview} onChange={e => handleChange('overview', e.target.value)} className={isInvalid('overview') ? 'invalid' : ''} />
              </Field>
            </div>

            <div className="modal-footer">
              <button className="btn-modal-cancel" onClick={closeModal}>Cancel</button>
              <button className="btn-modal-save" onClick={handleSave}>
                {modal === 'add' ? 'Add Institution' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Field({ label, children, cls = '', invalid }) {
  return (
    <div className={`modal-field ${cls}`}>
      <label style={invalid ? { color: '#ef4444' } : {}}>{label}</label>
      {children}
    </div>
  );
}