import React from 'react';
import { 
  FolderTree, 
  Search, 
  Blocks, 
  Bot, 
  GitBranch, 
  Settings, 
  FileCode2, 
  Play
} from 'lucide-react';

export const ActivityBar = ({ 
  activeView, 
  setActiveView, 
  activeExtensionsCount,
  onRunCode,
  isAiOpen,
  setIsAiOpen
}) => {
  return (
    <aside className="activity-bar">
      <button 
        className={`activity-btn ${activeView === 'explorer' ? 'active' : ''}`}
        onClick={() => setActiveView('explorer')}
        title="File Explorer (Ctrl+Shift+E)"
      >
        <FolderTree size={20} />
      </button>

      <button 
        className={`activity-btn ${activeView === 'search' ? 'active' : ''}`}
        onClick={() => setActiveView('search')}
        title="Global Code Search (Ctrl+Shift+F)"
      >
        <Search size={20} />
      </button>

      <button 
        className={`activity-btn ${activeView === 'extensions' ? 'active' : ''}`}
        onClick={() => setActiveView('extensions')}
        title="Built-in Extensions (Ctrl+Shift+X)"
      >
        <Blocks size={20} />
        {activeExtensionsCount > 0 && (
          <span className="badge-count">{activeExtensionsCount}</span>
        )}
      </button>

      <button 
        className={`activity-btn ${isAiOpen ? 'active' : ''}`}
        onClick={() => setIsAiOpen(!isAiOpen)}
        title="AI Copilot & Assistant (Ctrl+I)"
      >
        <Bot size={20} style={{ color: isAiOpen ? '#38bdf8' : 'inherit' }} />
      </button>

      <button 
        className={`activity-btn ${activeView === 'git' ? 'active' : ''}`}
        onClick={() => setActiveView('git')}
        title="Git Version Control (Ctrl+Shift+G)"
      >
        <GitBranch size={20} />
      </button>

      <button 
        className={`activity-btn ${activeView === 'snippets' ? 'active' : ''}`}
        onClick={() => setActiveView('snippets')}
        title="Code Snippets Library"
      >
        <FileCode2 size={20} />
      </button>

      <div style={{ flex: 1 }} />

      <button 
        className="activity-btn"
        style={{ color: '#10b981', background: 'rgba(16, 185, 129, 0.15)' }}
        onClick={onRunCode}
        title="Run Code & Live Preview (F5)"
      >
        <Play size={20} fill="#10b981" />
      </button>

      <button 
        className={`activity-btn ${activeView === 'settings' ? 'active' : ''}`}
        onClick={() => setActiveView('settings')}
        title="IDE & Theme Settings"
      >
        <Settings size={20} />
      </button>
    </aside>
  );
};
