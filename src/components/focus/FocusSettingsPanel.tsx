import React, { useState } from 'react';
import { X, Volume2, Play } from 'lucide-react';
import { useFocus } from '../../context/FocusContext';
import { useAudioAlarm } from '../../hooks/useAudioAlarm';
import type { FocusSettings } from '../../types/focus';

interface Props {
  onClose: () => void;
}

const inputStyle: React.CSSProperties = {
  background: 'var(--bg-elevated)',
  border: '1px solid var(--border)',
  color: 'var(--text-primary)',
  borderRadius: 6,
  padding: '5px 10px',
  fontSize: 12,
  width: '100%',
  outline: 'none',
};

const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
  <button
    onClick={() => onChange(!value)}
    style={{
      width: 36, height: 20, borderRadius: 10,
      background: value ? 'var(--accent)' : 'var(--bg-elevated)',
      border: '1px solid var(--border)',
      position: 'relative', cursor: 'pointer', transition: 'background 0.2s',
      flexShrink: 0,
    }}
  >
    <span style={{
      position: 'absolute', top: 2, left: value ? 18 : 2,
      width: 14, height: 14, borderRadius: '50%',
      background: '#fff', transition: 'left 0.2s',
    }} />
  </button>
);

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{
    fontSize: 11, textTransform: 'uppercase' as const, fontWeight: 600,
    color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: 8, marginTop: 16,
  }}>
    {children}
  </div>
);

type Tone = 'bell' | 'chime' | 'digital' | 'gentle';
const TONES: Tone[] = ['bell', 'chime', 'digital', 'gentle'];

export const FocusSettingsPanel: React.FC<Props> = ({ onClose }) => {
  const { settings, updateSettings } = useFocus();
  const { testSound } = useAudioAlarm();

  // Local state mirrors
  const [workMins, setWorkMins] = useState(String(Math.round(settings.workDuration / 60)));
  const [shortMins, setShortMins] = useState(String(Math.round(settings.shortBreakDuration / 60)));
  const [longMins, setLongMins] = useState(String(Math.round(settings.longBreakDuration / 60)));
  const [sessionsLong, setSessionsLong] = useState(String(settings.sessionsBeforeLongBreak));
  const [autoBreak, setAutoBreak] = useState(settings.autoStartBreak);
  const [autoWork, setAutoWork] = useState(settings.autoStartWork);
  const [soundOn, setSoundOn] = useState(settings.soundEnabled);
  const [volume, setVolume] = useState(Math.round(settings.soundVolume * 100));
  const [tone, setTone] = useState<Tone>(settings.soundTone);
  const [dailyHours, setDailyHours] = useState(String(+(settings.dailyFocusTargetSecs / 3600).toFixed(1)));

  const handleSave = () => {
    const updated: Partial<FocusSettings> = {
      workDuration: (parseInt(workMins) || 25) * 60,
      shortBreakDuration: (parseInt(shortMins) || 5) * 60,
      longBreakDuration: (parseInt(longMins) || 15) * 60,
      sessionsBeforeLongBreak: Math.min(8, Math.max(1, parseInt(sessionsLong) || 4)),
      autoStartBreak: autoBreak,
      autoStartWork: autoWork,
      soundEnabled: soundOn,
      soundVolume: volume / 100,
      soundTone: tone,
      dailyFocusTargetSecs: Math.round((parseFloat(dailyHours) || 4) * 3600),
    };
    updateSettings(updated as FocusSettings);
    onClose();
  };

  return (
    <div style={{
      background: 'var(--bg-elevated)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '14px 16px',
    }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Settings</span>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 2 }}>
          <X size={14} color="var(--text-muted)" />
        </button>
      </div>

      {/* Timer Durations */}
      <SectionLabel>Timer Durations</SectionLabel>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'block', marginBottom: 3 }}>Work (mins)</label>
          <input type="number" min={1} max={120} value={workMins}
            onChange={e => setWorkMins(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'block', marginBottom: 3 }}>Short Break (mins)</label>
          <input type="number" min={1} max={30} value={shortMins}
            onChange={e => setShortMins(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'block', marginBottom: 3 }}>Long Break (mins)</label>
          <input type="number" min={1} max={60} value={longMins}
            onChange={e => setLongMins(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'block', marginBottom: 3 }}>Sessions/Long Break</label>
          <input type="number" min={1} max={8} value={sessionsLong}
            onChange={e => setSessionsLong(e.target.value)} style={inputStyle} />
        </div>
      </div>

      {/* Automation */}
      <SectionLabel>Automation</SectionLabel>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Auto-start breaks</span>
          <Toggle value={autoBreak} onChange={setAutoBreak} />
        </div>
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Auto-start work sessions</span>
          <Toggle value={autoWork} onChange={setAutoWork} />
        </div>
      </div>

      {/* Sound Settings */}
      <SectionLabel>Sound</SectionLabel>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Sound alerts</span>
          <Toggle value={soundOn} onChange={setSoundOn} />
        </div>
        {soundOn && (
          <>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Volume: {volume}%</span>
                <Volume2 size={12} color="var(--text-muted)" />
              </div>
              <input
                type="range" min={0} max={100} value={volume}
                onChange={e => setVolume(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent)' }}
              />
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 6 }}>Tone</div>
              <div className="flex gap-1 flex-wrap">
                {TONES.map(t => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    style={{
                      padding: '4px 10px', borderRadius: 6, fontSize: 11,
                      cursor: 'pointer', fontWeight: 500,
                      background: tone === t ? 'var(--accent)' : 'var(--bg-card)',
                      color: tone === t ? '#000' : 'var(--text-secondary)',
                      border: `1px solid ${tone === t ? 'var(--accent)' : 'var(--border)'}`,
                    }}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => testSound(tone, volume / 100)}
              style={{
                display: 'flex', alignItems: 'center', gap: 5, padding: '5px 12px',
                fontSize: 11, borderRadius: 6, cursor: 'pointer',
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
              }}
            >
              <Play size={11} /> Test Sound
            </button>
          </>
        )}
      </div>

      {/* Goals */}
      <SectionLabel>Goals</SectionLabel>
      <div>
        <label style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'block', marginBottom: 3 }}>Daily Focus Target (hours)</label>
        <input
          type="number" min={0.5} max={12} step={0.5}
          value={dailyHours} onChange={e => setDailyHours(e.target.value)}
          style={{ ...inputStyle, width: 'auto', maxWidth: 100 }}
        />
      </div>

      {/* Save */}
      <div className="mt-4">
        <button
          onClick={handleSave}
          style={{
            width: '100%', padding: '8px', borderRadius: 7,
            background: 'var(--accent)', color: '#000',
            fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer',
          }}
        >
          Save Settings
        </button>
      </div>
    </div>
  );
};
