import { useState, useEffect } from 'react';

let DATA = { topics: {} };

const REPO_URL = 'https://github.com/ReGalala/DIT633-Development-of-Embedded-and-Real-Time-Systems---exercises-with-tests';
const COURSE_URL = 'https://www.gu.se/en/study-gothenburg/development-of-embedded-and-real-time-systems-dit633';

const WP_INFO = [
  { wp: 'WP1', title: 'I/O, Arrays, Files, Bitpacking, Strings', type: 'Standard C', exercises: 'EX1–EX5 + bonus' },
  { wp: 'WP2', title: 'Robot, Linked List, Binary Files, Bitpacking', type: 'Standard C', exercises: 'EX1–EX4' },
  { wp: 'WP3', title: 'Arduino Basics, Sensors, ADC, Keypad + Pointers', type: 'Arduino + C', exercises: 'EX1–EX6 + bonus' },
  { wp: 'WP4', title: 'Timer Interrupts, Servo/PWM, NeoPixel, Sorting', type: 'Arduino + C', exercises: 'EX1–EX4 + bonus' },
  { wp: 'WP5', title: 'LED Simulation, Temp/Light Meter, Elevator Bits', type: 'Arduino + C', exercises: 'EX1–EX2b + bonus' },
  { wp: 'WP6', title: 'Parking Sensor, Two-Arduino, Stargate, Oximeter', type: 'Arduino + C', exercises: 'EX1–EX4 + bonus' },
  { wp: 'WP7', title: 'Fibonacci via Linked List', type: 'Standard C', exercises: 'bonus' },
];

export default function Resources() {
  const [dataLoaded, setDataLoaded] = useState(false);

  useEffect(() => {
    import('../data/content.js').then(m => {
      DATA = { topics: m.DATA?.topics || m.topics || {} };
      setDataLoaded(true);
    });
  }, []);

  const topicsByWP = {};
  if (dataLoaded) {
    Object.entries(DATA.topics).forEach(([key, val]) => {
      const wp = val.wp || 'Other';
      if (!topicsByWP[wp]) topicsByWP[wp] = [];
      topicsByWP[wp].push({ key, label: val.label });
    });
  }

  return (
    <div className="fade-in">
      <h1 className="page-title">📚 Resources</h1>

      {/* GitHub Repository */}
      <div className="card mb-3">
        <div className="card-header">
          <span className="card-title">🔗 GitHub Repository</span>
        </div>
        <div style={{ padding: '1rem 1.25rem' }}>
          <p style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
            Exercise templates and automated tests for DIT633. Contains instructions, test scripts, and expected outputs for every work package.
          </p>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            Open Repository
          </a>
        </div>
      </div>

      {/* Course Page */}
      <div className="card mb-3">
        <div className="card-header">
          <span className="card-title">🎓 Course Information</span>
        </div>
        <div style={{ padding: '1rem 1.25rem' }}>
          <p style={{ marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: 600 }}>
            DIT633 — Development of Embedded and Real-Time Systems
          </p>
          <p style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
            University of Gothenburg · Department of Computer Science and Engineering
          </p>
          <a
            href={COURSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}
          >
            🌐 Course Page (GU)
          </a>
        </div>
      </div>

      {/* Work Package Breakdown */}
      <div className="card mb-3">
        <div className="card-header">
          <span className="card-title">📦 Work Packages</span>
        </div>
        <div style={{ padding: '0.5rem 0' }}>
          {WP_INFO.map(wp => (
            <div key={wp.wp} style={{
              padding: '0.75rem 1.25rem',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <span className="badge badge-blue" style={{ minWidth: '3rem', textAlign: 'center' }}>{wp.wp}</span>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{wp.title}</div>
                <div className="text-sm text-muted">{wp.type} · {wp.exercises}</div>
              </div>
              <a
                href={`${REPO_URL}/tree/main/${wp.wp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-secondary"
                style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}
              >
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Topics covered in this tool */}
      {dataLoaded && (
        <div className="card mb-3">
          <div className="card-header">
            <span className="card-title">🧠 Topics in This Study Tool</span>
          </div>
          <div style={{ padding: '1rem 1.25rem' }}>
            {Object.entries(topicsByWP).sort().map(([wp, topics]) => (
              <div key={wp} style={{ marginBottom: '1rem' }}>
                <div style={{ color: 'var(--accent)', fontWeight: 600, marginBottom: '0.5rem' }}>{wp}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {topics.map(t => (
                    <span key={t.key} className="badge" style={{ fontSize: '0.8rem' }}>{t.label}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* How to use the repo */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">🛠️ How to Use the Exercises</span>
        </div>
        <div style={{ padding: '1rem 1.25rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          <ol style={{ paddingLeft: '1.25rem', margin: 0 }}>
            <li>Open the exercise folder (e.g. <code style={{ color: 'var(--accent)' }}>WP1/EX1</code>)</li>
            <li>Read <code style={{ color: 'var(--accent)' }}>instructions.txt</code> for the full description</li>
            <li>Create your solution file (<code style={{ color: 'var(--accent)' }}>main.c</code> or <code style={{ color: 'var(--accent)' }}>logic.c</code>)</li>
            <li>Run <code style={{ color: 'var(--accent)' }}>./run_test.sh</code> to verify your answer</li>
          </ol>
          <p style={{ marginTop: '0.75rem' }} className="text-sm text-muted">
            Requires GCC and bash. Arduino exercises test logic only — no board needed.
          </p>
        </div>
      </div>
    </div>
  );
}
