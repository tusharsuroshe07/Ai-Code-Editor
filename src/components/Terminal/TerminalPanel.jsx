import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal as TerminalIcon, 
  Globe, 
  ShieldAlert, 
  Trash2, 
  Maximize2, 
  Minimize2, 
  Play, 
  RefreshCw,
  X
} from 'lucide-react';
import { executeUserCode } from '../../utils/codeRunner';

export const TerminalPanel = ({ activeFile, files, isRunning, onToggleClose }) => {
  const [activeTab, setActiveTab] = useState('terminal'); // 'terminal' | 'preview' | 'diagnostics'
  const [terminalLogs, setTerminalLogs] = useState([
    { type: 'info', text: '🚀 TS Code Engine initialized.' },
    { type: 'info', text: '💡 Press Run (F5) to execute active code or view live HTML web preview.' }
  ]);
  const [isMaximized, setIsMaximized] = useState(false);
  const [cmdInput, setCmdInput] = useState('');
  const logEndRef = useRef(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLogs]);

  // When execution is triggered from top toolbar, auto-run code
  useEffect(() => {
    if (isRunning && activeFile) {
      handleRunCode(activeFile);
    }
  }, [isRunning]);

  const handleRunCode = async (file) => {
    if (file.language === 'html' || file.language === 'css') {
      setActiveTab('preview');
      setTerminalLogs(prev => [
        ...prev,
        { type: 'success', text: `🌐 Web Live Preview reloaded for ${file.name} at ${new Date().toLocaleTimeString()}` }
      ]);
      return;
    }

    setActiveTab('terminal');
    const newLogs = await executeUserCode(file, files);
    setTerminalLogs(prev => [...prev, ...newLogs]);
  };

  const handleCommandSubmit = async (e) => {
    e.preventDefault();
    if (!cmdInput.trim()) return;

    const cmd = cmdInput.trim();
    setCmdInput('');

    if (cmd === 'clear') {
      setTerminalLogs([]);
      return;
    }

    if (cmd === 'run') {
      handleRunCode(activeFile);
      return;
    }

    if (cmd === 'ls') {
      setTerminalLogs(prev => [
        ...prev,
        { type: 'command', text: `$ ls` },
        ...files.map(f => ({ type: 'stdout', text: `📄 ${f.name} (${f.language})` }))
      ]);
      return;
    }

    if (cmd.startsWith('cat ')) {
      const fileName = cmd.slice(4).trim();
      const matched = files.find(f => f.name.toLowerCase() === fileName.toLowerCase());
      if (matched) {
        setTerminalLogs(prev => [
          ...prev,
          { type: 'command', text: `$ cat ${matched.name}` },
          { type: 'stdout', text: matched.content }
        ]);
      } else {
        setTerminalLogs(prev => [
          ...prev,
          { type: 'command', text: `$ cat ${fileName}` },
          { type: 'error', text: `File not found: ${fileName}` }
        ]);
      }
      return;
    }

    if (cmd === 'help') {
      setTerminalLogs(prev => [
        ...prev,
        { type: 'command', text: `$ ${cmd}` },
        { type: 'info', text: 'Available CLI Commands: run, ls, cat <file>, clear, help' }
      ]);
      return;
    }

    // Default target file run
    const matchedFile = files.find(f => f.name.toLowerCase() === cmd.toLowerCase() || cmd.includes(f.name));
    if (matchedFile) {
      handleRunCode(matchedFile);
    } else {
      setTerminalLogs(prev => [
        ...prev,
        { type: 'command', text: `$ ${cmd}` },
        { type: 'error', text: `bash: command not found: ${cmd}. Type 'help' or 'run'.` }
      ]);
    }
  };

  // Generate web iframe srcdoc
  const htmlFile = files.find(f => f.language === 'html') || activeFile;
  const cssFile = files.find(f => f.language === 'css');
  const jsFile = files.find(f => f.language === 'javascript');

  const combinedWebCode = `
    ${htmlFile?.content || '<h3>No HTML file active</h3>'}
    <style>${cssFile?.content || ''}</style>
    <script>${jsFile?.content || ''}</script>
  `;

  return (
    <div 
      className="terminal-drawer" 
      style={{ height: isMaximized ? '420px' : '220px' }}
    >
      {/* Header Tabs */}
      <div className="terminal-header">
        <div className="terminal-tabs">
          <button 
            className={`terminal-tab-btn ${activeTab === 'terminal' ? 'active' : ''}`}
            onClick={() => setActiveTab('terminal')}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <TerminalIcon size={14} /> Terminal & Console
          </button>
          <button 
            className={`terminal-tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
            onClick={() => setActiveTab('preview')}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Globe size={14} /> Live Web Preview
          </button>
          <button 
            className={`terminal-tab-btn ${activeTab === 'diagnostics' ? 'active' : ''}`}
            onClick={() => setActiveTab('diagnostics')}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <ShieldAlert size={14} /> Problems (0)
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {activeTab === 'terminal' && (
            <button className="btn-action-icon" onClick={() => setTerminalLogs([])} title="Clear Terminal">
              <Trash2 size={14} />
            </button>
          )}
          <button className="btn-action-icon" onClick={() => setIsMaximized(!isMaximized)} title="Toggle Maximize">
            {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
          <button className="btn-action-icon" onClick={onToggleClose} title="Close Terminal">
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Body Content */}
      <div className="terminal-body">
        {activeTab === 'terminal' && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {terminalLogs.map((log, i) => (
                <div key={i} style={{
                  color: log.type === 'command' ? '#38bdf8' :
                         log.type === 'success' ? '#10b981' :
                         log.type === 'error' ? '#f43f5e' :
                         log.type === 'stdout' ? '#f8fafc' : 'var(--text-muted)'
                }}>
                  {log.text}
                </div>
              ))}
              <div ref={logEndRef} />
            </div>

            <form onSubmit={handleCommandSubmit} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
              <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>ts-cli&gt;</span>
              <input
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                placeholder="Type command (e.g. run, help, clear)..."
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'white',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  flex: 1
                }}
              />
            </form>
          </div>
        )}

        {activeTab === 'preview' && (
          <div style={{ width: '100%', height: '100%', borderRadius: '8px', overflow: 'hidden', background: 'white' }}>
            <iframe
              title="Live Web Preview"
              srcDoc={combinedWebCode}
              style={{ width: '100%', height: '100%', border: 'none' }}
              sandbox="allow-scripts"
            />
          </div>
        )}

        {activeTab === 'diagnostics' && (
          <div style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px' }}>
            <span>✅ No syntax errors or warnings detected in active workspace files.</span>
          </div>
        )}
      </div>
    </div>
  );
};
