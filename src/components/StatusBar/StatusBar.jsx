import React from 'react';
import { 
  GitBranch, 
  CheckCircle2, 
  Bot, 
  Code2, 
  Blocks, 
  Terminal as TerminalIcon,
  ShieldCheck
} from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../../constants';

export const StatusBar = ({ 
  activeFile, 
  activeExtensionsCount, 
  onToggleTerminal,
  isTerminalOpen
}) => {
  const currentLang = SUPPORTED_LANGUAGES.find(l => l.id === activeFile?.language);

  return (
    <footer className="status-bar">
      <div className="status-group">
        <div className="status-item" style={{ color: '#ec4899', fontWeight: 600 }}>
          <GitBranch size={13} />
          <span>main</span>
        </div>

        <div className="status-item">
          <CheckCircle2 size={13} style={{ color: '#10b981' }} />
          <span>0 errors, 0 warnings</span>
        </div>

        <div className="status-item" onClick={onToggleTerminal}>
          <TerminalIcon size={13} style={{ color: isTerminalOpen ? '#38bdf8' : 'inherit' }} />
          <span>Console {isTerminalOpen ? 'Active' : 'Hidden'}</span>
        </div>
      </div>

      <div className="status-group">
        <div className="status-item">
          <Bot size={13} style={{ color: '#38bdf8' }} />
          <span>AI Engine: Online</span>
        </div>

        <div className="status-item">
          <Blocks size={13} style={{ color: '#a855f7' }} />
          <span>{activeExtensionsCount} Ext Enabled</span>
        </div>

        <div className="status-item">
          <span>Ln 12, Col 44</span>
        </div>

        <div className="status-item">
          <span>UTF-8</span>
        </div>

        <div className="status-item" style={{ color: '#38bdf8', fontWeight: 600 }}>
          <Code2 size={13} />
          <span>{currentLang ? currentLang.name : activeFile?.language || 'Plain Text'}</span>
        </div>
      </div>
    </footer>
  );
};
