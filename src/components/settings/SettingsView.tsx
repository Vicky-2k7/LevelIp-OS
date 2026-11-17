import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { Settings, User, Download, Upload, RotateCcw, CheckCircle2, AlertTriangle, Sun, Moon, Monitor } from 'lucide-react';

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div>
    <label className="block text-[11px] font-semibold uppercase tracking-wide mb-1" style={{ color: 'var(--text-muted)' }}>{label}</label>
    {children}
  </div>
);

export const SettingsView: React.FC = () => {
  const { profile, setProfile, exportAllData, importAllData, resetAllData, theme, setTheme } = useRoadmap();

  const [saved, setSaved] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState(false);

  const [name, setName] = useState(profile.name);
  const [degree, setDegree] = useState(profile.degree);
  const [specialization, setSpecialization] = useState(profile.specialization);
  const [currentYear, setCurrentYear] = useState(profile.currentYear);
  const [currentDate, setCurrentDate] = useState(profile.currentDate);
  const [expectedGraduation, setExpectedGraduation] = useState(profile.expectedGraduation);
  const [placementSeasonStart, setPlacementSeasonStart] = useState(profile.placementSeasonStart);
  const [currentCourse, setCurrentCourse] = useState(profile.currentCourse);
  const [currentCourseTopic, setCurrentCourseTopic] = useState(profile.currentCourseTopic);
  const [midsemStart, setMidsemStart] = useState(profile.examPeriods[0]?.startDate || '2026-10-28');
  const [midsemEnd, setMidsemEnd] = useState(profile.examPeriods[0]?.endDate || '2026-11-03');
  const [endsemStart, setEndsemStart] = useState(profile.examPeriods[1]?.startDate || '2026-11-24');
  const [endsemEnd, setEndsemEnd] = useState(profile.examPeriods[1]?.endDate || '2026-11-24');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(prev => ({
      ...prev, name, degree, specialization, currentYear, currentDate,
      expectedGraduation, placementSeasonStart, currentCourse, currentCourseTopic,
      examPeriods: [
        { ...prev.examPeriods[0], startDate: midsemStart, endDate: midsemEnd },
        { ...prev.examPeriods[1], startDate: endsemStart, endDate: endsemEnd },
      ]
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const text = ev.target?.result as string;
      const ok = importAllData(text);
      if (ok) { setImportSuccess(true); setTimeout(() => setImportSuccess(false), 3000); }
      else { setImportError('Invalid backup file'); setTimeout(() => setImportError(''), 3000); }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const THEMES = [
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'system', label: 'System', icon: Monitor },
  ] as const;

  const S = {
    card: { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12, padding: 20 } as React.CSSProperties,
  };

  return (
    <div className="space-y-4 pb-8 max-w-2xl">
      <div>
        <h2 className="font-bold" style={{ fontSize: 20, color: 'var(--text-primary)' }}>Settings</h2>
        <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>Manage your profile, preferences, and data</p>
      </div>

      {/* Theme */}
      <div style={S.card}>
        <div className="flex items-center gap-2 mb-3">
          <Sun size={14} style={{ color: 'var(--accent)' }} />
          <span className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>Appearance</span>
        </div>
        <div className="flex gap-2">
          {THEMES.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTheme(id)}
              className="flex-1 flex flex-col items-center gap-1.5 py-3 px-2 rounded-lg transition-all"
              style={{
                background: theme === id ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                border: `1px solid ${theme === id ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
                color: theme === id ? 'var(--accent)' : 'var(--text-muted)',
              }}>
              <Icon size={16} />
              <span className="text-[11px] font-semibold">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Profile form */}
      <form onSubmit={handleSave} style={S.card} className="space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <User size={14} style={{ color: 'var(--accent)' }} />
          <span className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>Profile Settings</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Name"><input value={name} onChange={e => setName(e.target.value)} className="input" /></Field>
          <Field label="Current Year"><input value={currentYear} onChange={e => setCurrentYear(e.target.value)} className="input" /></Field>
          <Field label="Degree"><input value={degree} onChange={e => setDegree(e.target.value)} className="input" /></Field>
          <Field label="Specialization"><input value={specialization} onChange={e => setSpecialization(e.target.value)} className="input" /></Field>
          <Field label="Current Date (YYYY-MM-DD)"><input type="date" value={currentDate} onChange={e => setCurrentDate(e.target.value)} className="input" /></Field>
          <Field label="Graduation Date"><input type="date" value={expectedGraduation} onChange={e => setExpectedGraduation(e.target.value)} className="input" /></Field>
          <Field label="Placement Season Start"><input type="date" value={placementSeasonStart} onChange={e => setPlacementSeasonStart(e.target.value)} className="input" /></Field>
        </div>

        <div className="space-y-2" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
          <div className="text-[11px] font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Current Course</div>
          <Field label="Course Name"><input value={currentCourse} onChange={e => setCurrentCourse(e.target.value)} className="input" /></Field>
          <Field label="Current Position / Topic">
            <input value={currentCourseTopic} onChange={e => setCurrentCourseTopic(e.target.value)} className="input" placeholder="e.g. Turtle Graphics & GUI (Days 18-19)" />
          </Field>
        </div>

        <div className="space-y-2" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
          <div className="text-[11px] font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Exam Periods</div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Mid-Sem Start"><input type="date" value={midsemStart} onChange={e => setMidsemStart(e.target.value)} className="input" /></Field>
            <Field label="Mid-Sem End"><input type="date" value={midsemEnd} onChange={e => setMidsemEnd(e.target.value)} className="input" /></Field>
            <Field label="End-Sem Start"><input type="date" value={endsemStart} onChange={e => setEndsemStart(e.target.value)} className="input" /></Field>
            <Field label="End-Sem End (Tentative)"><input type="date" value={endsemEnd} onChange={e => setEndsemEnd(e.target.value)} className="input" /></Field>
          </div>
          <p className="text-[10px]" style={{ color: 'var(--text-disabled)' }}>End-sem end date is tentative — leave same as start if unknown.</p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button type="submit" className="btn btn-primary">Save Profile</button>
          {saved && (
            <span className="flex items-center gap-1 text-[12px]" style={{ color: 'var(--accent)' }}>
              <CheckCircle2 size={13} /> Saved successfully
            </span>
          )}
        </div>
      </form>

      {/* Data management */}
      <div style={S.card} className="space-y-3">
        <div className="flex items-center gap-2 mb-1">
          <Download size={14} style={{ color: 'var(--accent)' }} />
          <span className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>Data Management</span>
        </div>
        <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
          All your data is stored locally in your browser. Export a backup regularly.
        </p>

        {importSuccess && (
          <div className="flex items-center gap-2 p-2 rounded text-[12px]" style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}>
            <CheckCircle2 size={13} /> Data imported successfully
          </div>
        )}
        {importError && (
          <div className="flex items-center gap-2 p-2 rounded text-[12px]" style={{ background: 'var(--danger-dim)', color: '#EF4444', border: '1px solid #EF444430' }}>
            <AlertTriangle size={13} /> {importError}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <button onClick={exportAllData} className="btn btn-secondary" style={{ fontSize: 12 }}>
            <Download size={13} /> Export Backup (.json)
          </button>
          <label className="btn btn-secondary cursor-pointer" style={{ fontSize: 12 }}>
            <Upload size={13} /> Import Backup
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
          <button onClick={() => setResetOpen(true)} className="btn btn-danger" style={{ fontSize: 12 }}>
            <RotateCcw size={13} /> Reset All Data
          </button>
        </div>
      </div>

      {/* Reset confirmation modal */}
      {resetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}>
          <div className="rounded-xl p-5 w-full max-w-sm space-y-3" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
            <div className="flex items-center gap-2">
              <AlertTriangle size={16} style={{ color: '#EF4444' }} />
              <h3 className="font-semibold text-[14px]" style={{ color: 'var(--text-primary)' }}>Reset All Data?</h3>
            </div>
            <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
              This will permanently delete all your progress, tasks, habits, DSA logs, notes, and settings. This cannot be undone.
            </p>
            <div className="flex gap-2 justify-end">
              <button onClick={() => setResetOpen(false)} className="btn btn-secondary">Cancel</button>
              <button onClick={() => { resetAllData(); setResetOpen(false); }} className="btn btn-danger">Yes, Reset Everything</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
