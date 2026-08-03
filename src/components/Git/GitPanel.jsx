import React, { useState } from 'react';
import { 
  GitBranch, 
  GitCommit, 
  Plus, 
  Check, 
  Sparkles, 
  FileCode, 
  Clock 
} from 'lucide-react';

export const GitPanel = ({ files, activeFile, onApplyDiff }) => {
  const [commitMsg, setCommitMsg] = useState('');
  const [stagedFiles, setStagedFiles] = useState(['main.py', 'index.html']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState([
    { hash: 'a1b2c3d', msg: 'feat: initialize multi-language AI studio engine', time: '10 mins ago' },
    { hash: 'e5f6g7h', msg: 'style: add glassmorphic dark theme tokens', time: '1 hour ago' }
  ]);

  const handleGenerateAiCommit = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setCommitMsg(`feat(${activeFile?.language || 'core'}): optimize ${activeFile?.name || 'file'} algorithms and enhance AI context`);
      setIsGenerating(false);
    }, 600);
  };

  const handleCommit = (e) => {
    e.preventDefault();
    if (!commitMsg.trim()) return;

    const newCommit = {
      hash: Math.random().toString(36).substring(2, 9),
      msg: commitMsg.trim(),
      time: 'Just now'
    };
    setHistory([newCommit, ...history]);
    setCommitMsg('');
  };

  return (
    <div className="sidebar-panel">
      <div className="panel-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <GitBranch size={16} style={{ color: '#ec4899' }} />
          <span>Source Control (git)</span>
        </div>
        <span className="tag-badge tag-cyan">main</span>
      </div>

      <div style={{ padding: '12px', borderBottom: '1px solid var(--border-color)' }}>
        <form onSubmit={handleCommit}>
          <div style={{ position: 'relative', marginBottom: '8px' }}>
            <input
              type="text"
              className="input-glass"
              placeholder="Commit message (Ctrl+Enter)..."
              value={commitMsg}
              onChange={(e) => setCommitMsg(e.target.value)}
              style={{ fontSize: '0.8rem', paddingRight: '36px' }}
            />
            <button
              type="button"
              className="btn-action-icon"
              onClick={handleGenerateAiCommit}
              title="Generate AI Commit Message"
              style={{ position: 'absolute', right: '6px', top: '6px', color: '#ec4899' }}
            >
              <Sparkles size={16} className={isGenerating ? 'spin' : ''} />
            </button>
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem', background: 'linear-gradient(135deg, #ec4899, #8b5cf6)' }}
          >
            <GitCommit size={14} /> Commit Changes
          </button>
        </form>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>
          Staged Changes ({stagedFiles.length})
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '16px' }}>
          {files.map(f => (
            <div 
              key={f.id} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                padding: '6px 8px', 
                background: 'rgba(255,255,255,0.03)', 
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-mono)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileCode size={14} style={{ color: '#38bdf8' }} />
                <span>{f.name}</span>
              </div>
              <span style={{ color: '#10b981', fontWeight: 'bold' }}>M</span>
            </div>
          ))}
        </div>

        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>
          Recent Commit History
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {history.map((item, idx) => (
            <div 
              key={idx} 
              style={{ 
                padding: '8px 10px', 
                background: 'rgba(0,0,0,0.2)', 
                borderLeft: '2px solid #ec4899', 
                borderRadius: '4px',
                fontSize: '0.75rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-purple)', fontFamily: 'var(--font-mono)', marginBottom: '2px' }}>
                <span>{item.hash}</span>
                <span style={{ color: 'var(--text-muted)' }}>{item.time}</span>
              </div>
              <div style={{ color: 'var(--text-primary)' }}>{item.msg}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
